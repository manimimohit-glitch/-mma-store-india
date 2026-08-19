import crypto from 'crypto';

const RAZORPAY_WEBHOOK_SECRET = process.env.RAZORPAY_WEBHOOK_SECRET;

export default async function handler(req, res) {
  // Verify webhook signature
  const signature = req.headers['x-razorpay-signature'];
  const body = JSON.stringify(req.body);

  if (!signature || !RAZORPAY_WEBHOOK_SECRET) {
    console.error('Missing signature or webhook secret');
    return res.status(400).json({ error: 'Invalid webhook' });
  }

  const expectedSignature = crypto
    .createHmac('sha256', RAZORPAY_WEBHOOK_SECRET)
    .update(body)
    .digest('hex');

  if (signature !== expectedSignature) {
    console.error('Invalid webhook signature');
    return res.status(400).json({ error: 'Invalid signature' });
  }

  const event = req.body;

  try {
    switch (event.event) {
      case 'payment.captured':
        const payment = event.payload.payment.entity;
        console.log('Payment captured:', payment.id, payment.amount, payment.currency);

        // TODO: Update order status in database
        // await updateOrderStatus(payment.order_id, 'paid', payment);

        // TODO: Send confirmation email/WhatsApp
        // await sendOrderConfirmation(payment.email, payment.contact, payment.order_id);
        break;

      case 'payment.failed':
        const failedPayment = event.payload.payment.entity;
        console.log('Payment failed:', failedPayment.id, failedPayment.error_description);

        // TODO: Update order status in database
        // await updateOrderStatus(failedPayment.order_id, 'failed', failedPayment);
        break;

      case 'order.paid':
        const order = event.payload.order.entity;
        console.log('Order paid:', order.id);
        break;

      default:
        console.log('Unhandled webhook event:', event.event);
    }

    return res.status(200).json({ received: true });
  } catch (error) {
    console.error('Webhook processing error:', error);
    return res.status(500).json({ error: 'Webhook processing failed' });
  }
}
/**
 * Format price in Indian Rupee (₹) format
 * @param {number} amount 
 * @returns {string} e.g. "₹1,300"
 */
export const formatINR = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Generate a pre-filled WhatsApp direct order link
 * @param {Object} data 
 * @returns {string}
 */
export const generateWhatsAppLink = ({
  phone = "918112298158",
  type = "order", // 'order', 'custom_gear', 'gym_bulk', 'inquiry'
  items = [],
  customer = {},
  customDesign = null,
  total = 0,
}) => {
  let text = "";

  if (type === "custom_gear" && customDesign) {
    text = `🥋 *MMA STORE INDIA - CUSTOM OCTAGON STUDIO ORDER*\n` +
      `----------------------------------------\n` +
      `🔥 *Item:* ${customDesign.gearType.toUpperCase()}\n` +
      `🎨 *Base Theme:* ${customDesign.theme}\n` +
      `⚡ *Sleeve/Rank Accent:* ${customDesign.rankBelt || 'Standard'}\n` +
      `🔤 *Fighter Name on Back:* ${customDesign.fighterName || 'N/A'}\n` +
      `🏛️ *Gym / Team Text:* ${customDesign.gymName || 'N/A'}\n` +
      `📏 *Size:* ${customDesign.size}\n` +
      `💰 *Estimated Price:* ₹${customDesign.price}\n\n` +
      `👤 *Customer Name:* ${customer.name || 'Athlete'}\n` +
      `📍 *Delivery City/State:* ${customer.city || 'India'}\n` +
      `📞 *Phone:* ${customer.phone || ''}\n` +
      `----------------------------------------\n` +
      `Please confirm production timeline & payment details!`;
  } else if (type === "gym_bulk") {
    text = `🏢 *MMA STORE INDIA - GYM / BULK CUSTOM GEAR INQUIRY*\n` +
      `----------------------------------------\n` +
      `🥊 *Gym/Academy Name:* ${customer.gymName || 'MMA Academy'}\n` +
      `👤 *Contact Person:* ${customer.name || ''}\n` +
      `📍 *Location:* ${customer.city || ''}, ${customer.state || ''}\n` +
      `📦 *Estimated Quantity:* ${customer.quantity || '25+ pcs'}\n` +
      `🥋 *Gear Types Needed:* ${customer.gearTypes || 'Rashguards, MMA Shorts, Walkout Tees'}\n` +
      `💬 *Custom Notes:* ${customer.notes || 'Looking for custom gym logo sublimation.'}\n` +
      `----------------------------------------\n` +
      `Please provide wholesale pricing catalog and lead time!`;
  } else {
    // Standard Cart Order
    text = `🥊 *NEW ORDER - MMA STORE INDIA*\n` +
      `----------------------------------------\n`;
    
    items.forEach((item, index) => {
      text += `${index + 1}. *${item.title}*\n   Size: ${item.selectedSize} | Qty: ${item.quantity} | ₹${item.price * item.quantity}\n`;
    });

    text += `----------------------------------------\n` +
      `💰 *Total Amount:* ${formatINR(total)}\n` +
      `🚚 *Shipping:* FREE Express Pan-India\n\n` +
      `👤 *Customer:* ${customer.name || 'MMA Fighter'}\n` +
      `📱 *Phone:* ${customer.phone || ''}\n` +
      `🏠 *Delivery Address:* ${customer.address || ''}, ${customer.city || ''} - ${customer.pincode || ''}\n` +
      `💳 *Payment Method:* ${customer.paymentMethod || 'UPI / COD'}\n` +
      `----------------------------------------\n` +
      `Please confirm my order dispatch!`;
  }

  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
};

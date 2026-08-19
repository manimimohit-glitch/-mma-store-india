import React from 'react';
import { CartProvider } from './context/CartContext';
import { UIProvider, useUI } from './context/UIContext';
import { AnnouncementBar } from './components/common/AnnouncementBar';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { CartDrawer } from './components/common/CartDrawer';
import { QuickSearchModal } from './components/common/QuickSearchModal';
import { ProductQuickView } from './components/shop/ProductQuickView';
import { SizeCalculatorModal } from './components/size-guide/SizeCalculatorModal';
import { CheckoutModal } from './components/checkout/CheckoutModal';
import { OrderSuccessModal } from './components/checkout/OrderSuccessModal';
import { CheckoutPage } from './components/checkout/CheckoutPage';

// Views & Sections
import { HeroBanner } from './components/home/HeroBanner';
import { CategoryGrid } from './components/home/CategoryGrid';
import { FighterVault } from './components/home/FighterVault';
import { FeaturedProducts } from './components/home/FeaturedProducts';
import { OctagonStudioPromo } from './components/home/OctagonStudioPromo';
import { QualityTechSection } from './components/home/QualityTechSection';
import { AthleteWall } from './components/home/AthleteWall';
import { Testimonials } from './components/home/Testimonials';
import { FAQSection } from './components/home/FAQSection';

import { ProductCatalog } from './components/shop/ProductCatalog';
import { OctagonStudio } from './components/customizer/OctagonStudio';
import { GymBulkPortal } from './components/gym-bulk/GymBulkPortal';

import { MessageCircle } from 'lucide-react';

const AppContent = () => {
  const { activeView } = useUI();

  return (
    <div className="min-h-screen bg-[#060608] text-slate-100 flex flex-col selection:bg-red-combat selection:text-white">
      {/* Top Notification / Announcement Bar */}
      <AnnouncementBar />

      {/* Main Sticky Header */}
      <Navbar />

      {/* Dynamic Main Body Content */}
      <main className="flex-1">
        {activeView === 'home' && (
          <>
            <HeroBanner />
            <CategoryGrid />
            <FeaturedProducts />
            <FighterVault />
            <OctagonStudioPromo />
            <QualityTechSection />
            <AthleteWall />
            <Testimonials />
            <FAQSection />
          </>
        )}

        {activeView === 'shop' && <ProductCatalog />}
        {activeView === 'octagon-studio' && <OctagonStudio />}
        {activeView === 'gym-bulk' && <GymBulkPortal />}
        {activeView === 'checkout' && <CheckoutPage />}
      </main>

      {/* Rich Footer */}
      <Footer />

      {/* Global Modals & Drawers */}
      <CartDrawer />
      <QuickSearchModal />
      <ProductQuickView />
      <SizeCalculatorModal />
      <CheckoutModal />
      <OrderSuccessModal />

      {/* Floating 24/7 WhatsApp Quick Assistance Button */}
      <a
        href="https://wa.me/918112298158?text=Hi%20MMA%20Store%20India%2C%20I%20am%20looking%20for%20combat%20gear%20recommendations!"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 p-3.5 bg-emerald-500 hover:bg-emerald-400 text-white rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center group"
        title="Chat on WhatsApp (+91 8112298158)"
      >
        <MessageCircle className="w-6 h-6 fill-white text-emerald-500" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-500 ease-in-out text-xs font-bold font-mono pl-0 group-hover:pl-2">
          Chat With Fighter Support
        </span>
      </a>
    </div>
  );
};

export default function App() {
  return (
    <CartProvider>
      <UIProvider>
        <AppContent />
      </UIProvider>
    </CartProvider>
  );
}

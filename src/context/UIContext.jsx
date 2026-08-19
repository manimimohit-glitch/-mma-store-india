import React, { createContext, useContext, useState, useEffect } from 'react';

const UIContext = createContext();

export const UIProvider = ({ children }) => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSizeCalcOpen, setIsSizeCalcOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isGymModalOpen, setIsGymModalOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [orderSuccessData, setOrderSuccessData] = useState(null);

  // Alias functions for backward compatibility
  const closeCart = () => setIsCartOpen(false);
  const closeSearch = () => setIsSearchOpen(false);
  const closeSizeCalc = () => setIsSizeCalcOpen(false);
  const closeCheckout = () => setIsCheckoutOpen(false);
  const closeGymModal = () => setIsGymModalOpen(false);
  
  // Navigation & Category Filters
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeFighter, setActiveFighter] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBeltRank, setSelectedBeltRank] = useState(null);

  // Active view: 'home', 'shop', 'octagon-studio', 'gym-bulk', 'about'
  const [activeView, setActiveView] = useState('home');

  // Keyboard shortcut listener for quick search (`/` or `Ctrl+K`)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key === 'k')) && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
      } else if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setIsCartOpen(false);
        setQuickViewProduct(null);
        setIsSizeCalcOpen(false);
        setIsCheckoutOpen(false);
        setIsGymModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const openQuickView = (product) => {
    setQuickViewProduct(product);
  };

  const closeQuickView = () => {
    setQuickViewProduct(null);
  };

  const navigateToCategory = (catId) => {
    setActiveCategory(catId);
    setActiveFighter(null);
    setSelectedBeltRank(null);
    setActiveView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToFighter = (fighterId) => {
    setActiveFighter(fighterId);
    setActiveCategory('all');
    setSelectedBeltRank(null);
    setActiveView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToView = (viewName) => {
    setActiveView(viewName);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <UIContext.Provider
      value={{
        isCartOpen,
        setIsCartOpen,
        closeCart,
        isSearchOpen,
        setIsSearchOpen,
        closeSearch,
        isSizeCalcOpen,
        setIsSizeCalcOpen,
        closeSizeCalc,
        isCheckoutOpen,
        setIsCheckoutOpen,
        closeCheckout,
        isGymModalOpen,
        setIsGymModalOpen,
        closeGymModal,
        quickViewProduct,
        openQuickView,
        closeQuickView,
        orderSuccessData,
        setOrderSuccessData,
        activeCategory,
        setActiveCategory,
        activeFighter,
        setActiveFighter,
        searchQuery,
        setSearchQuery,
        selectedBeltRank,
        setSelectedBeltRank,
        activeView,
        setActiveView,
        setCurrentView: setActiveView,
        navigateToCategory,
        navigateToFighter,
        navigateToView,
      }}
    >
      {children}
    </UIContext.Provider>
  );
};

export const useUI = () => useContext(UIContext);

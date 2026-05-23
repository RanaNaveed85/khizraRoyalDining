import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, AlertCircle, ShoppingBag, ArrowUp } from 'lucide-react';

// Import custom components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MealMenu from './components/MealMenu';
import SpecialOffers from './components/SpecialOffers';
import GalleryFeed from './components/GalleryFeed';
import TestimonialsList from './components/TestimonialsList';
import ReservationSection from './components/ReservationSection';
import ContactMap from './components/ContactMap';
import ReservationModal from './components/ReservationModal';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import WhatsAppOrderButton from './components/WhatsAppOrderButton';
import AIChatbot from './components/AIChatbot';

// Import Types
import { FoodItem } from './types';

interface CartItem {
  item: FoodItem;
  quantity: number;
}

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [isReservationModalOpen, setIsReservationModalOpen] = useState(false);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'info' } | null>(null);
  
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') {
      return saved as 'light' | 'dark';
    }
    return 'dark'; // Default premium theme is dark mode
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Background Image Generated Asset Path
  const heroBgImage = '/src/assets/images/hero_restaurant_bg_1779458580793.png';

  // Toggle meal favorites list
  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const isFav = prev.includes(id);
      if (isFav) {
        showFeedback('Removed from your favorites', 'info');
        return prev.filter((item) => item !== id);
      } else {
        showFeedback('Added to your favorites list!', 'success');
        return [...prev, id];
      }
    });
  };

  // Add meal to table pre-order list
  const handleAddToOrder = (item: FoodItem) => {
    setCartItems((prev) => {
      const existing = prev.find((c) => c.item.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    showFeedback(`"${item.name}" added to pre-order list!`, 'success');
  };

  // Manage Cart pre-order quantities
  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((c) => {
          if (c.item.id === id) {
            const newQty = c.quantity + delta;
            return { ...c, quantity: newQty };
          }
          return c;
        })
        .filter((c) => c.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((c) => c.item.id !== id));
    showFeedback('Item removed from pre-order list.', 'info');
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const showFeedback = (message: string, type: 'success' | 'info' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="app-root" className="min-h-screen bg-[#FAF9F6] dark:bg-[#0f1411] text-stone-900 dark:text-stone-200 overflow-x-hidden selection:bg-emerald-600 selection:text-white transition-colors duration-300">
      {/* Dynamic Pop notification toasts */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 30, x: '-50%' }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center bg-stone-950/95 border border-emerald-500/35 text-white py-3.5 px-6 rounded-full shadow-2xl space-x-3 backdrop-blur-md"
          >
            {notification.type === 'success' ? (
              <div className="bg-emerald-600 p-1 rounded-full text-white">
                <Check className="w-4 h-4" />
              </div>
            ) : (
              <div className="bg-yellow-400 p-1 rounded-full text-stone-950">
                <AlertCircle className="w-4 h-4" />
              </div>
            )}
            <span className="text-xs font-semibold tracking-wide font-sans">{notification.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
 
      {/* Sticky Top Header Navigation */}
      <Navbar
        onReserveClick={() => setIsReservationModalOpen(true)}
        cartCount={cartItems.reduce((acc, curr) => acc + curr.quantity, 0)}
        onCartClick={() => setCartOpen(true)}
        isDarkMode={theme === 'dark'}
        onToggleTheme={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
      />

      {/* Hero Panoramic Banner */}
      <Hero
        onReserveClick={() => setIsReservationModalOpen(true)}
        onViewMenuClick={() => handleScrollToSection('menu')}
        bgImageUrl={heroBgImage}
      />

      <main>
        {/* Featured Meals & Popular dishes */}
        <MealMenu
          onAddToOrder={handleAddToOrder}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
        />

        {/* Special Deals Coupon Section */}
        <SpecialOffers />

        {/* Gallery grid view panel */}
        <GalleryFeed />

        {/* Testimonials customer reviews */}
        <TestimonialsList />

        {/* Formal table reservation block */}
        <ReservationSection onOpenModal={() => setIsReservationModalOpen(true)} />

        {/* Contact and address locations map */}
        <ContactMap />
      </main>

      {/* Footer info panels */}
      <Footer />

      {/* Preorder Drawer slider panel */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Premium Reservation Modal popup panel */}
      <AnimatePresence>
        {isReservationModalOpen && (
          <ReservationModal
            isOpen={isReservationModalOpen}
            onClose={() => setIsReservationModalOpen(false)}
            showFeedback={showFeedback}
          />
        )}
      </AnimatePresence>

      {/* Floating WhatsApp ordering system */}
      <WhatsAppOrderButton cartItems={cartItems} />

      {/* Floating Shahi AI Concierge Chatbot UI */}
      <AIChatbot onAddToOrder={handleAddToOrder} />

      {/* Back to Top floating quick-scroller */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 z-40 bg-emerald-650 hover:bg-emerald-600 border border-emerald-505/20 text-yellow-300 hover:text-white p-3 rounded-full shadow-xl cursor-pointer hidden sm:block hover:scale-[1.08] transition-all duration-200"
        aria-label="Back to Top"
      >
        <ArrowUp className="w-5 h-5 animate-bounce" />
      </button>

      {/* Mobile Sticky CTA footer bar */}
      <div className="fixed bottom-0 left-0 w-full z-45 bg-[#121c16]/95 backdrop-blur-md md:hidden border-t border-emerald-500/20 shadow-2xl flex items-center justify-between px-5 py-3">
        <button
          onClick={() => handleScrollToSection('menu')}
          className="text-stone-300 hover:text-yellow-400 text-xs font-bold uppercase tracking-wider"
        >
          🍴 Menu Card
        </button>
        
        {cartItems.length > 0 && (
          <button
            onClick={() => setCartOpen(true)}
            className="bg-emerald-600 hover:bg-emerald-550 border border-emerald-500 text-yellow-300 hover:text-white text-xs font-bold px-4 py-2 rounded shadow-lg flex items-center gap-1.5"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Pre-order ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})</span>
          </button>
        )}

        <button
          onClick={() => setIsReservationModalOpen(true)}
          className="bg-stone-900 border border-emerald-500 text-emerald-400 hover:text-yellow-300 text-xs font-serif font-semibold px-4.5 py-2 rounded shadow-sm"
        >
          Reserve Desk
        </button>
      </div>

    </div>
  );
}

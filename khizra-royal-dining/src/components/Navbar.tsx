import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, ShoppingBag, Clock, ArrowRight, MessageSquare, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import RoyalMonogram from './RoyalMonogram';

interface NavbarProps {
  onReserveClick: () => void;
  cartCount: number;
  onCartClick: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export default function Navbar({ onReserveClick, cartCount, onCartClick, isDarkMode, onToggleTheme }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Track active section on scroll
      const scrollPos = window.scrollY + 160; // offset for navbar height
      const sections = ['home', 'menu', 'offers', 'about', 'gallery', 'contact'];
      
      for (const section of sections) {
        let elementId = section;
        if (section === 'about') elementId = 'reviews'; // map 'About' to reviews list
        
        const el = document.getElementById(elementId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'Menu', href: '#menu', id: 'menu' },
    { name: 'Offers', href: '#offers', id: 'offers' },
    { name: 'About', href: '#reviews', id: 'about' },
    { name: 'Gallery', href: '#gallery', id: 'gallery' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? (isDarkMode 
              ? 'bg-[#0a0f0b]/92 backdrop-blur-md shadow-2xl border-b border-emerald-500/20 py-3 text-white' 
              : 'bg-[#FAF9F6]/92 backdrop-blur-md shadow-md border-b border-stone-200/60 py-3 text-stone-900')
            : 'bg-gradient-to-b from-black/85 via-black/40 to-transparent text-white py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Branding Logo - Royal Monogram & KHIZRA Royal Dining combo */}
            <a href="#home" className="flex items-center space-x-2 focus:outline-none">
              <RoyalMonogram size="sm" />
              <div className="flex flex-col leading-none">
                <span className="font-serif text-xl font-black tracking-widest text-yellow-405 drop-shadow-sm">
                  KHIZRA
                </span>
                <span className="text-emerald-405 font-sans tracking-[0.16em] text-[8px] font-extrabold uppercase mt-0.5">
                  ROYAL DINING
                </span>
              </div>
            </a>

            {/* Desktop Center Navigation Links */}
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`text-sm font-medium tracking-wide transition-colors relative py-1 group ${
                      isActive 
                        ? (isDarkMode ? 'text-yellow-405 font-black' : 'text-emerald-600 font-extrabold') 
                        : (isScrolled 
                          ? (isDarkMode ? 'text-zinc-300 hover:text-emerald-400' : 'text-stone-600 hover:text-emerald-600') 
                          : 'text-zinc-250 hover:text-emerald-400')
                    }`}
                  >
                    {link.name}
                    <span
                      className={`absolute bottom-0 left-0 h-0.5 bg-emerald-500 transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            {/* Right CTAs - WhatsApp Order, Shopping Drawer & Direct Dial */}
            <div className="hidden lg:flex items-center space-x-6">
              {/* Premium Light/Dark Theme Toggle Button with Motion Icon */}
              <button
                onClick={onToggleTheme}
                className={`relative p-2 rounded-full border hover:scale-105 active:scale-95 shadow-sm flex items-center justify-center cursor-pointer transition-all duration-300 ${
                  isDarkMode 
                    ? 'border-emerald-500/25 bg-emerald-950/40 text-yellow-405 hover:bg-emerald-900/50' 
                    : 'border-stone-300 bg-stone-100 hover:bg-stone-200 text-amber-600'
                }`}
                aria-label="Toggle Theme Preference"
              >
                <div className="relative w-4 h-4 flex items-center justify-center overflow-hidden">
                  <AnimatePresence mode="wait">
                    {isDarkMode ? (
                      <motion.div
                        key="moon"
                        initial={{ y: -12, opacity: 0, rotate: -45 }}
                        animate={{ y: 0, opacity: 1, rotate: 0 }}
                        exit={{ y: 12, opacity: 0, rotate: 45 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Moon className="w-4 h-4" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="sun"
                        initial={{ y: -12, opacity: 0, rotate: -45 }}
                        animate={{ y: 0, opacity: 1, rotate: 0 }}
                        exit={{ y: 12, opacity: 0, rotate: 45 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Sun className="w-4 h-4" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </button>

              {/* Quick Dial Contact */}
              <a
                href="tel:+923214567890"
                className={`flex items-center space-x-2 text-xs font-semibold transition-colors ${
                  isScrolled 
                    ? (isDarkMode ? 'text-zinc-300 hover:text-yellow-405' : 'text-stone-700 hover:text-emerald-600') 
                    : 'text-zinc-350 hover:text-yellow-405'
                }`}
              >
                <Phone className="w-4 h-4 text-emerald-500 animate-pulse" />
                <span>+92 321 4567890</span>
              </a>

              {/* Shopping Bag / Pre-order Cart Indicator */}
              <button
                onClick={onCartClick}
                className={`relative p-2 rounded-full hover:bg-white/[0.06] transition-colors ${
                  isScrolled && !isDarkMode ? 'text-stone-800' : 'text-white'
                }`}
                aria-label="View Cart"
              >
                <ShoppingBag className="w-5 h-5 text-current hover:text-emerald-500 transition-colors" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-yellow-405 text-stone-950 font-sans text-2xs font-bold w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Sticky Premium WhatsApp Order Button (Spring Green & Yellow visual details) */}
              <a
                href="https://wa.me/923214567890?text=Salam%20KHIZRA%20Royal%20Dining,%20I%20would%20like%20to%20place%20an%20order%20for%20some%252520delicious%252520food!"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 border border-emerald-550 hover:bg-emerald-555 text-yellow-300 hover:text-white font-sans font-bold text-xs py-2 px-4.5 rounded shadow-lg flex items-center gap-1.5 transition-all transform hover:scale-[1.02] cursor-pointer"
              >
                <div className="bg-emerald-900/40 p-0.5 rounded-full shrink-0">
                  <MessageSquare className="w-3.5 h-3.5 fill-yellow-300 text-emerald-600 border-none shrink-0" />
                </div>
                <span>WhatsApp Order</span>
                <ArrowRight className="w-3.5 h-3.5 text-emerald-100" />
              </a>
            </div>

            {/* Mobile Actions Overlay */}
            <div className="flex md:hidden items-center space-x-2.5">
              {/* Premium Theme Toggle */}
              <button
                onClick={onToggleTheme}
                className={`relative p-2 rounded-full border shadow-sm flex items-center justify-center cursor-pointer transition-all duration-300 ${
                  isDarkMode 
                    ? 'border-emerald-500/25 bg-emerald-950/40 text-yellow-405' 
                    : 'border-stone-300 bg-stone-150 text-amber-600'
                }`}
                aria-label="Toggle Theme Preference"
              >
                {isDarkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </button>

              <button
                onClick={onCartClick}
                className={`relative p-2 rounded-full transition-colors ${
                  isScrolled && !isDarkMode ? 'text-stone-800' : 'text-white'
                }`}
                aria-label="View Cart"
              >
                <ShoppingBag className="w-5 h-5 text-current" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-yellow-405 text-stone-950 font-sans text-2xs font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Toggle Menu */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`p-2 transition-colors ${
                  isScrolled && !isDarkMode ? 'text-stone-800' : 'text-white'
                }`}
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Floating Header Timing Notification bar (Styled in Spring Green & Yellow) */}
      <div className={`fixed top-18 left-1/2 transform -translate-x-1/2 z-40 hidden md:flex items-center space-x-2 px-4 py-1.5 rounded-full shadow-xl border backdrop-blur-md transition-colors duration-300 text-2xs tracking-wider ${
        isDarkMode 
          ? 'bg-[#0c120e]/95 text-yellow-405 border-emerald-500/25' 
          : 'bg-white/95 text-stone-700 border-stone-200 shadow-md'
      }`}>
        <Clock className="w-3 h-3 text-emerald-500" />
        <span>Open Daily: 12:00 PM - 12:00 AM </span>
        <span className="text-emerald-800 dark:text-emerald-500">•</span>
        <span className="text-emerald-600 dark:text-emerald-300">Mall Road, Lahore</span>
      </div>

      {/* Mobile Drawer (AnimatePresence drop-down menu) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className={`fixed inset-0 top-14 z-40 flex flex-col justify-between py-8 px-6 overflow-y-auto md:hidden transition-colors duration-300 ${
              isDarkMode 
                ? 'bg-stone-950/98 border-t border-white/[0.06] text-stone-300' 
                : 'bg-[#FAF9F6]/98 border-t border-stone-200/80 text-stone-900 shadow-xl'
            }`}
          >
            <div className="space-y-6">
              <nav className="flex flex-col space-y-4">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`font-serif text-lg font-medium tracking-wide border-b pb-2 transition-all ${
                        isDarkMode ? 'border-white/[0.04]' : 'border-stone-200'
                      } ${
                        isActive 
                          ? (isDarkMode ? 'text-yellow-405 pl-2 border-l-2 border-emerald-500 font-bold' : 'text-emerald-600 pl-2 border-l-2 border-emerald-500 font-bold') 
                          : (isDarkMode ? 'text-stone-300 hover:text-emerald-400' : 'text-stone-700 hover:text-emerald-600')
                      }`}
                    >
                      {link.name}
                    </a>
                  );
                })}
              </nav>

              <div className="space-y-4">
                <a
                  href="https://wa.me/923214567890?text=Salam%20KHIZRA%20Royal%20Dining"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 text-emerald-400 hover:text-emerald-350 transition-all bg-emerald-950/40 p-3 rounded-lg border border-emerald-900/50"
                >
                  <MessageSquare className="w-5 h-5 text-yellow-300 fill-yellow-300" />
                  <span className="font-bold text-sm">Instant WhatsApp Ordering</span>
                </a>
                <div className={`flex items-center space-x-3 px-3 ${isDarkMode ? 'text-stone-300' : 'text-stone-705'}`}>
                  <Phone className="w-5 h-5 text-emerald-500 font-bold" />
                  <span className="font-semibold text-xs">+92 321 4567890</span>
                </div>
                <div className={`flex items-center space-x-3 px-3 ${isDarkMode ? 'text-stone-300' : 'text-stone-705'}`}>
                  <Clock className="w-5 h-5 text-emerald-500" />
                  <span className="text-xs">12:00 PM - 12:00 AM (Daily)</span>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/923214567890?text=Salam%20KHIZRA%20Royal%20Dining"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-yellow-300 font-serif font-bold text-center py-4 rounded shadow-lg cursor-pointer transition-colors block text-base"
            >
              Order Instant via WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

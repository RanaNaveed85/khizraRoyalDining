import React from 'react';
import { motion } from 'motion/react';
import { CalendarCheck, UtensilsCrossed, ChevronDown, Star, Sparkles, Flame, ShieldAlert } from 'lucide-react';
import RoyalMonogram from './RoyalMonogram';

interface HeroProps {
  onReserveClick: () => void;
  onViewMenuClick: () => void;
  bgImageUrl: string;
}

export default function Hero({ onReserveClick, onViewMenuClick, bgImageUrl }: HeroProps) {
  // Animated words for sub-heading rotating highlight
  const subheadWords = [
    "Traditional Clay Tandoor Cuisine",
    "Rich Slow-Cooked Iron Wok Karahis",
    "Sizzling Wood-Smoked Charcoal BBQ",
    "Premium Authentic Punjabi Feast"
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#FAF9F6] dark:bg-[#0f1411] transition-colors duration-300">
      
      {/* Background Graphic elements & Spring Green/Yellow Glowing Accents */}
      <div className="absolute inset-0 z-0">
        <img
          src={bgImageUrl}
          alt="Luxury Fine Dining Lahori Table at Khizra Royal Dining"
          className="w-full h-full object-cover scale-[1.01] transform filter brightness-45 contrast-105"
          referrerPolicy="no-referrer"
        />
        {/* Soft elegant vignette gradient shields */}
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/95 via-stone-950/75 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/80 via-transparent to-[#FAF9F6] dark:to-[#0f1411]" />
        
        {/* Spring Green Glowing Orbs */}
        <div className="absolute top-1/4 left-1/3 w-[360px] h-[360px] bg-emerald-500/10 rounded-full blur-[110px] animate-pulse pointer-events-none" />
        {/* Yellow Glowing Orbs */}
        <div className="absolute bottom-1/3 right-1/4 w-[420px] h-[420px] bg-yellow-500/8 rounded-full blur-[130px] pointer-events-none" />
      </div>

      {/* Main Grid Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-24 pt-32 lg:py-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Side: Editorial Typography Column (7 cols) */}
          <div className="lg:col-span-7 text-left space-y-8">
            
            {/* Tagline Badge with green and yellow accent details */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2.5 bg-emerald-950/40 border border-emerald-500/25 px-4 py-2 rounded-full text-xs uppercase tracking-widest font-sans font-bold"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-emerald-400">Mall Road Flagship</span>
              <span className="text-stone-600">•</span>
              <span className="text-yellow-405 flex items-center gap-1 font-semibold">
                ⭐️ Rated 4.9 on Maps
              </span>
            </motion.div>

            {/* Custom Premium Heading */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-4xl sm:text-6xl lg:text-7xl font-serif text-white font-black leading-none tracking-tight"
              >
                Fresh Taste, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-450 to-emerald-400 drop-shadow-sm font-bold">
                  Premium Experience
                </span>
              </motion.h1>
            </div>

            {/* Animated Subtitle text - Slide transition loop */}
            <div className="overflow-hidden h-8 sm:h-9 relative">
              <motion.div
                animate={{
                  y: [0, -32, -64, -96, 0]
                }}
                transition={{
                  repeat: Infinity,
                  duration: 12,
                  ease: "easeInOut"
                }}
                className="space-y-2 text-stone-200 text-sm sm:text-lg font-serif font-medium tracking-wide"
              >
                {subheadWords.map((word, idx) => (
                  <div key={idx} className="h-8 sm:h-9 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-yellow-300 font-bold font-sans uppercase tracking-wider text-xs">
                      {word}
                    </span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Editorial introductory paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-stone-300 text-sm sm:text-base leading-relaxed max-w-xl font-sans font-light"
            >
              Indulge in a masterpiece of high-heritage Lahori dining. Cooked live over real firewood and served in our premium climate-controlled G.O.R.-1 rooftop garden setup. Try our legendary, spice-perfumed Chicken Karahis or wood-fired BBQ platters today.
            </motion.p>

            {/* CTA buttons with spring green and yellow/gold accents */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <button
                onClick={onViewMenuClick}
                className="bg-emerald-600 hover:bg-emerald-550 border border-emerald-500/30 hover:scale-[1.02] transform transition-all text-yellow-300 hover:text-white font-serif font-bold text-sm px-8 py-4.5 rounded shadow-xl flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <UtensilsCrossed className="w-4.5 h-4.5 text-yellow-300 shrink-0" />
                Explore Menu
              </button>

              <button
                onClick={onReserveClick}
                className="bg-transparent border border-white/20 hover:border-yellow-400 text-white hover:text-yellow-405 font-sans font-bold text-sm px-8 py-4.5 rounded hover:bg-white/5 transition-all flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <CalendarCheck className="w-4.5 h-4.5 text-emerald-400 shrink-0" />
                Book a Table
              </button>
            </motion.div>

            {/* Small live trust badge indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-6 flex flex-wrap gap-x-6 gap-y-3 pt-6 border-t border-white/[0.05] text-[#8e8d8a] text-3xs uppercase tracking-widest font-sans font-bold"
            >
              <span className="flex items-center gap-1 text-stone-400">
                ✔️ Real Clay Tandoor
              </span>
              <span className="text-emerald-500">•</span>
              <span className="flex items-center gap-1 text-stone-400">
                ✔️ 100% Halal Certified
              </span>
              <span className="text-emerald-500">•</span>
              <span className="flex items-center gap-1 text-stone-400">
                ✔️ Live Firewood Cooking
              </span>
            </motion.div>

          </div>

          {/* Right Side: Staggered Floating Food Image Cards (5 cols) */}
          <div className="lg:col-span-5 relative h-[380px] sm:h-[430px] hidden sm:flex items-center justify-center mt-8 lg:mt-0">
            
            {/* Visual Radiant Green/Yellow Backing Glow */}
            <div className="absolute w-72 h-72 rounded-full bg-emerald-500/10 blur-[80px] -z-10 animate-pulse pointer-events-none" />
            
            {/* Card 1: Special Lahori Chicken Karahi Card (Floats subtly) */}
            <motion.div
              initial={{ opacity: 0, x: 40, y: -20 }}
              animate={{ 
                opacity: 1, 
                x: 0, 
                y: [0, -12, 0] 
              }}
              transition={{
                initial: { duration: 0.8, delay: 0.2 },
                y: { duration: 5, repeat: Infinity, ease: "easeInOut" }
              }}
              className="absolute top-2 left-6 w-[240px] glass bg-[#18231d]/95 rounded-2xl p-3 border border-emerald-500/20 shadow-2xl flex flex-col gap-3 group"
            >
              <div className="relative h-32 w-full rounded-lg overflow-hidden bg-[#0f1411]">
                <img
                  src="/src/assets/images/chicken_karahi_1779477771735.png"
                  alt="Special Lahori Chicken Karahi"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-2 left-2 bg-emerald-600/90 text-white text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider font-sans">
                  Best Seller
                </span>
                <span className="absolute bottom-2 right-2 bg-[#121c16]/90 text-yellow-405 text-[10px] font-mono px-2 py-0.5 rounded font-bold border border-emerald-500/25">
                  Rs. 1,450
                </span>
              </div>
              <div className="text-left">
                <h4 className="font-serif font-bold text-xs text-white">Classic Chicken Karahi</h4>
                <div className="flex items-center justify-between mt-1 pt-1 border-t border-white/[0.04]">
                  <span className="text-[10px] text-stone-400 font-sans font-light">Iron Wok Simmers</span>
                  <span className="text-[10px] text-yellow-405 font-bold flex items-center gap-0.5">
                    ★ 4.9
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Card 2: Sizzling BBQ Platter Card (Floats out-of-phase with Card 1) */}
            <motion.div
              initial={{ opacity: 0, x: 50, y: 40 }}
              animate={{ 
                opacity: 1, 
                x: 10, 
                y: [100, 114, 100] 
              }}
              transition={{
                initial: { duration: 0.8, delay: 0.4 },
                y: { duration: 5.5, delay: 0.5, repeat: Infinity, ease: "easeInOut" }
              }}
              className="absolute bottom-2 right-6 w-[230px] glass bg-[#18231d]/95 rounded-2xl p-3 border border-emerald-500/20 shadow-2xl flex flex-col gap-3 group z-10"
            >
              <div className="relative h-28 w-full rounded-lg overflow-hidden bg-[#0f1411]">
                <img
                  src="/src/assets/images/bbq_platter_1779477847959.png"
                  alt="Khizra Royal BBQ Platter"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-2 left-2 bg-yellow-500 text-stone-950 text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-wider font-sans">
                  Must Try
                </span>
                <span className="absolute bottom-2 right-2 bg-[#121c16]/90 text-yellow-405 text-[10px] font-mono px-2 py-0.5 rounded font-bold border border-emerald-500/25">
                  Rs. 2,490
                </span>
              </div>
              <div className="text-left">
                <h4 className="font-serif font-bold text-xs text-white">Royal BBQ Platter</h4>
                <div className="flex items-center justify-between mt-1 pt-1 border-t border-white/[0.04]">
                  <span className="text-[10px] text-stone-400 font-sans font-light">Sizzling Tandoor Fresh</span>
                  <span className="text-[10px] text-yellow-405 font-bold flex items-center gap-0.5">
                    ★ 5.0
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Glowing Decorative Ring Circle behind */}
            <div className="absolute w-52 h-52 rounded-full border border-yellow-500/10 pointer-events-none -z-10 animate-spin-slow" />

          </div>

        </div>
      </div>

      {/* Panoramic Dynamic Scroll Down Button styled in spring green and yellow */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-stone-500 hover:text-yellow-405 transition-colors pointer-events-none">
        <span className="text-3xs font-mono tracking-widest uppercase text-emerald-500 font-bold">Scroll To Menu</span>
        <ChevronDown className="w-5 h-5 animate-bounce text-yellow-405" />
      </div>

    </section>
  );
}

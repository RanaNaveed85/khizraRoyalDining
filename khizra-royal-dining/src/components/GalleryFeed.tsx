import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, ChevronLeft, ChevronRight, Sparkles, Camera, Eye } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';

export default function GalleryFeed() {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Grouped elegant categories
  const filters = [
    { value: 'all', label: 'All Feasts' },
    { value: 'ambiance', label: 'Ambiance', matchKeys: ['exterior', 'interior'] },
    { value: 'mains', label: 'Signature Karahi & BBQ', matchKeys: ['karahi', 'bbq'] },
    { value: 'fastfood', label: 'Fast Food', matchKeys: ['burger', 'pizza'] },
    { value: 'desserts_drinks', label: 'Sips & Sweets', matchKeys: ['dessert', 'drinks'] },
    { value: 'chef', label: 'Chef in Action', matchKeys: ['chef'] },
  ];

  // Return filtered items
  const filteredGallery = useMemo(() => {
    if (activeFilter === 'all') return GALLERY_ITEMS;
    const filterGroup = filters.find((f) => f.value === activeFilter);
    if (!filterGroup) return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => filterGroup.matchKeys.includes(item.category));
  }, [activeFilter]);

  // Handle lightbox slide navigation
  const handlePrevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === 0 ? filteredGallery.length - 1 : prev! - 1));
  };

  const handleNextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === filteredGallery.length - 1 ? 0 : prev! + 1));
  };

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev === 0 ? filteredGallery.length - 1 : prev! - 1));
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === filteredGallery.length - 1 ? 0 : prev! + 1));
      } else if (e.key === 'Escape') {
        setLightboxIndex(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredGallery]);

  // Translate category codes to elegant labels
  const getCategoryLabel = (category: string) => {
    const mapping: Record<string, string> = {
      exterior: 'Grand Exterior',
      interior: 'Luxury Ambiance',
      bbq: 'Live Fire BBQ',
      karahi: 'Tandoori & Karahi',
      pizza: 'Artisanal Pizza',
      burger: 'Gourmet Burger',
      dessert: 'Royal Dessert',
      drinks: 'Premium Beverages',
      chef: 'Master Craft Cooking',
    };
    return mapping[category] || 'Signature Dish';
  };

  return (
    <section id="gallery" className="py-24 bg-[#FAF9F6] dark:bg-[#0f1411] text-stone-900 dark:text-stone-300 relative border-t border-stone-200 dark:border-emerald-500/20 overflow-hidden transition-colors duration-300">
      
      {/* Visual Radiant Green/Yellow Backing Glow */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-yellow-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-yellow-455 font-sans font-extrabold text-xs uppercase tracking-widest block mb-2 flex items-center justify-center gap-1.5 font-sans tracking-widest">
            <Camera className="w-4 h-4 text-emerald-500 dark:text-emerald-400 shrink-0" />
            Visual Culinary Art
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif text-stone-900 dark:text-white font-black mb-4">
            Khizra Premium Gallery
          </h2>
          <p className="text-stone-600 dark:text-stone-300 font-sans font-light text-sm sm:text-base leading-relaxed">
            Feast your eyes upon the luxury of modern G.O.R.-1 garden dining. From clay-baked artisan tandoors to bubbling woks and refreshing frozen drinks inside our premium rooftop, explore our culinary journey.
          </p>

          {/* Staggered Filter Category Tabs with light green and spring yellow highlights */}
          <div className="flex items-center overflow-x-auto no-scrollbar sm:flex-wrap sm:justify-center gap-3 mt-10 py-1 w-full max-w-full">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => {
                  setActiveFilter(f.value);
                  setLightboxIndex(null);
                }}
                className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-full cursor-pointer whitespace-nowrap transition-all duration-300 ${
                  activeFilter === f.value
                    ? 'bg-emerald-600 text-yellow-300 border border-emerald-500 shadow-lg scale-[1.03] font-black'
                    : 'bg-white dark:bg-[#16221c] hover:bg-stone-50 dark:hover:bg-[#1e2e25] text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-emerald-500/15 shadow-sm'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* CSS Elegant Row-by-Row 3-Column Grid Layout */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((item, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                key={item.id}
                onClick={() => setLightboxIndex(idx)}
                className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl border border-stone-200/60 dark:border-emerald-500/15 hover:border-stone-400 dark:hover:border-emerald-500/35 bg-white dark:bg-[#16221c] cursor-pointer group transition-all duration-300"
              >
                {/* Image and placeholder skeleton - Standard aspect-ratio for a perfect rectangular alignment */}
                <div className="relative overflow-hidden w-full aspect-[4/3] bg-stone-100 dark:bg-[#0f1411]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle top-left badge overlay always visible */}
                  <span className="absolute top-4 left-4 bg-[#121c16]/95 backdrop-blur-sm text-emerald-400 text-[10px] font-bold tracking-widest px-2.5 py-1 rounded font-sans uppercase border border-emerald-500/20">
                    {getCategoryLabel(item.category)}
                  </span>
                </div>
                
                {/* Elegant Spring Overlay Hover Mask */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c130f] via-[#0c130f]/85 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-left">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-yellow-455 text-[9px] font-extrabold uppercase tracking-widest font-sans flex items-center gap-1 mb-1">
                        <Sparkles className="w-3 h-3 text-yellow-400 shrink-0" />
                        Premium Selection
                      </span>
                      <h4 className="text-white font-serif font-black text-base leading-snug drop-shadow-sm">
                        {item.title}
                      </h4>
                    </div>
                    
                    <div className="p-2.5 bg-emerald-600/90 rounded-full text-yellow-300 border border-emerald-400/20 hover:scale-110 transform transition-transform duration-200">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom stats indicators - Soft Luxury Accents */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center border-t border-stone-200 dark:border-emerald-500/10 pt-16">
          <div className="bg-white dark:bg-[#16221c]/55 border border-stone-200 dark:border-emerald-500/15 p-6 rounded-2xl shadow-sm transition-colors">
            <span className="font-serif text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 dark:from-emerald-400 to-amber-600 dark:to-yellow-300 block">350+</span>
            <span className="text-3xs font-sans text-stone-500 dark:text-stone-300 uppercase tracking-widest font-extrabold mt-1 block">Rooftop Seating</span>
          </div>
          <div className="bg-white dark:bg-[#16221c]/55 border border-stone-200 dark:border-emerald-500/15 p-6 rounded-2xl shadow-sm transition-colors">
            <span className="font-serif text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 dark:from-emerald-400 to-amber-600 dark:to-yellow-300 block">15+</span>
            <span className="text-3xs font-sans text-stone-500 dark:text-stone-300 uppercase tracking-widest font-extrabold mt-1 block">Master Tandoor Chefs</span>
          </div>
          <div className="bg-white dark:bg-[#16221c]/55 border border-stone-200 dark:border-emerald-500/15 p-6 rounded-2xl shadow-sm transition-colors">
            <span className="font-serif text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 dark:from-emerald-400 to-amber-600 dark:to-yellow-300 block">10,000+</span>
            <span className="text-3xs font-sans text-stone-500 dark:text-stone-300 uppercase tracking-widest font-extrabold mt-1 block">Dishes Cooked Daily</span>
          </div>
          <div className="bg-white dark:bg-[#16221c]/55 border border-stone-200 dark:border-emerald-500/15 p-6 rounded-2xl shadow-sm transition-colors">
            <span className="font-serif text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 dark:from-emerald-400 to-amber-600 dark:to-yellow-300 block">4.9/5</span>
            <span className="text-3xs font-sans text-stone-500 dark:text-stone-300 uppercase tracking-widest font-extrabold mt-1 block">Google Star Rating</span>
          </div>
        </div>

      </div>

      {/* --- PREMIUM LIGHTBOX SLIDER OVERLAY --- */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#0e1411]/98 z-50 flex flex-col items-center justify-center p-4 sm:p-6 backdrop-blur-md"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Top Bar with Description & Dismiss Button */}
            <div className="absolute top-0 left-0 w-full p-4 sm:p-6 flex items-center justify-between bg-gradient-to-b from-[#0e1411] via-[#0e1411]/80 to-transparent z-10">
              <div className="text-left">
                <span className="bg-emerald-950/85 border border-emerald-500/30 text-emerald-400 font-sans text-[10px] font-black tracking-widest px-3 py-1 rounded inline-block uppercase">
                  {getCategoryLabel(filteredGallery[lightboxIndex].category)}
                </span>
                <h3 className="text-white font-serif font-bold text-sm sm:text-lg mt-2 hidden sm:block">
                  {filteredGallery[lightboxIndex].title}
                </h3>
              </div>
              
              <button
                onClick={() => setLightboxIndex(null)}
                className="p-3 rounded-full bg-[#16221c] text-stone-300 hover:text-white border border-emerald-500/20 hover:scale-105 transform transition-all cursor-pointer shadow-lg"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Main Picture Slider Area */}
            <div 
              className="relative w-full max-w-5xl flex items-center justify-center px-12 sm:px-16"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Previous Arrow Left */}
              <button
                onClick={handlePrevSlide}
                className="absolute left-0 sm:left-4 p-3 rounded-full bg-[#16221c]/90 text-yellow-300 hover:text-white border border-emerald-500/20 hover:bg-emerald-600 cursor-pointer shadow-2xl transition-all"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>

              {/* Central Dynamic Photo Panel */}
              <motion.div
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: 'spring', damping: 26, stiffness: 190 }}
                className="relative rounded-2xl overflow-hidden border border-emerald-500/20 shadow-2xl bg-stone-950"
              >
                <img
                  src={filteredGallery[lightboxIndex].image}
                  alt={filteredGallery[lightboxIndex].title}
                  className="w-full h-auto max-h-[75vh] object-contain rounded-2xl"
                  referrerPolicy="no-referrer"
                />
                
                {/* Photo Caption for mobile (Small) */}
                <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-[#060807] via-[#060807]/60 to-transparent sm:hidden text-left">
                  <h4 className="text-white font-serif font-black text-xs">
                    {filteredGallery[lightboxIndex].title}
                  </h4>
                </div>
              </motion.div>

              {/* Next Arrow Right */}
              <button
                onClick={handleNextSlide}
                className="absolute right-0 sm:right-4 p-3 rounded-full bg-[#121613]/90 text-yellow-300 hover:text-white border border-emerald-500/20 hover:bg-emerald-600 cursor-pointer shadow-2xl transition-all"
                aria-label="Next slide"
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>

            {/* Bottom Status Bubble / Counters */}
            <div className="absolute bottom-6 flex flex-col items-center space-y-2 pointer-events-none">
              <span className="bg-[#121613] border border-emerald-500/20 text-stone-200 font-mono text-xs px-4 py-1.5 rounded-full shadow-lg">
                Photo {lightboxIndex + 1} of {filteredGallery.length}
              </span>
              <span className="text-[10px] text-stone-400 font-sans hidden sm:inline-block">
                Use Left and Right arrow keys for slide transit
              </span>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}

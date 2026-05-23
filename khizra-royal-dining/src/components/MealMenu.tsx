import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Search, Flame, ShoppingCart, Heart, Filter } from 'lucide-react';
import { FoodItem } from '../types';
import { FOOD_ITEMS } from '../data';

interface MealMenuProps {
  onAddToOrder: (item: FoodItem) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
}

export default function MealMenu({ onAddToOrder, favorites, onToggleFavorite }: MealMenuProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTag, setActiveTag] = useState<string>('all');

  const categories = [
    { value: 'all', label: 'All Delicacies' },
    { value: 'breakfast', label: 'Breakfast' },
    { value: 'lunch', label: 'Lunch Special' },
    { value: 'dinner', label: 'Dinner Feast' },
    { value: 'bbq', label: 'Sizzling BBQ' },
    { value: 'fastfood', label: 'Fast Food' },
    { value: 'dessert', label: 'Desserts' },
    { value: 'drinks', label: 'Drinks & Tea' },
  ];

  // Derive unique tags from FOOD_ITEMS for quick filtering
  const allTags = useMemo(() => {
    const tagsSet = new Set<string>();
    FOOD_ITEMS.forEach(item => item.tags?.forEach(t => tagsSet.add(t)));
    return ['all', ...Array.from(tagsSet)];
  }, []);

  const filteredItems = useMemo(() => {
    return FOOD_ITEMS.filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTag = activeTag === 'all' || item.tags.includes(activeTag);
      return matchesCategory && matchesSearch && matchesTag;
    });
  }, [selectedCategory, searchQuery, activeTag]);

  // Featured meals
  const featuredMeals = useMemo(() => {
    return FOOD_ITEMS.filter(item => item.isFeatured);
  }, []);

  return (
    <section id="menu" className="py-24 bg-[#FAF9F6] dark:bg-[#0f1411] text-stone-900 dark:text-stone-200 relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- Featured Meals Grid (Section 3) --- */}
        <div className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-yellow-405 font-sans font-extrabold text-xs uppercase tracking-widest block mb-2">⭐ Premium Selection</span>
            <h2 className="text-3xl sm:text-5xl font-serif text-stone-900 dark:text-white font-bold mb-4">
              Featured Lahori Delicacies
            </h2>
            <p className="text-stone-600 dark:text-stone-400 font-sans font-light">
              Hand-picked by our Master Chef Zainulabideen. These dishes represent the pinnacle of traditional Punjabi spice blends and flawless texture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredMeals.slice(0, 3).map((item, idx) => (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                key={`featured-${item.id}`}
                className="bg-white dark:bg-[#16221c] rounded-xl overflow-hidden shadow-xl border border-stone-200/60 dark:border-emerald-500/15 hover:border-emerald-500/40 transform transition-all duration-300 flex flex-col group"
              >
                {/* Image panel */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  {/* Category Pill */}
                  <span className="absolute top-4 left-4 bg-[#121c16]/95 backdrop-blur-sm text-emerald-400 text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-widest border border-emerald-500/20">
                    {item.categoryLabel}
                  </span>
                  
                  {/* Quick Save Pill */}
                  {item.specialOfferText && (
                    <span className="absolute top-4 right-4 bg-red-650/90 backdrop-blur-xs text-white text-xs font-bold px-3 py-1 rounded shadow-md animate-pulse">
                      {item.specialOfferText}
                    </span>
                  )}

                  {/* Favorite Indicator */}
                  <button
                    onClick={() => onToggleFavorite(item.id)}
                    className="absolute bottom-4 right-4 p-2 rounded-full bg-stone-900/90 text-stone-200 hover:text-red-500 border border-white/[0.1] hover:scale-110 transition-all shadow-md z-10 cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 ${favorites.includes(item.id) ? 'fill-red-500 text-red-500' : 'text-[#8e8d8a]'}`}
                    />
                  </button>
                </div>

                {/* Info Text */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-1 text-yellow-405">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${i < Math.floor(item.rating) ? 'fill-yellow-405 text-yellow-405' : 'text-stone-855'}`}
                          />
                        ))}
                        <span className="text-xs font-semibold text-stone-200 ml-1.5">{item.rating}</span>
                        <span className="text-xs text-stone-500">({item.reviewsCount})</span>
                      </div>
                      
                      {item.isPopular && (
                        <div className="flex items-center text-rose-500 text-2xs font-bold uppercase tracking-wider gap-0.5">
                          <Flame className="w-3.5 h-3.5 animate-pulse" />
                          <span>Popular</span>
                        </div>
                      )}
                    </div>

                    <h3 className="text-xl font-serif font-bold text-stone-900 dark:text-white mb-2 group-hover:text-yellow-405 transition-colors">
                      {item.name}
                    </h3>
                    
                    <p className="text-stone-605 dark:text-stone-400 text-xs font-sans line-clamp-2 leading-relaxed mb-4">
                      {item.description}
                    </p>
                    {/* Tag bubbles */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {item.tags.map(tag => (
                        <span key={tag} className="bg-emerald-950/40 text-emerald-400 text-3xs font-bold px-2 py-0.5 rounded border border-emerald-500/20">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Pricing and cart button */}
                  <div className="flex items-center justify-between pt-4 border-t border-stone-150 dark:border-white/[0.06]">
                    <div>
                      <span className="text-2xs text-stone-500 block font-mono">Guaranteed Price</span>
                      <div className="flex items-baseline space-x-2">
                        <span className="text-xl font-bold font-sans text-stone-900 dark:text-white">Rs. {item.price}</span>
                        {item.originalPrice && (
                          <span className="text-sm font-sans line-through text-stone-500">Rs. {item.originalPrice}</span>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={() => onAddToOrder(item)}
                      className="bg-emerald-600 hover:bg-emerald-550 border border-emerald-555 text-yellow-300 hover:text-white px-4 py-2.5 rounded font-sans font-bold text-xs tracking-wide shadow-md hover:scale-[1.02] transform transition-all duration-150 flex items-center space-x-1.5 cursor-pointer"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>Order</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>


        {/* --- Popular Pakistani Dishes & Entire Menu Filter (Section 4) --- */}
        <div className="border-t border-stone-200 dark:border-emerald-500/15 pt-24">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-yellow-405 font-sans font-bold text-xs uppercase tracking-widest block mb-2">🍽️ Authentic Kitchen Menu</span>
            <h2 className="text-3xl sm:text-5xl font-serif text-stone-900 dark:text-white font-bold mb-4">
              Explore Our Popular Dishes
            </h2>
            <p className="text-stone-605 dark:text-stone-400 font-sans font-light">
              Customize your craving. Simply search for any item or filter by your favorite categories to instantly assemble your feast.
            </p>
          </div>

          {/* Quick Filters Panel */}
          <div className="flex flex-col gap-6 mb-12 max-w-5xl mx-auto">
            {/* Search Input and Tag filter */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              {/* Search Bar */}
              <div className="relative w-full md:max-w-md">
                <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4.5 h-4.5 text-stone-505" />
                <input
                  type="text"
                  placeholder="Search for kebabs, tandoor naan, sweet lassi..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white dark:bg-[#121c16]/85 border border-stone-250 dark:border-emerald-500/25 text-stone-900 dark:text-white rounded-lg placeholder-stone-400 dark:placeholder-stone-450 font-sans text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all shadow-inner"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3.5 top-1/2 transform -translate-y-1/2 text-stone-400 hover:text-white text-xs whitespace-nowrap"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Tag filtering pills */}
              <div className="flex flex-wrap items-center gap-1.5 max-w-full">
                <span className="text-3xs text-stone-500 dark:text-stone-400 mr-1.5 uppercase font-semibold font-sans tracking-wider flex items-center gap-1">
                  <Filter className="w-3.5 h-3.5 text-emerald-550" />
                  Filter By Tag:
                </span>
                {allTags.slice(0, 6).map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setActiveTag(tag)}
                    className={`px-4 py-2 sm:px-3 sm:py-1 rounded text-xs sm:text-3xs font-bold cursor-pointer transition-all duration-150 ${
                      activeTag === tag
                        ? 'bg-emerald-600 text-yellow-300 border border-emerald-500 shadow-md'
                        : 'bg-stone-105/80 dark:bg-[#15201a] hover:bg-stone-200 dark:hover:bg-[#1c2c23] text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-emerald-500/15'
                    }`}
                  >
                    {tag === 'all' ? 'All Tags' : tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Tabs */}
            <div className="flex items-center overflow-x-auto no-scrollbar py-2 border-b border-stone-205 dark:border-emerald-500/15">
              <div className="flex space-x-2 md:space-x-4 pb-1">
                {categories.map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => {
                      setSelectedCategory(cat.value);
                      setActiveTag('all'); // reset tag
                    }}
                    className={`px-5 py-2.5 rounded font-serif text-xs tracking-wide whitespace-nowrap cursor-pointer transition-all ${
                      selectedCategory === cat.value
                        ? 'bg-emerald-600 text-yellow-300 border border-emerald-500 shadow-lg font-bold'
                        : 'text-stone-500 dark:text-stone-405 hover:text-stone-800 dark:hover:text-white border border-transparent hover:border-stone-200 dark:hover:border-emerald-500/10 hover:bg-stone-100 dark:hover:bg-emerald-950/25'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Regular Menu Grid */}
          <AnimatePresence mode="popLayout">
            {filteredItems.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-16 bg-[#16221c] rounded-xl border border-dashed border-emerald-500/20 max-w-xl mx-auto"
              >
                <Search className="w-10 h-10 text-stone-600 mx-auto mb-3" />
                <h4 className="text-lg font-serif font-semibold text-stone-300">No Food Found</h4>
                <p className="text-stone-500 font-sans text-xs mt-1 px-4">
                  We don't have matches for "{searchQuery}". Try browsing all items or searching with different keywords!
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                    setActiveTag('all');
                  }}
                  className="mt-4 bg-emerald-600 hover:bg-emerald-550 text-yellow-300 px-4 py-2 text-xs rounded font-bold shadow-md transition-colors"
                >
                  Reset All Filters
                </button>
              </motion.div>
            ) : (
              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {filteredItems.map((item) => (
                  <motion.div
                     layout
                     initial={{ opacity: 0, scale: 0.95 }}
                     animate={{ opacity: 1, scale: 1 }}
                     exit={{ opacity: 0, scale: 0.95 }}
                     transition={{ duration: 0.3 }}
                     key={item.id}
                     className="bg-white dark:bg-[#16221c]/80 hover:bg-stone-50 dark:hover:bg-[#1a2821] rounded-lg overflow-hidden shadow-lg hover:shadow-xl border border-stone-200/60 dark:border-emerald-500/15 hover:border-stone-300 dark:hover:border-emerald-500/35 flex flex-col group transition-all duration-300"
                  >
                    {/* Thumbnail */}
                    <div className="relative h-48 overflow-hidden bg-[#0f1411]">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      {/* Rating pill */}
                      <span className="absolute bottom-3 left-3 bg-[#121c16]/95 backdrop-blur-sm text-yellow-405 font-sans text-3xs font-bold px-2 py-1 rounded flex items-center gap-0.5 shadow border border-emerald-500/15">
                        <Star className="w-3 h-3 fill-yellow-450 text-yellow-455 shrink-0" />
                        {item.rating}
                      </span>
                    </div>

                    {/* Content text */}
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="text-sm font-serif font-bold text-stone-900 dark:text-white group-hover:text-yellow-450 transition-colors line-clamp-1 mb-1">
                          {item.name}
                        </h4>
                        <p className="text-2xs text-stone-605 dark:text-stone-400 font-sans line-clamp-2 leading-relaxed mb-3">
                          {item.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-stone-150 dark:border-emerald-500/15 flex items-center justify-between">
                        <span className="text-sm font-bold text-stone-800 dark:text-stone-200">
                          Rs. {item.price}
                        </span>
                        
                        <button
                          onClick={() => onAddToOrder(item)}
                          className="bg-emerald-50 hover:bg-emerald-600 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-500/25 text-emerald-600 dark:text-emerald-400 hover:text-white dark:hover:text-yellow-300 text-3xs font-bold px-3 py-2 rounded transition-all duration-200 cursor-pointer flex items-center gap-1"
                        >
                          <ShoppingCart className="w-3.5 h-3.5 text-current" />
                          <span>Order</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}

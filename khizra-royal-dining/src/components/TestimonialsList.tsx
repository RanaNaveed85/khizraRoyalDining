import React from 'react';
import { Quote, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { TESTIMONIALS } from '../data';

export default function TestimonialsList() {
  return (
    <section id="reviews" className="py-24 bg-[#FAF9F6] dark:bg-[#0f1411] border-t border-stone-200 dark:border-emerald-500/15 relative transition-colors duration-300">
      {/* Curved background line */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.02)_1px,transparent_1px)] [background-size:16px_16px] opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-yellow-405 font-serif font-semibold text-xs uppercase tracking-widest block mb-2">⭐ Honored Guest Reviews</span>
          <h2 className="text-3xl sm:text-5xl font-serif text-stone-900 dark:text-white font-bold mb-4">
            Words From Our Diners
          </h2>
          <p className="text-stone-600 dark:text-stone-400 font-sans font-light text-sm">
            We are deeply committed to absolute perfection in food prep and gracious subcontinental hospitality. Read testimonials from recognized guides and valued food enthusiasts.
          </p>
        </div>

        {/* Testimonials Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              key={t.id}
              className="bg-white dark:bg-[#16221c] rounded-2xl p-8 shadow-2xl border border-stone-200/60 dark:border-emerald-500/15 hover:border-emerald-500/35 relative flex flex-col justify-between group transition-all duration-300"
            >
              {/* Star review header */}
              <div>
                <div className="flex items-center space-x-1 text-gold-500 mb-6">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4.5 h-4.5 fill-current text-current"
                    />
                  ))}
                </div>

                {/* Testimonial Quote body */}
                <p className="text-stone-700 dark:text-stone-300 font-sans font-light text-sm leading-relaxed italic relative mb-8">
                  "{t.review}"
                </p>
              </div>

              {/* User Avatar Info */}
              <div className="flex items-center space-x-4 pt-6 border-t border-stone-150 dark:border-emerald-500/15 mt-auto">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-emerald-500/25 shadow-inner">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                   <h4 className="text-stone-900 dark:text-white font-serif font-bold text-sm">{t.name}</h4>
                   <p className="text-stone-505 dark:text-stone-400 font-sans text-3xs uppercase tracking-wider mt-0.5">{t.role}</p>
                </div>
              </div>

              {/* absolute quote icon decoration */}
              <div className="absolute top-8 right-8 text-white/[0.02] group-hover:text-emerald-500/5 transition-colors duration-300 pointer-events-none">
                <Quote className="w-10 h-10 transform scale-x-[-1]" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Brand Accolades Section */}
        <div className="mt-16 text-center border-t border-stone-200 dark:border-emerald-500/15 pt-16">
          <p className="text-stone-500 font-sans text-xs tracking-widest uppercase mb-6 font-semibold">Featured & Trusted In</p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-300">
            <span className="font-serif text-lg md:text-xl font-bold tracking-wider text-stone-500 dark:text-stone-300 hover:text-gold-400 cursor-default">Lahore Food Chronicles</span>
            <span className="font-sans text-lg md:text-xl font-semibold tracking-widest text-stone-500 dark:text-stone-300 hover:text-gold-400 cursor-default">PUNJAB TOURISM</span>
            <span className="font-serif text-lg md:text-xl italic font-black text-stone-500 dark:text-stone-300 hover:text-gold-400 cursor-default">The Savor Tribune</span>
            <span className="font-sans text-lg md:text-xl font-bold text-stone-500 dark:text-stone-300 hover:text-gold-405 cursor-default">ZAIQA FOODS</span>
          </div>
        </div>

      </div>
    </section>
  );
}

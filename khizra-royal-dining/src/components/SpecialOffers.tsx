import React, { useState, useEffect } from 'react';
import { Percent, Tag, Copy, Check, Clock, Sparkles, Gift, Flame, Users, Calendar, Award, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function SpecialOffers() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState({
    hours: 14,
    minutes: 42,
    seconds: 59,
  });

  // Countdown clock effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 12, minutes: 0, seconds: 0 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const offers = [
    {
      id: 'eid-deal',
      title: 'Grand Eid Mubarak Feast',
      description: 'Savor festive joy with our premium Eid Special. Enjoy a Full Chicken Karahi, 4 Seekh Kebabs, 4 Fresh Naans, and 1 Jug of Mint Margaritas for your entire family.',
      code: 'EIDMUBARAK',
      badge: 'Eid Holiday Special',
      discount: 'Rs. 1,500 FLAT OFF',
      icon: Gift,
      iconColor: 'text-yellow-400 bg-emerald-950/40 border border-yellow-500/20',
      bgColor: 'bg-[#131d16]',
      borderColor: 'border-emerald-500/25',
    },
    {
      id: 'family-deal',
      title: 'Shahi Royal Family Platter',
      description: 'The ultimate gathering feast. 1 Royal BBQ Platter, 2 Classic Biryanis, 6 Hot Clay Tandoor Roti, and 4 Sweet Badami Lassis perfect for a family of 4 to 6.',
      code: 'KHANDAN88',
      badge: 'Family Gathering Deal',
      discount: 'Save Rs. 2,100',
      icon: Users,
      iconColor: 'text-emerald-400 bg-emerald-950/40 border border-emerald-500/20',
      bgColor: 'bg-[#16221c]',
      borderColor: 'border-emerald-500/15',
    },
    {
      id: 'bbq-nights',
      title: 'Sizzling Firewood BBQ Nights',
      description: 'Get an instant upgrade on any charcoal order. Buy any 2 skewers of Beef Seekh Kebabs or Tikka boti, and unlock a free plate of piping hot Garlic Naan.',
      code: 'SIZZLEFIRE',
      badge: 'Midnight Live BBQ',
      discount: 'Complimentary Naan',
      icon: Flame,
      iconColor: 'text-orange-400 bg-orange-950/40 border border-orange-500/20',
      bgColor: 'bg-[#16221c]',
      borderColor: 'border-emerald-500/15',
    },
    {
      id: 'weekend-deal',
      title: 'Grand Lahore Weekend Discount',
      description: 'Celebrate your weekend on Mall Road! Receive a flat 15% discount on the entire dinner bill when checking in before 7:00 PM on Friday, Saturday, or Sunday.',
      code: 'WEEKEND15',
      badge: 'Weekend Early Bird',
      discount: 'FLAT 15% OFF',
      icon: Calendar,
      iconColor: 'text-yellow-401 bg-yellow-950/30 border border-yellow-500/25',
      bgColor: 'bg-[#131d16]',
      borderColor: 'border-emerald-500/25',
    },
    {
      id: 'lunch-special',
      title: 'Quick Executive Lunch Deal',
      description: 'Sizzle up your mid-day breaks. Get our hearty individual Chicken Karahi portion, 2 hot Naans, and mint raita delivered or served in 15 minutes flat.',
      code: 'EXECEAT',
      badge: '12 PM - 3 PM Lunch',
      discount: 'Only Rs. 799 Complete',
      icon: Award,
      iconColor: 'text-emerald-400 bg-emerald-950/40 border border-emerald-500/20',
      bgColor: 'bg-[#16221c]',
      borderColor: 'border-emerald-500/15',
    },
    {
      id: 'student-deal',
      title: 'High-Energy Student Discount',
      description: 'Need a study break? Bring or upload your valid student ID card to secure a flat 20% off on all Crispy Crunch Zinger Burgers and Fusion Pizzas.',
      code: 'CAMPUS20',
      badge: 'Valid Student ID Required',
      discount: '20% STUDENT DISCOUNT',
      icon: GraduationCap,
      iconColor: 'text-yellow-450 bg-yellow-950/40 border border-yellow-500/20',
      bgColor: 'bg-[#16221c]',
      borderColor: 'border-emerald-500/15',
    }
  ];

  return (
    <section id="offers" className="py-24 bg-[#FAF9F6] dark:bg-[#0f1411] text-stone-900 dark:text-white relative overflow-hidden border-t border-stone-200 dark:border-emerald-500/20 transition-colors duration-300">
      {/* Absolute decorative radiant backdrops */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[420px] h-[420px] bg-yellow-500/5 rounded-full blur-3xl opacity-55 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title & Header with countdown clock */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl text-left">
            <span className="text-yellow-405 font-sans font-extrabold text-xs uppercase tracking-widest block mb-2">🏷️ Golden Privilege Deals</span>
            <h2 className="text-3xl sm:text-5xl font-serif font-black text-stone-900 dark:text-white mb-4">
              Premium Special Offers
            </h2>
            <p className="text-stone-600 dark:text-stone-300 font-sans font-light text-sm leading-relaxed">
              Savor the high heritage of Lahore with custom curated deals, holiday specials, and festive discount coupons designed to deliver exquisite taste and exceptional value.
            </p>
          </div>

          {/* Golden/Emerald Elegant Countdown Timer */}
          <div className="bg-white dark:bg-[#121c16]/95 border border-stone-200 dark:border-emerald-500/25 shadow-xl rounded-2xl px-6 py-4.5 flex items-center space-x-4 self-start lg:self-auto">
            <div className="text-yellow-405">
              <Clock className="w-8 h-8 animate-pulse text-yellow-400" />
            </div>
            <div>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block font-bold font-sans">Limited-Time Offer Expires In</span>
              <div className="flex items-baseline space-x-1.5 font-mono text-2xl font-black text-stone-900 dark:text-white">
                <span>{timeLeft.hours.toString().padStart(2, '0')}</span>
                <span className="text-yellow-405 text-lg animate-pulse">:</span>
                <span>{timeLeft.minutes.toString().padStart(2, '0')}</span>
                <span className="text-yellow-405 text-lg animate-pulse">:</span>
                <span>{timeLeft.seconds.toString().padStart(2, '0')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Offers Grid: responsive cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offers.map((offer, idx) => {
            const IconComponent = offer.icon;
            const cardBg = offer.id === 'eid-deal' || offer.id === 'weekend-deal' ? 'dark:bg-[#131d16]' : 'dark:bg-[#16221c]';
            return (
              <motion.div
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                key={offer.id}
                className={`bg-white ${cardBg} border border-stone-200/80 dark:${offer.borderColor} hover:border-emerald-500 dark:hover:border-yellow-400/40 rounded-2xl p-6 sm:p-8 relative overflow-hidden group shadow-lg hover:shadow-xl flex flex-col justify-between transition-all duration-300`}
              >
                <div>
                  {/* Header parts with Icon and Badge */}
                  <div className="flex items-start justify-between mb-6 gap-2">
                    <div className={`p-2.5 rounded-xl ${offer.iconColor}`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    
                    <span className="bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-500/25 text-emerald-700 dark:text-emerald-350 text-3xs uppercase tracking-widest font-black px-2.5 py-1 rounded">
                      {offer.badge}
                    </span>
                  </div>

                  {/* Discount Highlighting Pillow */}
                  <div className="inline-flex items-center space-x-1.5 text-amber-705 dark:text-yellow-350 font-sans text-xs font-black bg-amber-500/10 dark:bg-yellow-500/10 px-3 py-1.5 rounded-lg border border-amber-500/20 dark:border-yellow-500/20 mb-4 uppercase tracking-wide">
                    <Percent className="w-3.5 h-3.5 text-amber-600 dark:text-yellow-400" />
                    <span>{offer.discount}</span>
                  </div>

                  {/* Heading & description */}
                  <h3 className="text-xl font-serif font-bold text-stone-900 dark:text-white mb-3 group-hover:text-amber-600 dark:group-hover:text-yellow-405 transition-colors text-left">
                    {offer.title}
                  </h3>
                  
                  <p className="text-stone-605 dark:text-stone-300 font-sans font-light text-xs leading-relaxed mb-6 text-left line-clamp-3">
                    {offer.description}
                  </p>
                </div>

                {/* Promo Coupon Copy Section */}
                <div className="flex items-center justify-between gap-4 pt-5 border-t border-stone-150 dark:border-white/[0.04] mt-auto">
                  <div className="text-left">
                    <span className="text-[9px] text-stone-500 dark:text-[#8e8d8a] font-sans font-semibold block uppercase tracking-wider">Coupon Code</span>
                    <div className="flex items-center space-x-1 mt-0.5">
                      <Tag className="w-3 h-3 text-emerald-500 dark:text-emerald-400" />
                      <span className="font-mono font-black text-sm text-yellow-600 dark:text-yellow-400">{offer.code}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleCopyCode(offer.code)}
                    className={`px-4 py-2 rounded font-sans font-bold text-3xs tracking-wider uppercase flex items-center justify-center space-x-1.5 cursor-pointer transition-all ${
                      copiedCode === offer.code
                        ? 'bg-emerald-600 border border-emerald-500 text-white shadow-xl px-4'
                        : 'bg-amber-500 dark:bg-gold-500 hover:bg-amber-600 dark:hover:bg-gold-605 text-stone-950 border border-amber-500 dark:border-gold-500 shadow-md transform hover:scale-[1.02]'
                    }`}
                  >
                    <AnimatePresence mode="wait">
                      {copiedCode === offer.code ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-white" />
                          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Copied!</motion.span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-current shrink-0" />
                          <span>Copy Code</span>
                        </>
                      )}
                    </AnimatePresence>
                  </button>
                </div>

                {/* Glowing bottom right accent shadow indicator */}
                <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-yellow-500/10 transition-all duration-300 pointer-events-none" />
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Highlight Promotional Banner */}
        <div className="mt-16 bg-white dark:bg-[#121c16]/85 border border-stone-200/80 dark:border-emerald-500/25 p-6 sm:p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center space-x-4">
            <div className="bg-emerald-550/10 p-3.5 rounded-xl border border-emerald-500/20 shadow-inner">
              <Sparkles className="w-6 h-6 text-yellow-500 animate-pulse" />
            </div>
            <div className="text-left">
              <h4 className="text-stone-900 dark:text-white font-serif font-black text-sm sm:text-base">Have an Upcoming Birthday, Milestone or Large Catering Event?</h4>
              <p className="text-stone-605 dark:text-stone-300 font-sans text-xs font-light mt-1 w-full max-w-2xl">Let us curate the ultimate feast. Gain bespoke live-barbecue menus and custom-cooked clay tandoor packages for parties over 10 guests.</p>
            </div>
          </div>
          <a
            href="#reservation"
            className="bg-emerald-600 border border-emerald-555 hover:bg-emerald-550 text-yellow-305 hover:text-white font-serif font-bold text-xs py-3.5 px-6.5 rounded shadow-lg hover:scale-[1.02] transform transition-all duration-150 whitespace-nowrap block"
          >
            Request VIP Setup
          </a>
        </div>

      </div>
    </section>
  );
}


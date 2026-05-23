import React from 'react';
import { MapPin, Phone, MessageSquare, Instagram, Facebook, Twitter, Award, Sparkles, Navigation } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const phoneNumber = '+923214567890';
  const whatsappUrl = `https://wa.me/${phoneNumber.replace('+', '')}?text=Hi%20Khizra%20Royal%20Dining,%20I%20would%2520like%2520to%2520book%20a%20private%2520event%20table.`;

  return (
    <footer className="bg-[#FAF9F6] dark:bg-[#0f1411] text-stone-600 dark:text-stone-400 font-sans border-t border-stone-200 dark:border-emerald-500/15 relative transition-colors duration-300">
      {/* Visual glowing separator */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500/20 dark:via-emerald-500/40 to-transparent pointer-events-none" />

      {/* Top Footer Main Blocks */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 text-left">
          
          {/* Col 1: Branding and description (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <a href="#home" className="flex items-center space-x-2">
              <span className="font-serif text-2xl font-bold tracking-tight text-stone-900 dark:text-white">
                KHIZRA
              </span>
              <span className="text-emerald-700 dark:text-[#10b981] font-sans tracking-widest text-[10px] sm:text-xs font-semibold px-2 py-0.5 border border-emerald-500/20 dark:border-[#10b981]/20 rounded uppercase">
                ROYAL DINING
              </span>
            </a>
            
            <p className="text-stone-600 dark:text-stone-400 text-xs font-light leading-relaxed">
              Serving unmatched, aromatic heritage culinary recipes on Mall Road, Lahore. Crafted daily by generational subcontinental spice masters utilizing premium meats in real clay furnaces.
            </p>

            {/* Social Icons with custom borders */}
            <div className="flex items-center space-x-3.5 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-stone-100 dark:bg-[#16221c] border border-stone-200 dark:border-emerald-500/15 text-stone-700 dark:text-stone-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-600/30 dark:hover:border-emerald-500/40 transition-colors cursor-pointer"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-stone-100 dark:bg-[#16221c] border border-stone-200 dark:border-emerald-500/15 text-stone-700 dark:text-stone-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-600/30 dark:hover:border-emerald-500/40 transition-colors cursor-pointer"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-stone-100 dark:bg-[#16221c] border border-stone-200 dark:border-emerald-500/15 text-stone-700 dark:text-stone-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-600/30 dark:hover:border-emerald-500/40 transition-colors cursor-pointer"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: High links (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif text-stone-900 dark:text-white font-semibold text-xs uppercase tracking-wider">Quick Navigation</h4>
            <ul className="space-y-2.5 text-xs text-stone-500 dark:text-text-400">
              <li>
                <a href="#home" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors block">Welcome Lobby</a>
              </li>
              <li>
                <a href="#menu" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors block">Our Fresh Menu</a>
              </li>
              <li>
                <a href="#offers" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors block">Curated Deals</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors block">Visual Gallery</a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors block">Diners Reviews</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Key Operations and timing (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-stone-900 dark:text-white font-semibold text-xs uppercase tracking-wider">Operating Schedules</h4>
            <div className="space-y-3.5 text-xs text-stone-605 dark:text-stone-400 font-light">
              <div className="flex justify-between border-b border-stone-200 dark:border-emerald-500/15 pb-1.5">
                <span>Monday - Friday:</span>
                <strong className="text-stone-800 dark:text-zinc-200">12:00 PM - 12:00 AM</strong>
              </div>
              <div className="flex justify-between border-b border-stone-200 dark:border-emerald-500/15 pb-1.5">
                <span>Saturday - Sunday:</span>
                <strong className="text-stone-800 dark:text-zinc-200">12:00 PM - 01:00 AM</strong>
              </div>
              <div className="flex justify-between pb-1.5 text-xs">
                <span>Rooftop Deck:</span>
                <strong className="text-emerald-400 font-semibold">04:00 PM - 12:00 AM</strong>
              </div>
              <div className="text-3xs text-stone-500 italic leading-relaxed pt-1">
                * Note: Traditional heavy Karahis cooked live over real tinder. Fresh prep takes 25-35 minutes minimum!
              </div>
            </div>
          </div>

          {/* Col 4: Quick address + click CTA references (3 cols) */}
          <div className="lg:col-span-3 space-y-4 text-left">
            <h4 className="font-serif text-stone-900 dark:text-white font-semibold text-xs uppercase tracking-wider">Contact Detail</h4>
            
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-stone-600 dark:text-stone-300 leading-relaxed font-light">
                  54-A, Mall Road, Opposite Aitchison College, G.O.R.-1, Lahore, Pakistan
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-600 dark:text-emerald-500 shrink-0" />
                <a href={`tel:${phoneNumber}`} className="text-stone-700 dark:text-stone-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors font-medium">
                  +92 321 4567890
                </a>
              </div>

              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-500 shrink-0" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300 font-semibold flex items-center gap-1 hover:underline"
                >
                  WhatsApp Booking Desk
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Copyright & licensing details */}
      <div className="bg-stone-100 dark:bg-[#0c120e] border-t border-stone-200 dark:border-emerald-500/15 py-8 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-stone-505 dark:text-stone-500 text-xs">
          
          <div className="text-left font-light">
            <p>© {currentYear} Khizra Royal Dining. All Rights Reserved. Crafted with love on Mall Road, Lahore.</p>
          </div>

          <div className="flex items-center space-x-6 text-3xs uppercase tracking-wide">
            <span className="flex items-center gap-1 border-r border-stone-200 dark:border-[#16221c] pr-5">
              <Award className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-500" />
              Punjab Halal Certification Bureau
            </span>
            <a href="#reservation" className="hover:text-emerald-605 dark:hover:text-emerald-400 transition-colors">Dine-In Rules</a>
            <span className="text-stone-300 dark:text-stone-800">|</span>
            <a href="#menu" className="hover:text-emerald-605 dark:hover:text-emerald-400 transition-colors">Privacy Policy</a>
          </div>

        </div>
      </div>
    </footer>
  );
}

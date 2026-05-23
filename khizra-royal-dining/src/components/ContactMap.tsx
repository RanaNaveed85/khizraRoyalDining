import React, { useState } from 'react';
import { MapPin, Phone, MessageSquare, Mail, CornerUpRight, Copy, Share2, Compass, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ContactMap() {
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [selectedLandmark, setSelectedLandmark] = useState('mall');

  const addressText = '54-A, Mall Road, Opp. Aitchison College, G.O.R. - I, Lahore, Pakistan';
  const phoneNumber = '+923214567890';
  const whatsappUrl = `https://wa.me/${phoneNumber.replace('+', '')}?text=Hi%20Khizra%20Royal%20Dining,%20I%20would%20like%20to%2520inquire%20about%20group%20reservation%20tables%20and%20menu%20packages.`;

  const landmarks = {
    mall: {
      name: 'Mall Road Flagship',
      details: 'Opposite Aitchison College Gate. Main commercial boulevard with valet parking available.',
      timeVal: 'Valet: Free'
    },
    gulberg: {
      name: 'Gulberg Boutique Express',
      details: 'Kasuri Road, Near Liberty Circle, Lahore. Cozy boutique layout and dessert bar.',
      timeVal: 'Parking: Street'
    },
    johartown: {
      name: 'Johar Town Family Pavilion',
      details: 'PIA Main Boulevard, Block F. Massive visual dining decks and dedicated children play zone.',
      timeVal: 'Zone: Kids Play'
    }
  };

  const handleCopyAddr = () => {
    navigator.clipboard.writeText(addressText);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2500);
  };

  return (
    <section id="contact" className="py-24 bg-[#FAF9F6] dark:bg-[#0f1411] text-stone-900 dark:text-stone-300 relative border-t border-stone-200 dark:border-emerald-500/15 overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-emerald-405 font-serif font-semibold text-xs uppercase tracking-widest block mb-2">📍 Visit Khizra Royal Dining</span>
          <h2 className="text-3xl sm:text-5xl font-serif text-stone-900 dark:text-white font-bold mb-4">
            Locate Us in Lahore
          </h2>
          <p className="text-stone-600 dark:text-stone-300 font-sans font-light text-sm">
            We are nestled at prime historic hubs across Lahore. Enjoy safe VIP valet services, warm greetings, and aromatic firewood aromas. Open daily for Lunch & Dinner.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left panel: Info Details (5 cols) */}
          <div className="lg:col-span-5 text-left space-y-8">
            <div className="bg-white dark:bg-[#16221c] rounded-xl p-6.5 shadow-2xl border border-stone-200/60 dark:border-emerald-500/15 hover:border-emerald-500/30 transition-all text-stone-700 dark:text-stone-300">
              <h3 className="text-lg font-serif font-extrabold text-emerald-500 dark:text-emerald-400 mb-4 uppercase tracking-wide">Primary Branch</h3>
              
              <div className="space-y-5 text-sm font-sans text-stone-705 dark:text-stone-300">
                {/* Physical address */}
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <span className="font-semibold text-stone-900 dark:text-white block">Postal Address</span>
                    <p className="text-xs text-stone-605 dark:text-stone-450 leading-relaxed mt-1">{addressText}</p>
                    
                    <button
                      onClick={handleCopyAddr}
                      className="mt-2.5 flex items-center space-x-1 text-3xs font-bold text-emerald-555 dark:text-emerald-400 hover:text-emerald-350 border border-emerald-500/25 px-2.5 py-1 rounded hover:bg-emerald-500/10 cursor-pointer transition-all"
                    >
                      {copiedAddress ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-450" />
                          <span className="text-emerald-450">Copied to Clipboard!</span>
                        </>
                      ) : (
                        <>
                          <Compass className="w-3 h-3 text-current" />
                          <span>Copy Address</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Telephone numbers */}
                <div className="flex items-start gap-3 border-t border-stone-200 dark:border-emerald-500/15 pt-4">
                  <Phone className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-stone-900 dark:text-white block">Direct Reservation Calling</span>
                    <a href={`tel:${phoneNumber}`} className="text-xs text-stone-700 dark:text-stone-350 hover:text-emerald-500 dark:hover:text-emerald-400 hover:underline block mt-1 transition-colors">
                      +92 (321) 456-7890
                    </a>
                    <a href="tel:+923001234567" className="text-xs text-stone-700 dark:text-stone-350 hover:text-emerald-500 dark:hover:text-emerald-400 hover:underline block transition-colors">
                      +92 (300) 123-4567
                    </a>
                  </div>
                </div>

                {/* WhatsApp Help Desk */}
                <div className="flex items-start gap-3 border-t border-stone-200 dark:border-emerald-500/15 pt-4">
                  <MessageSquare className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-stone-900 dark:text-white block">WhatsApp Support Desk</span>
                    <p className="text-xs text-stone-500 dark:text-stone-455 mb-2">Instantly chat with our booking supervisors on WhatsApp lines.</p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-emerald-600 hover:bg-emerald-500 text-white text-3xs font-bold tracking-wider uppercase px-4 py-2 rounded flex items-center gap-1.5 w-fit shadow-md hover:scale-[1.02] transform transition-all cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5 fill-current" />
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Landmarks Switcher block */}
            <div className="bg-white dark:bg-[#16221c] text-stone-700 dark:text-stone-200 rounded-xl p-6 shadow-2xl border border-stone-200/60 dark:border-emerald-500/15">
              <h3 className="text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-extrabold mb-4 font-sans flex items-center gap-1.5">
                <Compass className="w-4.5 h-4.5 text-emerald-500" />
                Select Branch Info
              </h3>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {Object.keys(landmarks).map((key) => (
                  <button
                    key={key}
                    onClick={() => setSelectedLandmark(key)}
                    className={`px-3 py-1.5 rounded text-3xs font-bold font-sans cursor-pointer transition-colors ${
                      selectedLandmark === key
                        ? 'bg-emerald-600 text-white font-bold'
                        : 'bg-stone-100 hover:bg-stone-200 dark:bg-[#0f1411] dark:hover:bg-[#121c15] text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-emerald-500/15'
                    }`}
                  >
                    {landmarks[key as keyof typeof landmarks].name.split(' ')[0]}
                  </button>
                ))}
              </div>

              <div className="bg-[#FAF9F6]/90 dark:bg-[#0f1411]/80 p-4 rounded border border-stone-200 dark:border-emerald-500/15 text-xs">
                <h4 className="font-semibold font-serif text-stone-900 dark:text-white mb-1 text-sm">
                  {landmarks[selectedLandmark as keyof typeof landmarks].name}
                </h4>
                <p className="text-stone-600 dark:text-stone-300 font-sans text-3xs leading-relaxed font-light mb-2">
                  {landmarks[selectedLandmark as keyof typeof landmarks].details}
                </p>
                <span className="text-emerald-600 dark:text-emerald-400 text-3xs font-bold font-mono">
                  {landmarks[selectedLandmark as keyof typeof landmarks].timeVal}
                </span>
              </div>
            </div>
          </div>

          {/* Right panel: Premium Custom Map Placeholder Mock (7 cols) */}
          <div className="lg:col-span-7 h-[480px] bg-[#16221c] rounded-2xl p-4 shadow-2xl border border-emerald-500/15 flex flex-col justify-between overflow-hidden relative">
            
            {/* Visual Header within frame */}
            <div className="flex items-center justify-between border-b border-emerald-500/15 pb-3 mb-3 z-10 relative bg-[#16221c]">
              <div className="flex items-center space-x-2">
                <Compass className="w-5 h-5 text-emerald-400 shrink-0 animate-pulse" />
                <div className="text-left">
                  <h4 className="font-serif font-extrabold text-white text-xs uppercase leading-tight">Live Route Navigation</h4>
                  <span className="text-3xs text-stone-455 font-light font-sans">Mall Road Flagship, G.O.R.-1 Lahore</span>
                </div>
              </div>
              
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#0f1411] hover:bg-[#121c15] border border-emerald-500/20 text-emerald-400 hover:text-emerald-300 px-3.5 py-1.5 rounded font-sans text-3xs font-extrabold tracking-wider uppercase flex items-center gap-1 cursor-pointer transition-colors"
              >
                <CornerUpRight className="w-3 h-3" />
                Google Directions
              </a>
            </div>

            {/* Custom Interactive Vector Map Canvas Placeholder */}
            <div className="flex-1 bg-[#0f1411] rounded-xl relative overflow-hidden flex items-center justify-center border border-emerald-500/15">
              
              {/* Abstract Map Background Grids */}
              <div className="absolute inset-x-0 top-12 h-0.5 bg-white/[0.03]" />
              <div className="absolute inset-x-0 top-32 h-0.5 bg-white/[0.03]" />
              <div className="absolute inset-x-0 bottom-24 h-0.5 bg-white/[0.03]" />
              <div className="absolute inset-y-0 left-20 w-0.5 bg-white/[0.03]" />
              <div className="absolute inset-y-0 right-32 w-0.5 bg-white/[0.03]" />
              <div className="absolute inset-y-0 left-[60%] w-0.5 bg-white/[0.03]" />
              
              {/* Curved diagonal Highway line */}
              <div className="absolute -translate-y-8 top-1/2 left-0 w-full h-8 bg-emerald-500/10 -rotate-12 border-t border-b border-emerald-500/25" />
              
              {/* Landmark Pins */}
              <div className="absolute top-[20%] left-[15%] text-left text-3xs font-sans text-stone-605 bg-[#16221c] border border-emerald-500/15 px-1.5 py-0.5 rounded shadow pointer-events-none">
                📍 Lahore Zoo
              </div>
              <div className="absolute top-[48%] right-[10%] text-left text-3xs font-sans text-stone-605 bg-[#16221c] border border-emerald-500/15 px-1.5 py-0.5 rounded shadow pointer-events-none">
                📍 Jinnah Garden
              </div>
              <div className="absolute top-[75%] left-[45%] text-left text-3xs font-sans text-stone-605 bg-[#16221c] border border-emerald-500/15 px-1.5 py-0.5 rounded shadow pointer-events-none">
                📍 G.O.R Officers Club
              </div>

              {/* Main Restaurant Custom Pin Marker (Center) */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                className="absolute top-[40%] left-[52%] z-10 flex flex-col items-center"
              >
                {/* Glowing target rings */}
                <div className="absolute -inset-2.5 bg-emerald-500/15 rounded-full animate-ping pointer-events-none" />
                <div className="absolute -inset-1 bg-emerald-500/20 rounded-full animate-pulse pointer-events-none" />
                
                <div className="bg-[#16221c] border border-emerald-500 text-emerald-400 p-2.5 rounded-full shadow-lg">
                  <MapPin className="w-7 h-7 fill-emerald-500 text-[#16221c]" />
                </div>
                
                <div className="bg-[#0c120e] text-white border border-emerald-500/30 px-3 py-1.5 rounded-lg shadow-2xl text-center mt-2 whitespace-nowrap min-w-[140px]">
                  <span className="text-3xs font-serif font-extrabold text-emerald-400 uppercase tracking-widest block">MAIN ROAD FLAGSHIP</span>
                  <span className="text-[9px] font-sans text-emerald-100/95 leading-none block mt-0.5">Valet Seating Ready</span>
                </div>
              </motion.div>

              {/* Map Scale footer overlay */}
              <div className="absolute bottom-3 left-3 bg-[#0f1411]/90 text-zinc-350 font-mono text-[9px] px-2.5 py-1 rounded border border-emerald-500/15 shadow pointer-events-none">
                SCALE: 100m
              </div>
              
              <div className="absolute bottom-3 right-3 bg-[#0f1411]/90 text-white font-sans text-[9px] px-2 py-1 rounded border border-emerald-500/15 shadow-md-sm">
                ⭐ Rated 4.9 on Google Maps
              </div>

            </div>

            {/* Custom Interactive Directions input helper */}
            <div className="mt-3 pt-3 border-t border-emerald-500/15 flex flex-col sm:flex-row items-center gap-3">
              <input
                disabled
                type="text"
                placeholder="Showing route from: Lahore Cantt Railway Station"
                className="flex-1 w-full bg-[#0f1411] border border-emerald-500/15 rounded px-3 py-2 text-3xs font-sans text-stone-500 placeholder-stone-400 focus:outline-none"
              />
              <a
                href="https://maps.apple.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-sans text-3xs font-semibold px-4 py-2.5 rounded text-center transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-lg hover:scale-[1.02] transform"
              >
                Launch Navigation App
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

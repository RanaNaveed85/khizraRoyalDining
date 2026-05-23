import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, X, MessageCircle, ShoppingBag, Clock } from 'lucide-react';
import { FoodItem } from '../types';

interface CartItem {
  item: FoodItem;
  quantity: number;
}

interface WhatsAppOrderButtonProps {
  cartItems: CartItem[];
}

export default function WhatsAppOrderButton({ cartItems }: WhatsAppOrderButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [customMessage, setCustomMessage] = useState('');

  // Default WhatsApp number for Khizra Royal Dining
  const whatsappNumber = '+923001234567';

  // Calculate cart stats
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.item.price * item.quantity, 0);

  // Generate formatted message
  const getPreFilledMessage = () => {
    if (cartItems.length === 0) {
      return customMessage.trim() || 'Hello Khizra Royal Dining, I want to place an order.';
    }

    let msg = `Hello Khizra Royal Dining! 🌿\nI would like to place a pre-order from your menu:\n\n`;
    cartItems.forEach((c) => {
      msg += `▪️ *${c.quantity}x* ${c.item.name} (Rs. ${c.item.price * c.quantity})\n`;
    });
    msg += `\n*Total Items:* ${totalQuantity}\n*Estimated Total:* Rs. ${totalPrice}\n\n`;
    msg += customMessage.trim() ? `Note: ${customMessage.trim()}` : `Please confirm my order and share the active delivery/dine-in details. Thank you!`;
    return msg;
  };

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const encodedMessage = encodeURIComponent(getPreFilledMessage());
    const cleanNumber = whatsappNumber.replace(/[+\s-]/g, '');
    const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
    
    // Open in a new tab safely
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-24 right-4 sm:right-8 z-40 font-sans">
      
      {/* Floating pulsing button */}
      <div className="relative">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="relative flex items-center justify-center p-4 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white rounded-full shadow-[0_8px_30px_rgb(16,185,129,0.35)] hover:shadow-[0_8px_40px_rgb(16,185,129,0.5)] border border-emerald-400/20 cursor-pointer focus:outline-none z-10 group"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          id="whatsapp-floater"
        >
          {/* Inner Badge Count */}
          {totalQuantity > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-yellow-400 text-stone-950 font-sans font-black text-[10px] w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#0c0a09] animate-bounce">
              {totalQuantity}
            </span>
          )}

          {/* Glowing Aura Ring */}
          <span className="absolute inset-0 bg-emerald-500 rounded-full scale-100 group-hover:scale-110 opacity-20 animate-ping pointer-events-none" />

          {isOpen ? (
            <X className="w-6 h-6 transition-transform duration-300 transform rotate-90" />
          ) : (
            <MessageCircle className="w-6 h-6 text-white" />
          )}
        </motion.button>
      </div>

      {/* Luxury Chat Bubble Popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.93 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 20, stiffness: 220 }}
            className="fixed sm:absolute bottom-24 sm:bottom-20 left-4 right-4 sm:left-auto sm:right-0 w-auto sm:w-[360px] max-h-[75vh] sm:max-h-none overflow-y-auto sm:overflow-visible rounded-3xl bg-white dark:bg-[#0e1410]/95 backdrop-blur-md border border-stone-200 dark:border-emerald-500/25 shadow-2xl z-0 transition-colors duration-150"
            id="whatsapp-chat-bubble"
          >
            {/* Header: Brand Styling */}
            <div className="bg-gradient-to-r from-emerald-50/50 via-emerald-100/30 to-[#fcfbf9] dark:from-emerald-900/60 dark:to-green-950/40 p-4.5 border-b border-stone-200 dark:border-emerald-500/15 flex items-center justify-between text-left">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center font-bold font-serif text-yellow-300 border border-emerald-400/20 shadow-sm">
                    K
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-white dark:border-[#0c0a09] animate-pulse" />
                </div>
                <div>
                  <h4 className="text-stone-900 dark:text-white font-serif font-black text-xs sm:text-sm tracking-wide">Khizra Royal Dining</h4>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-[10px] text-emerald-700 dark:text-emerald-400 uppercase tracking-widest font-black font-sans leading-none">Online Ordering</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-full text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-white hover:bg-stone-200/50 dark:hover:bg-emerald-950/40 transition-colors"
                aria-label="Close widget"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body: Form with message options */}
            <form onSubmit={handleSendWhatsApp} className="p-4 sm:p-5 space-y-4">
              
              {/* Support Introduction Bubble */}
              <div className="bg-emerald-50/70 dark:bg-[#121c15] border border-emerald-200/50 dark:border-emerald-500/10 p-3 sm:p-3.5 rounded-2xl text-left">
                <p className="text-stone-700 dark:text-stone-200 text-xs leading-relaxed font-light">
                  Assalamu Alaikum! 🌿 Welcome to **Khizra Royal Dining**. Let us know which delicacies you'd like to order from our clay tandoors and live fire BBQ!
                </p>
                <div className="flex items-center gap-1 text-[10px] text-stone-500 dark:text-[#8e8d8a] font-mono mt-2">
                  <Clock className="w-3 h-3 text-emerald-500 shrink-0" />
                  <span>Avg reply time: ~2 minutes</span>
                </div>
              </div>

              {/* Connected Cart Display */}
              {cartItems.length > 0 ? (
                <div className="bg-emerald-50/30 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-500/20 p-3 rounded-xl space-y-2 text-left">
                  <span className="text-[9px] font-extrabold uppercase tracking-widest text-stone-500 dark:text-[#8e8d8a] flex items-center gap-1">
                    <ShoppingBag className="w-3.5 h-3.5 text-yellow-600 dark:text-yellow-405 shrink-0" />
                    Pending Pre-Order List
                  </span>
                  
                  <div className="max-h-24 overflow-y-auto space-y-1.5 pr-1 divide-y divide-emerald-500/10 dark:divide-emerald-500/10 scrollbar-thin">
                    {cartItems.map((c) => (
                      <div key={c.item.id} className="flex justify-between items-center text-3xs text-stone-600 dark:text-stone-300 pt-1.5 first:pt-0">
                        <span className="font-sans font-medium text-stone-900 dark:text-white truncate max-w-[200px]">
                          {c.quantity}x {c.item.name}
                        </span>
                        <span className="font-mono text-[10px] text-yellow-600 dark:text-yellow-405 font-bold shrink-0">
                          Rs. {c.item.price * c.quantity}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center pt-2 border-t border-emerald-500/15 text-xs">
                    <span className="text-[10px] text-stone-500 dark:text-stone-400 font-sans uppercase font-bold">Total Bill:</span>
                    <span className="font-mono text-emerald-700 dark:text-yellow-400 font-extrabold">Rs. {totalPrice}</span>
                  </div>
                </div>
              ) : (
                <div className="border border-stone-200 dark:border-white/[0.04] bg-stone-100/50 dark:bg-[#141211]/30 p-2.5 rounded-xl text-3xs text-stone-500 dark:text-stone-400 text-left flex items-center gap-1.5">
                  💡 *Tip:* Put some delicacies in your Menu Cart and they will populate here for quick checkout!
                </div>
              )}

              {/* Input for custom note/message */}
              <div className="space-y-1 text-left">
                <label className="text-[10px] uppercase tracking-wider font-extrabold text-[#8e8d8a]" htmlFor="whatsapp-msg">
                  {cartItems.length > 0 ? 'Custom Delivery/Dine-In Instructions:' : 'Your Message:'}
                </label>
                <textarea
                  id="whatsapp-msg"
                  className="w-full bg-stone-50 dark:bg-[#121613] border border-stone-250 dark:border-emerald-500/20 text-stone-900 dark:text-white p-2.5 rounded-xl text-xs placeholder-stone-450 dark:placeholder-stone-500 font-sans focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all shadow-inner block resize-none h-16"
                  placeholder={cartItems.length > 0 ? "Add specific notes (e.g. deliver to G.O.R.-1 rooftop garden)..." : "Hello Khizra Royal Dining, I want to place an order."}
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                />
              </div>

              {/* Submit trigger button */}
              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-550 text-yellow-300 hover:text-white py-3 rounded-xl font-bold text-xs tracking-wider uppercase transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:scale-[1.01] transform"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Start WhatsApp Order</span>
              </button>

            </form>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Trash2, Plus, Minus, CheckCircle, Smartphone } from 'lucide-react';
import { FoodItem } from '../types';

interface CartItem {
  item: FoodItem;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [checkedOut, setCheckedOut] = React.useState(false);
  
  const subtotal = cartItems.reduce((acc, curr) => acc + curr.item.price * curr.quantity, 0);
  const taxRate = 0.16; // 16% Punjab Sales Tax on services (PRA)
  const taxAmount = Math.round(subtotal * taxRate);
  const totalAmount = subtotal + taxAmount;
  
  const handleCheckout = () => {
    setCheckedOut(true);
  };

  const handleReset = () => {
    onClearCart();
    setCheckedOut(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop screen */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.55 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#000000] z-50 backdrop-blur-3xs"
          />

          {/* Drawer slide panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 23, stiffness: 220 }}
            className="fixed right-0 top-0 bottom-0 w-full sm:max-w-md bg-white dark:bg-[#141211]/95 text-stone-709 dark:text-stone-200 shadow-2xl z-50 flex flex-col justify-between border-l border-stone-200 dark:border-white/[0.08] transition-colors duration-300"
          >
            {/* Header */}
            <div className="p-5 border-b border-stone-200 dark:border-white/[0.06] flex items-center justify-between bg-stone-50 dark:bg-[#0c0a09]/90">
              <div className="flex items-center space-x-2.5">
                <ShoppingBag className="w-5 h-5 text-emerald-600 dark:text-gold-500" />
                <h3 className="font-serif font-bold text-stone-900 dark:text-white text-base">
                  Dining Table Pre-Order
                </h3>
                <span className="bg-emerald-600/10 dark:bg-gold-500/10 text-emerald-705 dark:text-gold-400 border border-emerald-600/20 dark:border-gold-500/20 text-3xs font-extrabold px-2 py-0.5 rounded-full">
                  {cartItems.reduce((total, cur) => total + cur.quantity, 0)} Items
                </span>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-stone-200/50 dark:hover:bg-white/5 text-stone-400 hover:text-stone-900 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5.5 h-5.5" />
              </button>
            </div>

            {/* Scrollable Container */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              <AnimatePresence mode="wait">
                {checkedOut ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12 space-y-4 text-stone-705 dark:text-stone-200"
                  >
                    <div className="w-14 h-14 bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle className="w-7 h-7" />
                    </div>
                    <h4 className="font-serif font-bold text-xl text-stone-900 dark:text-white">Pre-order Registered!</h4>
                    <p className="text-xs text-stone-505 dark:text-stone-400 font-sans max-w-xs mx-auto leading-relaxed">
                      We have attached this pre-ordered gourmet list to your seating ticket. It will start cooking live as soon as you arrive and scan your Reservation Ticket!
                    </p>
                    
                    <div className="p-4 bg-stone-50 dark:bg-stone-950 rounded border border-stone-200 dark:border-white/[0.06] text-xs text-left max-w-sm mx-auto">
                      <span className="text-3xs text-stone-500 block uppercase font-bold mb-1.5">Table Ticket Pre-order</span>
                      <ul className="space-y-1 text-3xs border-b border-stone-200 dark:border-white/[0.06] pb-2 mb-2 text-stone-600 dark:text-stone-300">
                        {cartItems.map((item) => (
                          <li key={item.item.id} className="flex justify-between">
                            <span>{item.item.name} x{item.quantity}</span>
                            <strong className="text-stone-900 dark:text-white font-mono">Rs. {item.item.price * item.quantity}</strong>
                          </li>
                        ))}
                      </ul>
                      <div className="flex justify-between font-bold text-stone-900 dark:text-white text-xs">
                        <span>Grand Total (with Tax):</span>
                        <span className="text-emerald-700 dark:text-gold-400">Rs. {totalAmount}</span>
                      </div>
                    </div>

                    <button
                      onClick={handleReset}
                      className="bg-stone-100 dark:bg-[#0c0a09] border border-stone-300 dark:border-white/[0.08] hover:bg-stone-200 dark:hover:bg-stone-950 text-stone-900 dark:text-white font-sans text-xs px-6 py-2.5 rounded cursor-pointer transition-colors"
                    >
                      Clear & Return
                    </button>
                  </motion.div>
                ) : cartItems.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-20 space-y-4 text-stone-500"
                  >
                    <ShoppingBag className="w-12 h-12 mx-auto stroke-1 text-stone-400" />
                    <h4 className="font-serif text-sm font-semibold text-stone-800 dark:text-stone-300">Pre-order cart is empty</h4>
                    <p className="text-3xs font-sans text-stone-500 dark:text-stone-450 leading-relaxed max-w-xs mx-auto">
                      Browse our high-heritage Lahori chicken karahi or charcoal platter, click "Order" to begin pre-scheduling your dinner menu.
                    </p>
                    <button
                      onClick={onClose}
                      className="bg-emerald-600 hover:bg-emerald-505 dark:bg-gold-500 dark:hover:bg-gold-400 text-white dark:text-stone-950 font-serif font-bold text-[11px] py-2 px-5 rounded shadow cursor-pointer"
                    >
                      Find Food Items
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-3"
                  >
                    {cartItems.map(({ item, quantity }) => (
                      <div
                        key={item.id}
                        className="bg-stone-50 dark:bg-[#0c0a09] rounded-lg p-3 border border-stone-200 dark:border-white/[0.06] flex space-x-3.5 relative group text-stone-600 dark:text-stone-300 transition-colors"
                      >
                        <div className="w-16 h-16 rounded overflow-hidden shrink-0 bg-stone-100 dark:bg-stone-950 border border-stone-200 dark:border-white/[0.04]">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        <div className="flex-1 flex flex-col justify-between text-left">
                          <div>
                            <h4 className="text-xs font-serif font-bold text-stone-900 dark:text-white pr-5 line-clamp-1">{item.name}</h4>
                            <span className="text-3xs font-mono text-emerald-600 dark:text-gold-450 font-semibold">Rs. {item.price} each</span>
                          </div>

                          <div className="flex items-center justify-between pt-1.5 mt-1 border-t border-stone-150 dark:border-white/[0.04]">
                            {/* Quantity buttons */}
                            <div className="flex items-center border border-stone-300 dark:border-white/[0.06] rounded overflow-hidden h-6.5 bg-white dark:bg-stone-950">
                              <button
                                onClick={() => onUpdateQuantity(item.id, -1)}
                                className="px-2 hover:bg-stone-100 dark:hover:bg-white/5 text-stone-400 text-xs cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2.5 text-xs text-stone-900 dark:text-white font-sans font-bold">{quantity}</span>
                              <button
                                onClick={() => onUpdateQuantity(item.id, 1)}
                                className="px-2 hover:bg-stone-100 dark:hover:bg-white/5 text-stone-400 text-xs cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <span className="text-xs font-semibold text-stone-900 dark:text-white font-mono">
                              Rs. {item.price * quantity}
                            </span>
                          </div>
                        </div>

                        {/* Remove item trigger button */}
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="absolute top-2.5 right-2.5 text-stone-400 hover:text-red-500 p-1 cursor-pointer transition-colors"
                          aria-label="Delete item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer Summary (Sticky Bottom) */}
            {cartItems.length > 0 && !checkedOut && (
              <div className="p-5 border-t border-stone-200 dark:border-white/[0.06] bg-stone-50 dark:bg-[#0c0a09]/90 space-y-4">
                <div className="space-y-2 text-xs font-sans text-stone-500 dark:text-stone-400">
                  <div className="flex justify-between">
                    <span>Menu Subtotal:</span>
                    <strong className="text-stone-900 dark:text-white font-mono">Rs. {subtotal}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Punjab Services Tax (16% PRA):</span>
                    <strong className="text-stone-900 dark:text-white font-mono">Rs. {taxAmount}</strong>
                  </div>
                  <div className="flex justify-between border-t border-stone-205 dark:border-white/[0.05] pt-2 text-sm font-bold text-stone-900 dark:text-white">
                    <span>Grand Total:</span>
                    <strong className="text-emerald-700 dark:text-gold-400 font-mono text-base">Rs. {totalAmount}</strong>
                  </div>
                </div>

                <div className="bg-emerald-600/5 dark:bg-gold-500/5 border border-emerald-600/15 dark:border-gold-500/15 p-2.5 text-[10px] text-emerald-700 dark:text-gold-400 text-left rounded">
                  📅 This is a <strong>dine-in pre-order</strong>. Check-out is simulated. No credit cards required during checkout!
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 dark:bg-gold-500 dark:hover:bg-gold-400 text-white dark:text-stone-950 font-serif font-bold text-center py-4 rounded shadow-lg transform hover:scale-[1.01] transition-all cursor-pointer"
                >
                  Link pre-orders to Seating Table
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

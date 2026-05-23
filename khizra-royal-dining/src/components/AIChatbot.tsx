import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, Send, Bot, User, ShoppingBag, Utensils, Calendar, MapPin, ChevronRight, HelpCircle } from 'lucide-react';
import { FoodItem } from '../types';
import { FOOD_ITEMS } from '../data';

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
  addedItem?: FoodItem;
}

interface AIChatbotProps {
  onAddToOrder: (item: FoodItem) => void;
}

const QUICK_SUGGESTIONS = [
  { icon: Utensils, text: "Recommend a BBQ dinner feast", payload: "I want to eat BBQ, what do you recommend?" },
  { icon: Sparkles, text: "What's the signature Nihari?", payload: "Tell me about the Shahi Beef Nihari and how to order it" },
  { icon: ShoppingBag, text: "Add mutton biryani & lassi", payload: "Please add 1 Shahi Mutton Biryani and 1 Shahi Badami Lassi to my order" },
  { icon: Calendar, text: "How do I reserve a rooftop table?", payload: "How can I book a table on the rooftop for tonight?" }
];

export default function AIChatbot({ onAddToOrder }: AIChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: "Assalamu Alaikum! 🌿 Welcome to the high-heritage courts of **Khizra Royal Dining**, Mall Road. \n\nI am your Shahi AI Concierge. I am honored to help you browse our live-fire BBQ, special clay-pot karahis, or directly add mouth-watering Lahori delicacies to your checkout ticket. \n\nHow may I indulge your palate today?",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  // Handle send message
  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Map existing conversation history for Gemini API
      const conversationHistory = messages
        .concat(userMessage)
        .map((m) => ({
          sender: m.sender,
          text: m.text
        }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ messages: conversationHistory })
      });

      if (!res.ok) {
        throw new Error("Mughal systems are resting. Please check if your GEMINI_API_KEY is configured.");
      }

      const data = await res.json();
      
      let addedItemDetected: FoodItem | undefined = undefined;

      // Handle actions returned by Gemini
      if (data.actions && Array.isArray(data.actions)) {
        for (const action of data.actions) {
          if (action.name === 'addToCart') {
            const itemId = action.args?.itemId;
            const quantity = action.args?.quantity || 1;
            const matchedItem = FOOD_ITEMS.find((f) => f.id === itemId);
            if (matchedItem) {
              // Add to actual React layout cart
              for (let i = 0; i < quantity; i++) {
                onAddToOrder(matchedItem);
              }
              addedItemDetected = matchedItem;
            }
          }
        }
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: data.text,
          timestamp: new Date(),
          addedItem: addedItemDetected
        }
      ]);

    } catch (err: any) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-err-${Date.now()}`,
          sender: 'bot',
          text: `⚠️ **Subcontinental Hospitality System Alert**\n\n${err.message || 'Apologies Sahib, I couldn\'t reach the servers. Please set up your GEMINI_API_KEY in the Settings > Secrets panel.'}`,
          timestamp: new Date()
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  return (
    <div className="fixed bottom-40 right-4 sm:right-8 z-45 font-sans">
      
      {/* Drawer Toggle Trigger Button */}
      <div className="relative">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="relative flex items-center justify-center p-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white rounded-full shadow-[0_8px_30px_rgb(245,158,11,0.35)] hover:shadow-[0_8px_40px_rgb(245,158,11,0.5)] border border-amber-400/25 cursor-pointer focus:outline-none z-10 group"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          id="ai-chatbot-floater"
        >
          {/* Pulsing beacon dots */}
          <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-red-500 rounded-full border border-white dark:border-[#0c0a09]" />
          <span className="absolute inset-0 bg-amber-500 rounded-full scale-100 group-hover:scale-110 opacity-25 animate-ping pointer-events-none" />

          {isOpen ? (
            <X className="w-6 h-6 transition-transform duration-300 transform rotate-90" />
          ) : (
            <Bot className="w-6 h-6 text-white" />
          )}
        </motion.button>
      </div>

      {/* Floating Chat Box Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 21, stiffness: 225 }}
            className="fixed sm:absolute bottom-24 sm:bottom-20 left-4 right-4 sm:left-auto sm:right-0 w-auto sm:w-[390px] h-[70vh] max-h-[520px] sm:h-[520px] rounded-3xl bg-white dark:bg-[#0c0d0d] border border-stone-200 dark:border-amber-500/25 shadow-2xl overflow-hidden flex flex-col z-0 transition-colors duration-200"
            id="ai-chatbot-dialog"
          >
            {/* Header branding */}
            <div className="bg-gradient-to-r from-amber-50/70 via-amber-100/30 to-white dark:from-stone-900 dark:to-stone-950 p-4 border-b border-stone-200 dark:border-white/[0.06] flex items-center justify-between">
              <div className="flex items-center space-x-3 text-left">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-400 flex items-center justify-center font-serif text-white shadow-md">
                    👑
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-yellow-400 rounded-full border-2 border-white dark:border-[#0c0a09] animate-pulse" />
                </div>
                <div>
                  <h4 className="text-stone-900 dark:text-amber-400 font-serif font-black text-xs sm:text-sm tracking-wide flex items-center gap-1">
                    Shahi AI Concierge
                    <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500 animate-pulse" />
                  </h4>
                  <p className="text-[10px] text-stone-500 dark:text-stone-400 font-sans tracking-wide uppercase font-bold">Khizra Heritage Companion</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-full text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-white hover:bg-stone-200/50 dark:hover:bg-white/[0.05] transition-colors"
                aria-label="Close chatbot"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable messages and suggestion tray */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-stone-50/50 dark:bg-stone-950/20 scrollbar-thin">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'} items-start space-x-2.5 max-w-[90%] ${m.sender === 'user' ? 'ml-auto' : 'mr-auto'}`}
                >
                  {m.sender === 'bot' && (
                    <div className="w-7 h-7 rounded-full bg-amber-600/10 dark:bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Bot className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    </div>
                  )}
                  <div className="space-y-2 text-left">
                    <div
                      className={`p-3.5 rounded-2xl text-xs leading-relaxed font-sans shadow-sm ${
                        m.sender === 'user'
                          ? 'bg-gradient-to-br from-amber-500 to-amber-600 text-white rounded-tr-none'
                          : 'bg-white dark:bg-[#131515] text-stone-800 dark:text-stone-250 border border-stone-200 dark:border-white/[0.05] rounded-tl-none'
                      }`}
                    >
                      {/* Markdown helper rendering for bold lists */}
                      {m.text.split('\n\n').map((paragraph, pIdx) => (
                        <p key={pIdx} className="mb-2 last:mb-0">
                          {paragraph.split('\n').map((line, lIdx) => {
                            // Render simple list bullets
                            const isBullet = line.trim().startsWith('- ') || line.trim().startsWith('* ');
                            const cleanLine = isBullet ? line.trim().substring(2) : line;

                            // Parse simple **bold** tags
                            const boldReg = /\*\*(.*?)\*\*/g;
                            const matchOutput = [];
                            let lastIdx = 0;
                            let matchObj;
                            while ((matchObj = boldReg.exec(cleanLine)) !== null) {
                              if (matchObj.index > lastIdx) {
                                matchOutput.push(cleanLine.substring(lastIdx, matchObj.index));
                              }
                              matchOutput.push(<strong key={matchObj.index} className="font-extrabold text-amber-600 dark:text-amber-400">{matchObj[1]}</strong>);
                              lastIdx = boldReg.lastIndex;
                            }
                            if (lastIdx < cleanLine.length) {
                              matchOutput.push(cleanLine.substring(lastIdx));
                            }

                            return (
                              <span key={lIdx} className={isBullet ? "block pl-3 relative before:content-['•'] before:absolute before:left-0 before:text-amber-500" : "block"}>
                                {matchOutput.length > 0 ? matchOutput : cleanLine}
                              </span>
                            );
                          })}
                        </p>
                      ))}
                    </div>

                    {/* Highly Interactive Custom Added Dish Card inside the Chat! */}
                    {m.addedItem && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        className="bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-500/20 p-3 rounded-2xl flex items-center justify-between"
                      >
                        <div className="flex items-center space-x-2.5">
                          <img 
                            src={m.addedItem.image} 
                            alt={m.addedItem.name} 
                            className="w-10 h-10 rounded-lg object-cover shrink-0 select-none border border-emerald-500/10"
                            referrerPolicy="no-referrer"
                          />
                          <div className="text-left">
                            <span className="text-[9px] font-extrabold text-emerald-600 dark:text-emerald-400 tracking-wider uppercase">Order Synced!</span>
                            <h5 className="text-[11px] font-serif font-bold text-stone-900 dark:text-white leading-tight truncate max-w-[130px]">{m.addedItem.name}</h5>
                            <p className="text-[10px] text-yellow-600 dark:text-yellow-405 font-mono font-bold leading-none mt-1">Rs. {m.addedItem.price}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            if (m.addedItem) {
                              onAddToOrder(m.addedItem);
                            }
                          }}
                          className="bg-emerald-600 hover:bg-emerald-500 text-white p-1.5 rounded-xl font-sans text-[10px] font-bold tracking-wider uppercase transition-colors flex items-center gap-1"
                        >
                          <ShoppingBag className="w-3 h-3" />
                          <span>+1 More</span>
                        </button>
                      </motion.div>
                    )}

                    <span className="text-[9px] text-stone-400 font-mono block pl-2">
                      {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}

              {/* Bot loading state animation */}
              {isLoading && (
                <div className="flex justify-start items-start space-x-2.5 max-w-[80%]">
                  <div className="w-7 h-7 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-4 h-4 text-amber-500" />
                  </div>
                  <div className="bg-white dark:bg-[#131515] p-3.5 rounded-2xl rounded-tl-none border border-stone-200 dark:border-white/[0.05] shadow-sm">
                    <div className="flex items-center space-x-1 pl-1">
                      <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* suggestion Quick Prompts Tray, only active if messages list has less than 4 entries */}
            {messages.length < 3 && !isLoading && (
              <div className="border-t border-stone-200 dark:border-white/[0.05] p-3 bg-white dark:bg-[#0c0d0d] space-y-2">
                <span className="text-[9px] text-stone-400 font-extrabold uppercase tracking-widest block text-left pl-1">Suggested Inquiries</span>
                <div className="grid grid-cols-2 gap-2">
                  {QUICK_SUGGESTIONS.map((q, idx) => {
                    const IconComp = q.icon;
                    return (
                      <button
                        key={idx}
                        onClick={() => handleSendMessage(q.payload)}
                        className="p-2 border border-stone-200 dark:border-white/[0.04] bg-stone-50 hover:bg-stone-100 dark:bg-[#121414] dark:hover:bg-amber-950/20 hover:border-amber-500/30 text-[10px] text-stone-605 dark:text-stone-300 rounded-xl transition-all duration-150 text-left flex items-start gap-1.5 shadow-3xs cursor-pointer hover:scale-[1.01]"
                      >
                        <IconComp className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                        <span className="leading-tight line-clamp-2">{q.text}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Footer input form */}
            <form onSubmit={handleFormSubmit} className="p-3 border-t border-stone-200 dark:border-white/[0.06] bg-white dark:bg-[#0f1011] flex items-center gap-2">
              <input
                type="text"
                placeholder={isLoading ? "Shahi AI is preparing response..." : "Ask premium menu, prices, or add to cart..."}
                className="flex-1 bg-stone-50 dark:bg-[#141616] border border-stone-200 dark:border-white/[0.08] text-stone-900 dark:text-white p-2.5 rounded-2xl text-xs placeholder-stone-400 dark:placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                disabled={isLoading}
              />
              <button
                type="submit"
                className="p-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white rounded-xl transition-all cursor-pointer shadow-md disabled:opacity-50"
                disabled={isLoading || !inputValue.trim()}
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CalendarCheck, Users, Clock, Sparkles, CheckCircle2, Ticket, ChevronRight, X, AlertCircle } from 'lucide-react';
import { ReservationDetails } from '../types';

interface ReservationSectionProps {
  onOpenModal: () => void;
}

export default function ReservationSection({ onOpenModal }: ReservationSectionProps) {
  const [formData, setFormData] = useState<ReservationDetails>({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '19:00',
    guests: 2,
    specialRequests: '',
  });

  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [reservationCode, setReservationCode] = useState('');
  const [tableNumber, setTableNumber] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const availableHours = [
    '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00', '23:00'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'guests' ? parseInt(value, 10) : value
    }));
    if (errorMsg) setErrorMsg(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    
    // Check validation
    if (!formData.name.trim()) {
      setErrorMsg('Please specify Your Full Name.');
      return;
    }
    if (!formData.phone.trim()) {
      setErrorMsg('Please specify Your WhatsApp / Phone Number.');
      return;
    }
    if (!formData.date) {
      setErrorMsg('Please select a Booking Date.');
      return;
    }

    // Generate simulated real reservation code & table
    const randomCode = 'KHIZ-' + Math.floor(1000 + Math.random() * 9000);
    const randomTable = Math.floor(1 + Math.random() * 45);

    setReservationCode(randomCode);
    setTableNumber(randomTable);
    setBookingConfirmed(true);
  };

  return (
    <section id="reservation" className="py-24 bg-[#FAF9F6] dark:bg-[#0f1411] text-stone-900 dark:text-white relative overflow-hidden border-t border-stone-200 dark:border-emerald-500/15 transition-colors duration-300">
      {/* Visual background lights */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/3 rounded-full blur-3xl animate-pulse pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-500/2 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Form left text content (5 cols) */}
          <div className="lg:col-span-5 text-left">
            <span className="text-emerald-600 dark:text-gold-500 font-serif font-semibold text-xs uppercase tracking-widest block mb-1">⭐ Fine Dining Table Bookings</span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-900 dark:text-white mb-6">
              Book Your Private Seating
            </h2>
            <p className="text-stone-600 dark:text-stone-300 font-sans font-light text-sm leading-relaxed mb-8">
              Skip the lines and organize an unforgettable dining event. Whether it's a cozy candlelight date on our rooftop, or a royal family dinner, we secure the finest ambiance for you.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="bg-emerald-500/10 p-2.5 rounded-lg text-emerald-600 dark:text-gold-500 mt-1">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-stone-900 dark:text-white text-sm">Flexible Reschedules</h4>
                  <p className="text-stone-500 dark:text-stone-450 text-xs font-light">Free rescheduling up to 1.5 hours before booking timeslot.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-emerald-500/10 p-2.5 rounded-lg text-emerald-600 dark:text-gold-500 mt-1">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-stone-900 dark:text-white text-sm">Complimentary Welcome Drink</h4>
                  <p className="text-stone-500 dark:text-stone-455 text-xs font-light">Every online reserved table receives free Mint Margaritas or Almond Lassi shooters.</p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <div className="bg-amber-50/50 dark:bg-gradient-to-r dark:from-yellow-400/10 dark:via-amber-500/5 dark:to-transparent border border-amber-200 dark:border-yellow-500/20 rounded-xl p-5 relative overflow-hidden shadow-2xs">
                <div className="absolute top-0 right-0 p-1 px-2.5 bg-yellow-450 text-stone-950 font-sans text-[8px] uppercase tracking-widest rounded-bl-lg font-black">
                  PRO PLANNER
                </div>
                <h4 className="font-serif font-bold text-stone-900 dark:text-white text-sm flex items-center gap-1.5 mb-1">
                  <CalendarCheck className="w-4.5 h-4.5 text-emerald-600 dark:text-gold-500" />
                  Try Interactive Seating Desk
                </h4>
                <p className="text-stone-655 dark:text-stone-300 text-xs font-light tracking-wide leading-relaxed mb-4">
                  Design your dining setup! Select custom atmospheric zones (Shahi Rooftop, Royal Chamber), choose seating layouts, and specify classic live sitar serenade upgrades.
                </p>
                <button
                  type="button"
                  onClick={onOpenModal}
                  className="bg-emerald-600 hover:bg-emerald-500 dark:bg-gold-500 dark:hover:bg-gold-400 text-white dark:text-stone-950 font-serif font-black text-xs px-4.5 py-2.5 rounded shadow-md hover:scale-[1.02] transform transition-all cursor-pointer inline-flex items-center gap-1"
                >
                  Launch Premium Table Planner
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Form right card body (7 cols) */}
          <div className="lg:col-span-7 bg-white dark:bg-[#16221c]/90 text-stone-700 dark:text-stone-200 rounded-2xl p-8 sm:p-10 shadow-xl border border-stone-200 dark:border-emerald-500/20 transition-all duration-300">
            
            <AnimatePresence mode="wait">
              {!bookingConfirmed ? (
                <motion.form
                  key="booking-form"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  onSubmit={handleSubmit}
                  className="space-y-5 text-left"
                >
                  <h3 className="text-2xl font-serif font-bold text-stone-900 dark:text-white border-b border-stone-150 dark:border-emerald-500/15 pb-4">
                    Reservation Details
                  </h3>

                  {errorMsg && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-500/30 rounded-xl p-3.5 text-xs text-red-700 dark:text-red-400 flex items-center gap-2.5 shadow-sm"
                    >
                      <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
                      <span className="font-medium font-sans">{errorMsg}</span>
                    </motion.div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Full Name */}
                    <div>
                      <label className="text-3xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 block mb-1.5 font-sans">Full Name *</label>
                      <input
                        required
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Zainulabideen Sheikh"
                        className="w-full px-4 py-3 bg-stone-50 dark:bg-[#121c16]/95 border border-stone-250 dark:border-emerald-500/15 rounded text-stone-900 dark:text-white text-xs font-sans placeholder-stone-400 dark:placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-emerald-600 dark:focus:ring-gold-500 transition-all shadow-inner"
                      />
                    </div>

                    {/* Email address */}
                    <div>
                      <label className="text-3xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 block mb-1.5 font-sans">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. name@domain.com"
                        className="w-full px-4 py-3 bg-stone-50 dark:bg-[#121c16]/95 border border-stone-250 dark:border-emerald-500/15 rounded text-stone-900 dark:text-white text-xs font-sans placeholder-stone-400 dark:placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-emerald-600 dark:focus:ring-gold-500 transition-all shadow-inner"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Phone Number */}
                    <div>
                      <label className="text-3xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 block mb-1.5 font-sans">WhatsApp / Phone *</label>
                      <input
                        required
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="e.g. 03214567890"
                        className="w-full px-4 py-3 bg-stone-50 dark:bg-[#121c16]/95 border border-stone-250 dark:border-emerald-500/15 rounded text-stone-900 dark:text-white text-xs font-sans placeholder-stone-400 dark:placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-emerald-600 dark:focus:ring-gold-500 transition-all shadow-inner"
                      />
                    </div>

                    {/* Total guests count dropdown */}
                    <div>
                      <label className="text-3xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 block mb-1.5 font-sans flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-emerald-600 dark:text-gold-500" />
                        Total Guest Count
                      </label>
                      <select
                        name="guests"
                        value={formData.guests}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-stone-50 dark:bg-[#121c16]/95 border border-stone-250 dark:border-emerald-500/15 rounded text-stone-900 dark:text-white text-xs font-sans focus:outline-none focus:ring-2 focus:ring-emerald-600 dark:focus:ring-gold-500 transition-all cursor-pointer"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20].map(cnt => (
                          <option key={cnt} value={cnt} className="bg-white dark:bg-[#121c16] text-stone-900 dark:text-white">{cnt} {cnt === 1 ? 'Guest Seating' : 'Guests Seating'}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Date select */}
                    <div>
                      <label className="text-3xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 block mb-1.5 font-sans flex items-center gap-1">
                        <CalendarCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-gold-500" />
                        Booking Date *
                      </label>
                      <input
                        required
                        type="date"
                        name="date"
                        min={new Date().toISOString().split('T')[0]} // prevent indexing previous dates
                        value={formData.date}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-stone-50 dark:bg-[#121c16]/95 border border-stone-250 dark:border-emerald-500/15 rounded text-stone-900 dark:text-white text-xs font-sans focus:outline-none focus:ring-2 focus:ring-emerald-600 dark:focus:ring-gold-500 transition-all cursor-pointer"
                      />
                    </div>

                    {/* Preferred timeslot */}
                    <div>
                      <label className="text-3xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 block mb-1.5 font-sans flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-emerald-605 dark:text-gold-500" />
                        Preferred Timeslot
                      </label>
                      <select
                        name="time"
                        value={formData.time}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-stone-50 dark:bg-[#121c16]/95 border border-stone-250 dark:border-emerald-500/15 rounded text-stone-900 dark:text-white text-xs font-sans focus:outline-none focus:ring-2 focus:ring-emerald-600 dark:focus:ring-gold-500 transition-all cursor-pointer"
                      >
                        {availableHours.map(slot => (
                          <option key={slot} value={slot} className="bg-white dark:bg-[#121c16] text-stone-900 dark:text-white">{slot} {parseInt(slot.split(':')[0], 10) >= 12 ? 'PM' : 'AM'}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Special Requests */}
                  <div>
                    <label className="text-3xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 block mb-1.5 font-sans">Special Requests / Occasions (Optional)</label>
                    <textarea
                      name="specialRequests"
                      rows={2}
                      value={formData.specialRequests}
                      onChange={handleInputChange}
                      placeholder="e.g. Birthday setup, high-chair for toddler, spicy food levels requested, rooftop view prefer..."
                      className="w-full px-4 py-3 bg-stone-50 dark:bg-[#121c16]/95 border border-stone-250 dark:border-emerald-500/15 rounded text-stone-900 dark:text-white text-xs font-sans placeholder-stone-400 dark:placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-emerald-600 dark:focus:ring-gold-500 transition-all shadow-inner resize-none"
                    />
                  </div>

                  {/* Submit buttons */}
                  <button
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-emerald-550 dark:bg-gold-500 dark:hover:bg-gold-400 text-white dark:text-stone-950 font-serif font-bold text-center py-4 rounded shadow-lg transform transition-all hover:scale-[1.01] cursor-pointer mt-2"
                  >
                    Confirm Table Reservation
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="booking-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="space-y-6 text-center py-8"
                >
                  <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-200 dark:border-emerald-500/30 transition-all">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>

                  <div className="max-w-md mx-auto">
                    <h3 className="text-3xl font-serif font-bold text-stone-900 dark:text-white mb-2">Reservation Secured</h3>
                    <p className="text-stone-600 dark:text-stone-300 font-sans text-xs">
                      Congratulations! Your table has been booked. A confirmation WhatsApp notification has been broadcast to your phone.
                    </p>
                  </div>

                  {/* Formal Receipt Block */}
                  <div className="bg-stone-50 dark:bg-[#121c16] border border-stone-200 dark:border-emerald-500/20 rounded-xl p-6 text-left relative overflow-hidden max-w-md mx-auto shadow-md">
                    {/* Decorative barcode mock */}
                    <div className="absolute top-0 right-0 left-0 h-1.5 bg-gradient-to-r from-emerald-500 via-emerald-600 to-emerald-700" />
                    
                    <h4 className="font-serif font-bold text-emerald-600 dark:text-emerald-400 border-b border-stone-200 dark:border-emerald-500/15 pb-2 mb-4 text-sm flex items-center gap-1.5">
                      <Ticket className="w-4.5 h-4.5 text-emerald-500" />
                      Table Ticket Receipt
                    </h4>

                    <div className="grid grid-cols-2 gap-y-3.5 gap-x-6 text-xs text-stone-700 dark:text-stone-300 font-sans">
                      <div>
                        <span className="text-3xs text-stone-500 block uppercase font-bold">Booking Owner</span>
                        <strong className="text-stone-900 dark:text-white truncate block">{formData.name}</strong>
                      </div>
                      <div>
                        <span className="text-3xs text-stone-500 block uppercase font-bold">Reservation ID</span>
                        <strong className="text-yellow-605 dark:text-gold-450 uppercase block select-all font-mono">{reservationCode}</strong>
                      </div>
                      <div>
                        <span className="text-3xs text-stone-500 block uppercase font-bold">Guest Count</span>
                        <strong className="text-stone-900 dark:text-white block">{formData.guests} Seating</strong>
                      </div>
                      <div>
                        <span className="text-3xs text-stone-500 block uppercase font-bold">Dine-In Table No</span>
                        <strong className="text-emerald-600 dark:text-emerald-400 block font-bold">Table #{tableNumber} (VIP Deck)</strong>
                      </div>
                      <div>
                        <span className="text-3xs text-stone-500 block uppercase font-bold">Reserved Date</span>
                        <strong className="text-stone-900 dark:text-white block">{formData.date}</strong>
                      </div>
                      <div>
                        <span className="text-3xs text-stone-500 block uppercase font-bold">Reporting Time</span>
                        <strong className="text-stone-900 dark:text-white block">{formData.time} {parseInt(formData.time.split(':')[0], 10) >= 12 ? 'PM' : 'AM'}</strong>
                      </div>
                    </div>

                    {formData.specialRequests && (
                      <div className="mt-4 pt-3 border-t border-stone-200 dark:border-emerald-500/15">
                        <span className="text-3xs text-stone-500 block uppercase font-bold">Requested Addons</span>
                        <p className="text-stone-600 dark:text-stone-400 text-3xs italic mt-0.5">"{formData.specialRequests}"</p>
                      </div>
                    )}
                  </div>

                  <div className="flex justify-center gap-4">
                    <button
                      onClick={() => {
                        setBookingConfirmed(false);
                        setFormData({
                          name: '',
                          email: '',
                          phone: '',
                          date: '',
                          time: '19:00',
                          guests: 2,
                          specialRequests: '',
                        });
                      }}
                      className="bg-stone-100 hover:bg-stone-200 text-stone-900 border border-stone-300 dark:bg-stone-900 dark:hover:bg-stone-850 dark:text-white dark:border-white/[0.06] font-sans text-xs px-5 py-3 rounded cursor-pointer transition-colors duration-300 shadow-sm"
                    >
                      New Reservation
                    </button>
                    
                    <a
                      href="#menu"
                      className="bg-emerald-600 hover:bg-emerald-555 dark:bg-gold-500 dark:hover:bg-gold-400 text-white dark:text-stone-950 font-serif font-bold text-xs px-5 py-3 rounded flex items-center gap-1.5 shadow-md transform hover:scale-[1.01] cursor-pointer transition-all duration-300"
                    >
                      Pre-order Food
                      <ChevronRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </div>
    </section>
  );
}

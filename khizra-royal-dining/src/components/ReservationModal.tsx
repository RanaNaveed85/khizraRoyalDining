import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Calendar, Clock, Users, CheckCircle2, Award, 
  MapPin, Gift, Music, Sparkles, BookOpen, Share2, 
  ChevronRight, ChevronLeft, Building, Coffee, MessageSquare, Ticket
} from 'lucide-react';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  showFeedback: (message: string, type?: 'success' | 'info') => void;
}

interface DiningZone {
  id: string;
  name: string;
  description: string;
  ambiance: string;
  pricePremium: number;
  image: string;
}

const DINING_ZONES: DiningZone[] = [
  {
    id: 'rooftop',
    name: 'Shahi Rooftop Garden',
    description: 'Breathtaking 360° views of historic Lahore landmarks under the stars.',
    ambiance: 'Open-air breeze, sitar music, premium clay heaters, candlelit desks.',
    pricePremium: 0,
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'royal_room',
    name: 'Mughal VIP Royal Chamber',
    description: 'Climate-controlled luxury hall with intricate Persian carpet designs and gold brass details.',
    ambiance: 'Velvet royal sofas, live ghazal performance acoustics, private butler.',
    pricePremium: 2000,
    image: 'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'courtyard',
    name: 'Jasmine Fountain Courtyard',
    description: 'Serene brick paved open-air garden surrounded by climbing fresh jasmine herbs.',
    ambiance: 'Sound of spring fountain, beautiful brick oil lamps, soft traditional sitars.',
    pricePremium: 1000,
    image: '/src/assets/images/courtyard_dining_1779478931600.png',
  }
];

interface ZoneTable {
  id: string;
  label: string;
  position: string;
  capacity: number;
  status: 'available' | 'occupied';
  x: number; // visual percentage offset
  y: number; // visual percentage offset
}

const ZONE_TABLES: Record<string, ZoneTable[]> = {
  rooftop: [
    { id: 'R-1', label: 'R-1', position: 'Skyline Edge (Direct Lahore Fort View)', capacity: 2, status: 'available', x: 18, y: 35 },
    { id: 'R-2', label: 'R-2', position: 'Skyline Edge (Direct Lahore Fort View)', capacity: 4, status: 'occupied', x: 48, y: 35 },
    { id: 'R-3', label: 'R-3', position: 'Skyline Edge (Romantic Corner View)', capacity: 2, status: 'available', x: 78, y: 35 },
    { id: 'R-4', label: 'R-4', position: 'Sitar Alcove (Direct Live Music Hearing)', capacity: 4, status: 'available', x: 25, y: 75 },
    { id: 'R-5', label: 'R-5', position: 'Sitar Alcove (Live Music Center Tables)', capacity: 6, status: 'available', x: 50, y: 75 },
    { id: 'R-6', label: 'R-6', position: 'Pergola Luxury Lounge (Intimate Canopy)', capacity: 8, status: 'available', x: 75, y: 75 },
  ],
  royal_room: [
    { id: 'V-1', label: 'V-1', position: 'Sovereign Sofa (Central Chandelier, VIP Service)', capacity: 6, status: 'available', x: 50, y: 55 },
    { id: 'V-2', label: 'V-2', position: 'Mughal Archway Altar (Romance Candle Booth)', capacity: 2, status: 'available', x: 18, y: 28 },
    { id: 'V-3', label: 'V-3', position: 'Mughal Archway Altar (Large Feast Deck)', capacity: 12, status: 'occupied', x: 80, y: 28 },
    { id: 'V-4', label: 'V-4', position: 'Heritage Alcove (Persian Silk Rug Surround)', capacity: 4, status: 'available', x: 20, y: 80 },
    { id: 'V-5', label: 'V-5', position: 'Shahi Crest Alcove (Exclusive Butler Station)', capacity: 4, status: 'available', x: 80, y: 80 },
  ],
  courtyard: [
    { id: 'C-1', label: 'C-1', position: 'Fountain Ring Deck (Direct Jasmine Fountain mist)', capacity: 4, status: 'available', x: 50, y: 50 },
    { id: 'C-2', label: 'C-2', position: 'Inner Courtyard Brick Pathway', capacity: 2, status: 'occupied', x: 22, y: 28 },
    { id: 'C-3', label: 'C-3', position: 'Rose Trellis Canopy (Aromatic Jasmine & Petals)', capacity: 6, status: 'available', x: 78, y: 28 },
    { id: 'C-4', label: 'C-4', position: 'Climbing Jasmine Arbor Corner Booth', capacity: 4, status: 'available', x: 22, y: 78 },
    { id: 'C-5', label: 'C-5', position: 'Lantern Deck (Oil-Lamp Ancient Warm Mood)', capacity: 8, status: 'available', x: 78, y: 78 },
  ]
};

const GUEST_OPTIONS = [
  { id: '1', label: '1 Guest', sub: 'Solo Dine-in', count: 1 },
  { id: '2', label: '2 Guests', sub: 'Cozy Couple Desk', count: 2 },
  { id: '4', label: '3-4 Guests', sub: 'Standard Family Table', count: 4 },
  { id: '6', label: '5-6 Guests', sub: 'Royal Round Table', count: 6 },
  { id: '8', label: '7-8 Guests', sub: 'Executive Board Desk', count: 8 },
  { id: '12', label: '9-12 Guests', sub: 'Sovereign Banquet Deck', count: 12 },
  { id: '13', label: '13+ Guests', sub: 'Grand Festivity Hall', count: 15 },
];

const ADDON_OPTIONS = [
  {
    id: 'sitar_solodist',
    name: 'Mughal Sitar Soloist Serenade',
    description: 'A professional classical sitar musician playing for 30 minutes directly next to your private table.',
    price: 3500,
    icon: Music,
  },
  {
    id: 'royal_setup',
    name: 'Rose-Petals & Floral Canopy Setup',
    description: 'Exclusive table decorations with fresh red jasmine petals, custom candles, and premium royal archway backdrop.',
    price: 1800,
    icon: Sparkles,
  },
  {
    id: 'welcome_appetizer',
    name: 'Shahi Almond & Saffron Welcome Platter',
    description: 'A pre-plated selection of premium appetizers (crispy tandoori delights, dates, and almond-stuffed pakoras) on table arrival.',
    price: 2500,
    icon: Gift,
  },
];

const TIMEOUT_HOURS = {
  lunch: ['12:00 PM', '01:30 PM', '03:00 PM'],
  sunset: ['05:00 PM', '06:30 PM'],
  dinner: ['08:00 PM', '09:30 PM', '11:00 PM'],
};

export default function ReservationModal({ isOpen, onClose, showFeedback }: ReservationModalProps) {
  const [step, setStep] = useState(1);
  const [selectedZone, setSelectedZone] = useState<string>(DINING_ZONES[0].id);
  const [guestCount, setGuestCount] = useState<number>(2);
  const [selectedDateIndex, setSelectedDateIndex] = useState<number>(0);
  const [customDate, setCustomDate] = useState<string>('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('08:00 PM');
  
  // Passenger Info
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [occasion, setOccasion] = useState('none');
  const [specialNote, setSpecialNote] = useState('');
  
  // Addon package state
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  
  // Results
  const [bookingRef, setBookingRef] = useState('');
  const [tableNumber, setTableNumber] = useState('');
  
  // Interactive visual table layout state and automatic suitability selector
  const [selectedTableId, setSelectedTableId] = useState<string>('R-1');

  useEffect(() => {
    const list = ZONE_TABLES[selectedZone] || [];
    const bestFit = list.find(t => t.status === 'available' && t.capacity >= guestCount) || 
                    list.find(t => t.status === 'available') || 
                    list[0];
    if (bestFit) {
      setSelectedTableId(bestFit.id);
    }
  }, [selectedZone, guestCount]);

  // Generate date list (next 7 days)
  const generateDates = () => {
    const dates = [];
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      
      let dayLabel = days[d.getDay()];
      if (i === 0) dayLabel = 'Today';
      else if (i === 1) dayLabel = 'Tomorrow';
      
      dates.push({
        label: dayLabel,
        dateString: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`,
        displayDate: `${months[d.getMonth()]} ${d.getDate()}`,
        rawDate: d,
      });
    }
    return dates;
  };
  
  const dateList = generateDates();

  const handleToggleAddon = (id: string) => {
    setSelectedAddons(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const getActiveDate = () => {
    if (customDate) {
      const parts = customDate.split('-');
      if (parts.length === 3) {
        const d = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
      }
      return customDate;
    }
    return dateList[selectedDateIndex].displayDate;
  };

  const calculateTotalPremium = () => {
    let price = 0;
    const zoneObj = DINING_ZONES.find(z => z.id === selectedZone);
    if (zoneObj) price += zoneObj.pricePremium;
    
    selectedAddons.forEach(addonId => {
      const addonObj = ADDON_OPTIONS.find(a => a.id === addonId);
      if (addonObj) price += addonObj.price;
    });
    
    return price;
  };

  const handleNextStep = () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      // Validate customer details
      if (!name.trim()) {
        showFeedback('Please enter your full name', 'info');
        return;
      }
      if (!phone.trim()) {
        showFeedback('Please enter your WhatsApp or phone number', 'info');
        return;
      }
      
      // Simulate confirmation
      const ref = `KXR-${selectedZone.substring(0, 3).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;
      const tableNum = selectedTableId || `${selectedZone === 'rooftop' ? 'R' : selectedZone === 'royal_room' ? 'V' : 'C'}-${Math.floor(1 + Math.random() * 24)}`;
      
      setBookingRef(ref);
      setTableNumber(tableNum);
      setStep(3);
      showFeedback('Table reservation secured! Welcome drink prepared. Enjoy your Royal Feast!', 'success');
    }
  };

  const getShareText = () => {
    const total = calculateTotalPremium();
    const premiumDetails = total > 0 ? ` (+ Rs. ${total.toLocaleString()})` : '';
    return `Salam! I just reserved a luxury table at *KHIZRA Royal Dining Lahore*! %0A%0A` +
           `🎟 *Booking Ref:* ${bookingRef}%0A` +
           `📍 *Dining Area:* ${DINING_ZONES.find(z => z.id === selectedZone)?.name}%0A` +
           `🛋 *Assigned:* Table #${tableNumber}%0A` +
           `👥 *Guests:* ${guestCount} Person(s)%0A` +
           `📅 *Date:* ${getActiveDate()}%0A` +
           `⏰ *Rep. Time:* ${selectedTimeSlot}%0A` +
           `👑 *Welcome Drink:* Included (Complimentary Mint Margaritas/Almond Lassi)%0A%0A` +
           `Can't wait to taste Lahore's freshest heritage food on Mall Road!`;
  };

  const handleResetModal = () => {
    setStep(1);
    setSelectedZone(DINING_ZONES[0].id);
    setGuestCount(2);
    setSelectedDateIndex(0);
    setCustomDate('');
    setSelectedTimeSlot('08:00 PM');
    setName('');
    setPhone('');
    setEmail('');
    setOccasion('none');
    setSpecialNote('');
    setSelectedAddons([]);
    setSelectedTableId('R-1');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 overflow-y-auto overflow-x-hidden">
      
      {/* Dimmed backdrop background with intensive blur */}
      <div 
        className="fixed inset-0 bg-stone-950/85 backdrop-blur-md transition-opacity duration-300"
        onClick={handleResetModal}
      />

      {/* Main Premium Modal Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="relative bg-stone-900 border border-white/[0.08] text-white w-full max-w-4xl rounded-none sm:rounded-2xl shadow-3xl overflow-hidden z-20 flex flex-col md:flex-row h-full max-h-screen md:h-auto md:max-h-[90vh]"
      >
        
        {/* Decorative Golden seal lines on Top */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-yellow-300 via-gold-500 to-emerald-500 z-30" />

        {/* Left Side Info Panel: Aesthetic Mughal Fine-dining highlights */}
        <div className="w-full md:w-[35%] bg-stone-950 p-6 md:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/5 relative overflow-hidden">
          {/* Background overlay textures */}
          <div className="absolute -bottom-10 -left-10 w-44 h-44 bg-yellow-500/[0.03] rounded-full blur-2xl" />
          <div className="absolute top-10 right-10 w-44 h-44 bg-emerald-500/[0.03] rounded-full blur-2xl" />

          {/* Core content */}
          <div className="space-y-6 relative z-10 text-left">
            <div>
              <span className="text-[10px] font-sans font-bold tracking-[0.25em] text-yellow-450 uppercase block mb-1">
                Khizra Royal Dining
              </span>
              <h3 className="text-xl md:text-2xl font-serif font-extrabold text-white leading-tight">
                Luxury Table Reservation
              </h3>
            </div>

            {/* Steps Visual Progress */}
            <div className="hidden md:block py-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-3xs font-bold transition-all ${
                  step === 1 ? 'bg-gold-500 text-stone-950 ring-4 ring-gold-500/20' : step > 1 ? 'bg-emerald-600 text-white' : 'bg-stone-800 text-stone-400'
                }`}>
                  {step > 1 ? '✓' : '1'}
                </div>
                <div className="text-left">
                  <span className={`text-2xs font-bold block uppercase tracking-wider ${step === 1 ? 'text-white' : 'text-stone-400'}`}>Table Setup</span>
                  <span className="text-3xs text-stone-500 block">Location, date & guests</span>
                </div>
              </div>

              <div className="w-[1px] h-6 bg-stone-850 ml-3" />

              <div className="flex items-center gap-3">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-3xs font-bold transition-all ${
                  step === 2 ? 'bg-gold-500 text-stone-950 ring-4 ring-gold-500/20' : step > 2 ? 'bg-emerald-600 text-white' : 'bg-stone-800 text-stone-400'
                }`}>
                  {step > 2 ? '✓' : '2'}
                </div>
                <div className="text-left">
                  <span className={`text-2xs font-bold block uppercase tracking-wider ${step === 2 ? 'text-white' : 'text-stone-400'}`}>Guest Details</span>
                  <span className="text-3xs text-stone-500 block">Personal info & Royal addons</span>
                </div>
              </div>

              <div className="w-[1px] h-6 bg-stone-850 ml-3" />

              <div className="flex items-center gap-3">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-3xs font-bold transition-all ${
                  step === 3 ? 'bg-emerald-600 text-white' : 'bg-stone-800 text-stone-400'
                }`}>
                  3
                </div>
                <div className="text-left">
                  <span className={`text-2xs font-bold block uppercase tracking-wider ${step === 3 ? 'text-yellow-405 font-black' : 'text-stone-400'}`}>Confirmation</span>
                  <span className="text-3xs text-stone-500 block">Digital board ticket receipt</span>
                </div>
              </div>
            </div>

            {/* Quick highlights */}
            <div className="space-y-3 pt-6 border-t border-white/[0.04]">
              <div className="flex items-center gap-2 text-stone-300">
                <Coffee className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-3xs tracking-wide">Complimentary welcome Margaritas/Lassi</span>
              </div>
              <div className="flex items-center gap-2 text-stone-300">
                <Clock className="w-4 h-4 text-yellow-450 shrink-0" />
                <span className="text-3xs tracking-wide">Grace period of 15 minutes allocation</span>
              </div>
              <div className="flex items-center gap-2 text-stone-300">
                <Award className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-3xs tracking-wide">Exquisite Mughlai & Punjabi royal flavor cooked live</span>
              </div>
            </div>
          </div>

          {/* Footer of left side */}
          <div className="mt-8 text-left border-t border-white/[0.05] pt-4 hidden md:block">
            <span className="text-4xs text-stone-550 block font-bold uppercase tracking-widest">Lahore Flags</span>
            <p className="text-stone-400 text-4xs font-light">
              Main Mall Road Flagship, G.O.R.-1 rooftop garden setup. Support: +92 321 4567890.
            </p>
          </div>
        </div>

        {/* Right Side Frame: Interactive input workflows */}
        <div className="w-full md:w-[65%] flex flex-col justify-between overflow-y-auto h-full md:h-auto md:max-h-[90vh]">
          
          {/* Header Close button and title */}
          <div className="p-4 md:p-6 border-b border-white/[0.05] flex items-center justify-between bg-stone-900 sticky top-0 z-20">
            <div className="text-left">
              <span className="text-gold-500 font-bold uppercase text-[9px] tracking-widest block">
                Step {step} of 3
              </span>
              <h2 className="text-sm md:text-base font-serif font-black text-white">
                {step === 1 ? 'Design Your Dining Experience' : step === 2 ? 'Guest Profile & Royal Upgrade Platters' : 'Your Seated Royal Entry Reserved'}
              </h2>
            </div>
            <button 
              onClick={handleResetModal}
              className="p-1.5 rounded-full hover:bg-white/10 text-stone-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Close Reservation Overlay"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main Core Form Frame */}
          <div className="p-5 md:p-8 flex-1">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="form-step-1"
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: -15, x: -15 }}
                  className="space-y-6 text-left"
                >
                  
                  {/* Phase 1: Interactive Dining Location Selection */}
                  <div className="space-y-3">
                    <label className="text-[10px] font-extrabold uppercase tracking-widest text-stone-400 block font-sans">
                      Dining Area Selection
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {DINING_ZONES.map(zone => {
                        const isSelected = selectedZone === zone.id;
                        return (
                          <button
                            key={zone.id}
                            type="button"
                            onClick={() => setSelectedZone(zone.id)}
                            className={`group relative rounded-xl overflow-hidden border p-3.5 transition-all outline-none cursor-pointer flex flex-col justify-between h-34 text-left ${
                              isSelected 
                                ? 'border-yellow-450 bg-[#1e1a17]/90 shadow-lg scale-[1.01]' 
                                : 'border-white/[0.05] bg-stone-950/50 hover:border-white/[0.12] hover:bg-stone-950/90'
                            }`}
                          >
                            <div className="absolute inset-0 opacity-15 overflow-hidden">
                              <img src={zone.image} alt="area background" className="w-full h-full object-cover grayscale brightness-50" referrerPolicy="no-referrer" />
                            </div>
                            <div className="relative z-10 flex flex-col justify-between h-full">
                              <div className="flex items-center justify-between">
                                <span className={`text-2xs font-extrabold font-serif uppercase tracking-wider ${isSelected ? 'text-yellow-405' : 'text-stone-350'}`}>
                                  {zone.name}
                                </span>
                                {zone.pricePremium > 0 && (
                                  <span className="text-4xs font-mono font-bold bg-yellow-500/20 text-yellow-300 py-0.5 px-1.5 rounded-full">
                                    + PKR {zone.pricePremium}
                                  </span>
                                )}
                              </div>
                              <p className="text-[10px] text-stone-400 leading-tight mt-1 line-clamp-2">
                                {zone.description}
                              </p>
                              <p className="text-[9px] text-yellow-100/60 mt-1 line-clamp-1 italic font-light">
                                ✨ {zone.ambiance}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Phase 2: Guest Count selector with graphical pill boxes */}
                  <div className="space-y-3">
                    <label className="text-[10px] font-extrabold uppercase tracking-widest text-stone-400 block font-sans flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-gold-500" />
                      Guest Seating Layout
                    </label>
                    <div className="grid grid-cols-2 xs:grid-cols-4 sm:grid-cols-7 gap-2">
                      {GUEST_OPTIONS.map(opt => {
                        const isSelected = guestCount === opt.count;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setGuestCount(opt.count)}
                            className={`p-2 rounded-lg border text-center transition-all cursor-pointer flex flex-col items-center justify-center outline-none ${
                              isSelected 
                                ? 'border-yellow-405 bg-yellow-500/10 text-white min-h-[58px]' 
                                : 'border-white/[0.05] bg-stone-950/30 hover:border-white/[0.10] text-stone-450 hover:text-stone-200 min-h-[58px]'
                            }`}
                          >
                            <span className="text-xs font-serif font-black">{opt.label}</span>
                            <span className="text-[7.5px] text-stone-500 leading-none mt-1 group-hover:text-stone-300 block w-full truncate">
                              {opt.sub}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Phase 2.5: Interactive Spatial Seating Floor Map representation */}
                  <div className="space-y-3 pt-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <label className="text-[10px] font-extrabold uppercase tracking-widest text-[#d4af37] block font-sans flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-[#d4af37]" />
                        Tactile Seating Floor Map (Select Seating Position)
                      </label>
                      <div className="flex items-center gap-3.5 text-[9px] text-stone-400 font-sans">
                        <div className="flex items-center gap-1">
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block ring-2 ring-emerald-600/20" /> Currently Selected
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="w-2.5 h-2.5 rounded-full bg-stone-900 border border-[#d4af37] inline-block" /> Available
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="w-2.5 h-2.5 rounded-full bg-stone-850 opacity-40 inline-block" /> Occupied
                        </div>
                      </div>
                    </div>

                    {/* Floor Area Canvas styled with blueprint architecture grids */}
                    <div className="relative w-full h-64 bg-stone-950 rounded-2xl border border-white/[0.06] flex flex-col justify-between overflow-hidden p-4 select-none shadow-inner">
                      
                      {/* Blueprint grid backing */}
                      <div className="absolute inset-0 bg-[radial-gradient(#ffffff04_1.2px,transparent_1.2px)] [background-size:16px_16px] pointer-events-none opacity-60" />

                      {/* Landmarks based on selected dining area */}
                      {selectedZone === 'rooftop' && (
                        <div className="absolute inset-0 pointer-events-none flex flex-col justify-between h-full p-4">
                          <div className="w-full py-1.5 px-3 bg-gradient-to-r from-emerald-950/40 via-emerald-900/10 to-transparent border-l border-emerald-500/30 rounded-r flex items-center justify-between">
                            <span className="text-[9.5px] font-serif font-bold text-emerald-400 tracking-wider">
                              🌅 Mall Road View Balustrade & Lahore Fort Skyline Edge
                            </span>
                          </div>
                          <div className="w-fit py-1 px-2.5 bg-stone-900/60 border border-white/[0.04] rounded-lg">
                            <span className="text-[8.5px] text-stone-500 font-sans flex items-center gap-1">
                              🎵 Private Classical Sitar Stage
                            </span>
                          </div>
                        </div>
                      )}

                      {selectedZone === 'royal_room' && (
                        <div className="absolute inset-0 pointer-events-none flex flex-col justify-between h-full p-4">
                          <div className="w-full py-1.5 px-3 bg-gradient-to-r from-yellow-950/40 via-yellow-905/10 to-transparent border-l border-yellow-500/30 rounded-r flex items-center justify-between">
                            <span className="text-[10px] font-serif font-bold text-yellow-405 tracking-wider">
                              👑 Central Imperial Arch Pavilion Hall
                            </span>
                          </div>
                          {/* Symmetrical chandelier ring */}
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                            <div className="w-18 h-18 rounded-full border border-dashed border-yellow-500/10 animate-[spin_60s_linear_infinite]" />
                            <span className="text-[7px] text-yellow-500/30 font-serif absolute bottom-[-18px] whitespace-nowrap">⚜️ Royal Chandelier Center</span>
                          </div>
                        </div>
                      )}

                      {selectedZone === 'courtyard' && (
                        <div className="absolute inset-0 pointer-events-none flex flex-col justify-between h-full p-4">
                          <div className="w-full py-1.5 px-3 bg-gradient-to-r from-sky-950/40 via-sky-905/10 to-transparent border-l border-sky-400/30 rounded-r flex items-center justify-between">
                            <span className="text-[9.5px] font-serif font-bold text-sky-400 tracking-wider">
                              🌿 Paved Garden Paths & Oil Lamps
                            </span>
                          </div>
                          {/* Rippling fountain circle */}
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                            <div className="w-16 h-16 rounded-full border-2 border-dashed border-sky-500/20 flex items-center justify-center animate-[spin_40s_linear_infinite]" />
                            <div className="w-5 h-5 rounded-full bg-sky-500/5 border border-sky-400/20 animate-ping absolute" />
                            <span className="text-[7.5px] text-sky-400/40 font-serif absolute bottom-[-18px] whitespace-nowrap">⛲ Jasmine Water Basin</span>
                          </div>
                        </div>
                      )}

                      {/* Interactive Visual Table Pins */}
                      <div className="absolute inset-0 mt-10 mb-6 pointer-events-auto">
                        {ZONE_TABLES[selectedZone]?.map((table) => {
                          const isCurrentlySelected = selectedTableId === table.id;
                          const isOccupied = table.status === 'occupied';
                          const fitsGuests = table.capacity >= guestCount;

                          let tableStyles = "";
                          if (isCurrentlySelected) {
                            tableStyles = "bg-emerald-600 border-emerald-400 text-white font-extrabold scale-110 shadow-lg shadow-emerald-700/30 ring-4 ring-emerald-500/30";
                          } else if (isOccupied) {
                            tableStyles = "bg-stone-900 border-stone-850 text-stone-600 scale-95 opacity-30 cursor-not-allowed";
                          } else {
                            // Fits table perfectly
                            tableStyles = `bg-stone-950 hover:bg-stone-900 border transition-all text-xs ${
                              fitsGuests 
                                ? "border-[#d4af37] text-white font-bold hover:scale-105" 
                                : "border-white/[0.08] text-stone-400 hover:scale-105"
                            }`;
                          }

                          return (
                            <motion.button
                              key={table.id}
                              type="button"
                              disabled={isOccupied}
                              onClick={() => {
                                setSelectedTableId(table.id);
                                showFeedback(`Desk selected: table #${table.id} (${table.position})`, 'success');
                              }}
                              style={{ left: `${table.x}%`, top: `${table.y}%` }}
                              className={`absolute -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-xl border-2 flex flex-col items-center justify-center select-none cursor-pointer outline-none ${tableStyles}`}
                            >
                              <span className="text-[11px] font-semibold leading-none">{table.label}</span>
                              <span className="text-[7px] text-stone-400 block leading-none mt-0.5">{table.capacity} seats</span>

                              {/* Highlight pill indicator for optimal capacity fit */}
                              {fitsGuests && !isCurrentlySelected && !isOccupied && (
                                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#d4af37] border-2 border-stone-950 flex items-center justify-center animate-pulse" />
                              )}
                              {isCurrentlySelected && (
                                <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 text-stone-950 font-black text-[6px] flex items-center justify-center border border-stone-950">✓</span>
                              )}
                            </motion.button>
                          );
                        })}
                      </div>

                      {/* Display Info Badge about specific Table choice */}
                      <div className="absolute bottom-3 right-3 p-2.5 bg-stone-900/90 border border-white/[0.06] rounded-xl max-w-[240px] text-left pointer-events-none shadow-xl z-10 backdrop-blur">
                        <span className="text-[7.5px] font-extrabold uppercase tracking-widest text-[#d4af37] font-sans">
                          Spatially Reserved Seating Angle
                        </span>
                        <p className="text-[9.5px] text-stone-100 font-bold font-serif leading-tight mt-0.5 truncate">
                          Table #{selectedTableId}: {ZONE_TABLES[selectedZone]?.find(t => t.id === selectedTableId)?.position || "Choose Location"}
                        </p>
                        <p className="text-[8px] text-stone-400 leading-tight mt-0.5">
                          Capacity: {ZONE_TABLES[selectedZone]?.find(t => t.id === selectedTableId)?.capacity || 0} People ({ZONE_TABLES[selectedZone]?.find(t => t.id === selectedTableId)?.capacity >= guestCount ? "Optimal layout Match" : "Smaller seating fits standard"})
                        </p>
                      </div>

                    </div>
                  </div>

                  {/* Phase 3: Premium Date picker carousel and Time selectors */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
                    
                    {/* Visual Date Selection carousel (8 cols) */}
                    <div className="sm:col-span-8 space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="text-[10px] font-extrabold uppercase tracking-widest text-stone-400 font-sans flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-gold-500" />
                          Reservation Date
                        </label>
                        <input
                          type="date"
                          value={customDate}
                          min={dateList[0].dateString}
                          onChange={(e) => {
                            setCustomDate(e.target.value);
                            setSelectedDateIndex(-1); // reset active index to use custom input
                          }}
                          className="bg-stone-950/80 border border-white/[0.08] text-stone-200 text-3xs px-2 py-1 rounded outline-none focus:ring-1 focus:ring-gold-500"
                        />
                      </div>

                      <div className="flex items-center gap-2 overflow-x-auto pb-1.5 no-scrollbar scroll-smooth">
                        {dateList.map((dt, idx) => {
                          const isSelected = selectedDateIndex === idx && !customDate;
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => {
                                setSelectedDateIndex(idx);
                                setCustomDate(''); // clear custom date
                              }}
                              className={`py-2 px-3.5 rounded-lg border text-center transition-all shrink-0 cursor-pointer flex flex-col items-center ${
                                isSelected 
                                  ? 'border-yellow-455 bg-[#25201c] text-white' 
                                  : 'border-white/[0.04] bg-stone-950/40 text-stone-400 hover:text-stone-200'
                              }`}
                            >
                              <span className="text-4xs uppercase tracking-wider font-sans text-stone-500">{dt.label}</span>
                              <span className="text-xs font-serif font-bold mt-0.5">{dt.displayDate}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Visual Timeslot dropdown selection (4 cols) */}
                    <div className="sm:col-span-4 space-y-3">
                      <label className="text-[10px] font-extrabold uppercase tracking-widest text-stone-400 font-sans flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-gold-500" />
                        Rep. Hour
                      </label>
                      <select
                        value={selectedTimeSlot}
                        onChange={(e) => setSelectedTimeSlot(e.target.value)}
                        className="w-full h-11 px-3 bg-stone-950/80 border border-white/[0.08] rounded-lg text-stone-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-gold-500 cursor-pointer"
                      >
                        <optgroup label="✨ High Tea & Lunch Session" className="bg-stone-950 font-sans text-xs">
                          {TIMEOUT_HOURS.lunch.map(hr => (
                            <option key={hr} value={hr} className="bg-stone-950 text-white">{hr}</option>
                          ))}
                        </optgroup>
                        <optgroup label="🌅 Sunset Golden Sessions" className="bg-stone-950 font-sans text-xs">
                          {TIMEOUT_HOURS.sunset.map(hr => (
                            <option key={hr} value={hr} className="bg-stone-950 text-white">{hr}</option>
                          ))}
                        </optgroup>
                        <optgroup label="👑 Shahi Dinner Feast" className="bg-stone-950 font-sans text-xs">
                          {TIMEOUT_HOURS.dinner.map(hr => (
                            <option key={hr} value={hr} className="bg-stone-950 text-white">{hr} (Live Raga Sitar)</option>
                          ))}
                        </optgroup>
                      </select>
                    </div>

                  </div>

                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="form-step-2"
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: -15, x: -15 }}
                  className="space-y-5 text-left"
                >
                  
                  {/* Personal Contact Info inside form grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="text-[10px] font-extrabold uppercase tracking-widest text-stone-400 block mb-1.5 font-sans">
                        Full Name *
                      </label>
                      <input
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Zainulabideen Sheikh"
                        className="w-full px-4 py-3 bg-stone-950 border border-white/[0.06] rounded-lg text-white text-xs font-sans placeholder-stone-600 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-extrabold uppercase tracking-widest text-stone-400 block mb-1.5 font-sans">
                        WhatsApp / Contact *
                      </label>
                      <input
                        required
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 03214567890"
                        className="w-full px-4 py-3 bg-stone-950 border border-white/[0.06] rounded-lg text-white text-xs font-sans placeholder-stone-600 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-extrabold uppercase tracking-widest text-stone-400 block mb-1.5 font-sans">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="customer@domain.com"
                        className="w-full px-4 py-3 bg-stone-950 border border-white/[0.06] rounded-lg text-white text-xs font-sans placeholder-stone-600 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      />
                    </div>
                  </div>

                  {/* Dining Occasion & Requests */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                    <div className="sm:col-span-4">
                      <label className="text-[10px] font-extrabold uppercase tracking-widest text-stone-400 block mb-1.5 font-sans">
                        Celebration Occasion
                      </label>
                      <select
                        value={occasion}
                        onChange={(e) => setOccasion(e.target.value)}
                        className="w-full px-4 py-3 bg-stone-950 border border-white/[0.06] rounded-lg text-white text-xs font-sans focus:outline-none focus:ring-2 focus:ring-gold-500 cursor-pointer"
                      >
                        <option value="none">Regular Family Dining</option>
                        <option value="birthday">🎂 Birthday Celebrations</option>
                        <option value="anniversary">💖 Romance Anniversary</option>
                        <option value="corporate">💼 Corporate Shahi Dining</option>
                        <option value="friends">🙌 Long-Time Friends Meetup</option>
                      </select>
                    </div>

                    <div className="sm:col-span-8">
                      <label className="text-[10px] font-extrabold uppercase tracking-widest text-stone-400 block mb-1.5 font-sans">
                        Special Requests / Notes (Optional)
                      </label>
                      <input
                        type="text"
                        value={specialNote}
                        onChange={(e) => setSpecialNote(e.target.value)}
                        placeholder="e.g. Need baby chair, spicy level hot, table near pool water, candlelight request..."
                        className="w-full px-4 py-3 bg-stone-950 border border-white/[0.06] rounded-lg text-white text-xs font-sans placeholder-stone-600 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      />
                    </div>
                  </div>

                  {/* Real premium upgradable addon experiences */}
                  <div className="space-y-3.5 pt-3">
                    <label className="text-[10px] font-extrabold uppercase tracking-widest text-stone-400 block font-sans">
                      👑 Premium Mughal Seating upgrades (Optional)
                    </label>
                    <div className="space-y-2.5">
                      {ADDON_OPTIONS.map(addon => {
                        const AdIcon = addon.icon;
                        const isSelected = selectedAddons.includes(addon.id);
                        return (
                          <button
                            key={addon.id}
                            type="button"
                            onClick={() => handleToggleAddon(addon.id)}
                            className={`w-full p-3.5 rounded-xl border flex items-start gap-4 transition-all text-left outline-none cursor-pointer ${
                              isSelected 
                                ? 'border-yellow-450 bg-[#1e1a17]/90 text-white' 
                                : 'border-white/[0.04] bg-stone-950/30 text-stone-300 hover:border-white/[0.1] hover:bg-stone-950/50'
                            }`}
                          >
                            <div className={`p-2 rounded-lg shrink-0 ${
                              isSelected ? 'bg-yellow-405 text-stone-950' : 'bg-stone-850 text-gold-500'
                            }`}>
                              <AdIcon className="w-4 h-4" />
                            </div>
                            <div className="flex-1 text-xs">
                              <div className="flex items-center justify-between">
                                <strong className="font-serif text-white block lowercase first-letter:uppercase">
                                  {addon.name}
                                </strong>
                                <span className={`font-mono text-2xs font-bold shrink-0 ${isSelected ? 'text-yellow-405' : 'text-stone-400'}`}>
                                  PKR {addon.price.toLocaleString()}
                                </span>
                              </div>
                              <p className="text-[10px] text-stone-400 font-sans font-light mt-0.5 leading-relaxed">
                                {addon.description}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="form-step-3"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 text-center"
                >
                  
                  {/* Circle Check animation */}
                  <div className="w-14 h-14 bg-emerald-950/40 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-2 border border-emerald-500/30">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div className="max-w-md mx-auto">
                    <h4 className="text-xl md:text-2xl font-serif font-black text-white">Imperial Dining Table Secured</h4>
                    <span className="text-stone-400 font-sans text-xs inline-block mt-1">
                      Lahore's flagship desk awaits! Royal hospitality begins on arrival.
                    </span>
                  </div>

                  {/* Spectacular layout ticket summary */}
                  <div className="bg-stone-950 border border-white/[0.08] rounded-2xl text-left relative overflow-hidden max-w-md mx-auto shadow-2xl">
                    <div className="absolute top-0 right-0 left-0 h-1bg-gradient-to-r from-yellow-300 via-yellow-455 to-emerald-450" />
                    
                    {/* Tear-away circular aesthetic dots */}
                    <div className="absolute top-1/2 -left-3 w-6 h-6 bg-stone-900 border border-white/[0.08] rounded-full z-10" />
                    <div className="absolute top-1/2 -right-3 w-6 h-6 bg-stone-900 border border-white/[0.08] rounded-full z-10" />

                    <div className="p-5 border-b border-dashed border-white/[0.08]">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-serif font-extrabold text-yellow-455 flex items-center gap-1.5">
                          <Ticket className="w-4.5 h-4.5 text-gold-500" />
                          Khizra Board Desk Ticket
                        </span>
                        <span className="font-mono text-2xs uppercase tracking-wider text-emerald-400 font-bold bg-emerald-950/60 py-0.5 px-2.5 rounded-full">
                          {bookingRef}
                        </span>
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-4 text-xs font-sans">
                        <div>
                          <span className="text-[9px] text-stone-500 font-extrabold block uppercase">Dine-In Guest Owner</span>
                          <strong className="text-white text-xs truncate block">{name}</strong>
                        </div>
                        <div>
                          <span className="text-[9px] text-stone-500 font-extrabold block uppercase">Secured Table Desk</span>
                          <strong className="text-emerald-400 text-xs block">Table No #{tableNumber}</strong>
                        </div>
                      </div>
                    </div>

                    <div className="p-5 text-xs font-sans space-y-3.5">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <span className="text-[9px] text-stone-500 font-extrabold block uppercase">Reporting Date</span>
                          <strong className="text-white font-medium block">{getActiveDate()}</strong>
                        </div>
                        <div>
                          <span className="text-[9px] text-stone-500 font-extrabold block uppercase">Check-In Slot</span>
                          <strong className="text-white font-medium block">{selectedTimeSlot}</strong>
                        </div>
                        <div>
                          <span className="text-[9px] text-stone-500 font-extrabold block uppercase">Location Area</span>
                          <strong className="text-stone-300 block">{DINING_ZONES.find(z => z.id === selectedZone)?.name}</strong>
                        </div>
                        <div>
                          <span className="text-[9px] text-stone-500 font-extrabold block uppercase">Table Seats Size</span>
                          <strong className="text-stone-300 block">{guestCount} Seats Allocated</strong>
                        </div>
                      </div>

                      {occasion !== 'none' && (
                        <div>
                          <span className="text-[9px] text-stone-500 font-extrabold block uppercase">Occasion Event Decor</span>
                          <span className="text-yellow-450 font-medium capitalize flex items-center gap-1 font-serif mt-0.5">
                            {occasion === 'birthday' ? '🎂 Custom Birthday Celebrations' : 
                             occasion === 'anniversary' ? '💖 Romance Anniversary Lights' : 
                             occasion === 'corporate' ? '💼 Corporate Feast Banquet' : 
                             '🙌 Friends Gather Re-union'}
                          </span>
                        </div>
                      )}

                      {/* Summary of premium addon charges if any */}
                      {(selectedAddons.length > 0 || DINING_ZONES.find(z => z.id === selectedZone)?.pricePremium) && (
                        <div className="pt-3 border-t border-white/[0.04]">
                          <span className="text-[9px] text-stone-500 font-extrabold block uppercase mb-1">Dine-In Extra Upgrades Tab</span>
                          <div className="space-y-1 text-3xs text-stone-400">
                            {DINING_ZONES.find(z => z.id === selectedZone)?.pricePremium ? (
                              <div className="flex justify-between">
                                <span>{DINING_ZONES.find(z => z.id === selectedZone)?.name} Allocation:</span>
                                <span>Rs. {DINING_ZONES.find(z => z.id === selectedZone)?.pricePremium}</span>
                              </div>
                            ) : null}
                            {selectedAddons.map(adId => {
                              const adObj = ADDON_OPTIONS.find(a => a.id === adId);
                              return (
                                <div key={adId} className="flex justify-between">
                                  <span>{adObj?.name}:</span>
                                  <span>Rs. {adObj?.price}</span>
                                </div>
                              );
                            })}
                            <div className="flex justify-between font-bold text-white text-2xs pt-1.5 border-t border-white/[0.04] mt-1.5 font-mono">
                              <span>Total Extra Upgrades Charged Check-Out:</span>
                              <span className="text-yellow-405">Rs. {calculateTotalPremium().toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Free Welcome Drink Alert */}
                      <div className="bg-emerald-950/30 border border-emerald-500/15 rounded-lg p-2.5 flex items-center gap-2 mt-4 text-[10px] text-emerald-400">
                        <Sparkles className="w-3.5 h-3.5 text-yellow-300 shrink-0" />
                        <span><strong>Special Gift:</strong> Free Fresh Mint Margaritas or Almond Saffrons prepared for your table entry!</span>
                      </div>
                    </div>

                  </div>

                  {/* Actions Confirmation Screen */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
                    
                    <a
                      href={`https://wa.me/923214567890?text=${getShareText()}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-550 text-yellow-300 hover:text-white text-xs font-bold py-3.5 px-6 rounded-lg flex items-center justify-center gap-2 cursor-pointer transition-all"
                    >
                      <MessageSquare className="w-4 h-4 text-emerald-100 fill-emerald-100 shrink-0" />
                      <span>WhatsApp Reservation Code</span>
                    </a>

                    <button
                      onClick={handleResetModal}
                      className="w-full sm:w-auto bg-stone-950 border border-white/[0.06] hover:bg-stone-850 text-xs py-3.5 px-6 rounded-lg font-medium cursor-pointer transition-colors"
                    >
                      Finish Planner
                    </button>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Stepper Wizard Control feet */}
          {step < 3 && (
            <div className="p-4 md:p-6 border-t border-white/[0.05] flex items-center justify-between bg-stone-950/70">
              
              <div>
                {step === 2 && (
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-stone-400 hover:text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Back
                  </button>
                )}
              </div>

              <div className="flex items-center gap-3">
                {step === 2 && calculateTotalPremium() > 0 && (
                  <span className="text-3xs font-mono text-stone-400">
                    Upgrades Total: <strong className="text-yellow-450">PKR {calculateTotalPremium().toLocaleString()}</strong>
                  </span>
                )}
                
                <button
                  onClick={handleNextStep}
                  className="bg-gold-500 hover:bg-gold-400 text-stone-950 font-serif font-bold text-xs py-2.5 px-5 rounded-lg tracking-wide flex items-center gap-1 cursor-pointer hover:shadow-lg transition-colors"
                >
                  <span>{step === 1 ? 'Go to Personal Details' : 'Verify & Lock Table Seating'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

        </div>

      </motion.div>
    </div>
  );
}

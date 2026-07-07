import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, User, Phone, Sliders, Check, Clock, ChevronRight, CheckCircle2 } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedServicePreset?: string;
  onBookingSuccess: (name: string, date: string, time: string) => void;
}

export default function ConsultationModal({
  isOpen,
  onClose,
  selectedServicePreset = '',
  onBookingSuccess,
}: ConsultationModalProps) {
  const [step, setStep] = useState(1);
  const [spaceType, setSpaceType] = useState(selectedServicePreset || 'Home Interior Design');
  const [stylePreference, setStylePreference] = useState('Luxury');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('11:00 AM');
  const [loading, setLoading] = useState(false);

  const spaceTypes = [
    'Home Interior Design',
    'Modular Kitchen Design',
    'Bedroom Styling',
    'Living Room Design',
    'Office Interior Design',
    'Space Planning',
    '3D Visualization',
    'Renovation Consultation',
  ];

  const stylePreferences = ['Luxury', 'Modern', 'Minimal', 'Contemporary', 'Classic'];
  const timeSlots = ['10:30 AM', '12:00 PM', '2:30 PM', '4:30 PM', '6:30 PM'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !bookingDate) return;

    setLoading(true);

    // Simulate luxury API submission delay
    setTimeout(() => {
      setLoading(false);
      onBookingSuccess(name, bookingDate, bookingTime);
      onClose();
      // Reset State
      setStep(1);
      setName('');
      setPhone('');
      setBookingDate('');
      setBookingTime('11:00 AM');
    }, 1200);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-brand-charcoal/75 backdrop-blur-md z-50 flex items-center justify-center p-4">
        {/* Background Click dismiss */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0"
          onClick={onClose}
        />

        {/* Modal Sheet panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="bg-brand-ivory max-w-xl w-full rounded-2xl overflow-hidden shadow-2xl border border-brand-charcoal/10 relative z-10"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="border-b border-brand-charcoal/5 p-6 flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-brand-gold uppercase tracking-widest font-sans">
                Interactive Booking Guide
              </p>
              <h3 className="font-serif text-xl font-bold text-brand-charcoal">
                Schedule a Design Consultation
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg border border-brand-charcoal/10 hover:bg-brand-charcoal/5 transition-colors text-brand-charcoal"
              id="btn-close-booking-modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Progress top indicator bars */}
          <div className="bg-brand-beige/35 h-1.5 w-full flex">
            <div
              className="bg-brand-gold h-full transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>

          {/* Step Contents */}
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6" id="form-consultation-modal">
            
            {/* STEP 1: SPACE TYPE SELECTION */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-4"
              >
                <div className="space-y-1">
                  <h4 className="font-serif text-lg font-bold text-brand-charcoal">Which space is ready to adore?</h4>
                  <p className="text-xs text-brand-charcoal/65 font-sans">Select your primary area of design interest in Patna.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[220px] overflow-y-auto pr-1">
                  {spaceTypes.map((type) => (
                    <button
                      type="button"
                      key={type}
                      onClick={() => setSpaceType(type)}
                      className={`p-3 rounded-xl text-left text-xs font-semibold border transition-all ${
                        spaceType === type
                          ? 'bg-brand-charcoal border-brand-gold text-brand-gold font-bold shadow-sm'
                          : 'bg-white border-brand-charcoal/5 text-brand-charcoal/80 hover:bg-brand-beige/20'
                      }`}
                      id={`btn-modal-select-space-${type.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {type}
                    </button>
                  ))}
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center space-x-2 bg-brand-charcoal text-brand-ivory hover:text-brand-gold px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors"
                    id="btn-modal-step1-next"
                  >
                    <span>Design Style Preference</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 2: DESIGN STYLE PREFERENCE */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-5"
              >
                <div className="space-y-1">
                  <h4 className="font-serif text-lg font-bold text-brand-charcoal">Choose your aesthetic style</h4>
                  <p className="text-xs text-brand-charcoal/65 font-sans">Which look aligns closest to your ideal project vision?</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {stylePreferences.map((style) => (
                    <button
                      type="button"
                      key={style}
                      onClick={() => setStylePreference(style)}
                      className={`p-4 rounded-xl text-left border transition-all flex items-center justify-between ${
                        stylePreference === style
                          ? 'bg-brand-charcoal border-brand-gold text-brand-gold font-bold shadow-md'
                          : 'bg-white border-brand-charcoal/5 text-brand-charcoal/85 hover:bg-brand-beige/25'
                      }`}
                      id={`btn-modal-select-style-${style.toLowerCase()}`}
                    >
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wide">{style}</p>
                        <p className="text-[10px] opacity-70 font-light font-sans">
                          {style === 'Luxury'
                            ? 'Marble, gold inlay & velvet coatings'
                            : style === 'Minimal'
                            ? 'Earth tones, hidden storage & clean edges'
                            : style === 'Classic'
                            ? 'Teak carvings, detailed mouldings'
                            : 'Muted sage accents and contemporary art'}
                        </p>
                      </div>
                      {stylePreference === style && <Check className="w-4 h-4 text-brand-gold" />}
                    </button>
                  ))}
                </div>

                <div className="pt-4 flex justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="border border-brand-charcoal/20 text-brand-charcoal px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-brand-charcoal/5 transition-colors"
                    id="btn-modal-step2-prev"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex items-center space-x-2 bg-brand-charcoal text-brand-ivory hover:text-brand-gold px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors"
                    id="btn-modal-step2-next"
                  >
                    <span>Final Scheduling</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: CONTACT DETAILS & DATE ALLOCATION */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-4"
              >
                <div className="space-y-1">
                  <h4 className="font-serif text-lg font-bold text-brand-charcoal">Details & Preferred Scheduling</h4>
                  <p className="text-xs text-brand-charcoal/65 font-sans">Let’s allocate a callback window for our design representative.</p>
                </div>

                {/* Input forms */}
                <div className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-brand-charcoal">Your Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Ananya Sen"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-white border border-brand-charcoal/15 rounded-lg px-3 py-2.5 text-xs focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold transition-colors"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-brand-charcoal">Phone Number</label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-white border border-brand-charcoal/15 rounded-lg px-3 py-2.5 text-xs focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold transition-colors"
                      />
                    </div>
                  </div>

                  {/* Date & Time selectors */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-brand-charcoal">Preferred Date</label>
                      <input
                        type="date"
                        required
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="w-full bg-white border border-brand-charcoal/15 rounded-lg px-3 py-2.5 text-xs focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold transition-colors text-brand-charcoal"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-brand-charcoal">Select Time Slot</label>
                      <select
                        value={bookingTime}
                        onChange={(e) => setBookingTime(e.target.value)}
                        className="w-full bg-white border border-brand-charcoal/15 rounded-lg px-3 py-2.5 text-xs focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold transition-colors"
                      >
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="border border-brand-charcoal/20 text-brand-charcoal px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-brand-charcoal/5 transition-colors"
                    id="btn-modal-step3-prev"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={loading || !name || !phone || !bookingDate}
                    className="bg-brand-gold hover:bg-brand-gold-hover text-brand-charcoal hover:text-brand-ivory px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                    id="btn-modal-submit"
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-brand-charcoal border-t-transparent" />
                        <span>Confirming...</span>
                      </>
                    ) : (
                      <>
                        <Calendar className="w-4 h-4 shrink-0" />
                        <span>Confirm Appointment</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}

          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

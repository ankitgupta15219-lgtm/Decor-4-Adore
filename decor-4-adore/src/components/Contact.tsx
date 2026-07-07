import React, { useState } from 'react';
import { Phone, MapPin, Send, MessageSquare, Check, Sparkles, Map, Heart, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { InquiryForm } from '../types';

interface ContactProps {
  onFormSubmitSuccess: (name: string) => void;
  selectedServicePreset?: string;
}

export default function Contact({ onFormSubmitSuccess, selectedServicePreset = '' }: ContactProps) {
  const [formData, setFormData] = useState<InquiryForm>({
    name: '',
    phone: '',
    email: '',
    serviceType: selectedServicePreset || 'Home Interior Design',
    budget: '₹2 Lakhs - ₹5 Lakhs',
    message: '',
  });

  const [loading, setLoading] = useState(false);

  const budgetOptions = [
    '₹2 Lakhs - ₹5 Lakhs',
    '₹5 Lakhs - ₹10 Lakhs',
    '₹10 Lakhs - ₹20 Lakhs',
    '₹20 Lakhs+',
  ];

  const serviceOptions = [
    'Home Interior Design',
    'Modular Kitchen Design',
    'Bedroom Styling',
    'Living Room Design',
    'Office Interior Design',
    'Space Planning',
    '3D Visualization',
    'Renovation Consultation',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    setLoading(true);

    // Simulate luxury API booking response
    setTimeout(() => {
      setLoading(false);
      onFormSubmitSuccess(formData.name);
      setFormData({
        name: '',
        phone: '',
        email: '',
        serviceType: 'Home Interior Design',
        budget: '₹2 Lakhs - ₹5 Lakhs',
        message: '',
      });
    }, 1200);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // WhatsApp pre-filled link helper
  const getWhatsAppLink = () => {
    const text = `Hi Decor 4 Adore, I am interested in booking an interior design consultation. Name: ${formData.name || 'Visitor'}, Phone: ${formData.phone || 'N/A'}, Service: ${formData.serviceType}. Let me know when you are free for a callback.`;
    return `https://wa.me/917541822342?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="contact" className="py-24 bg-brand-ivory relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-gold block">
            Get In Touch
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-brand-charcoal">
            Let’s Shape Your Dream Together
          </h2>
          <p className="text-brand-charcoal-light/70 text-sm sm:text-base font-sans">
            Have an upcoming flat handover or commercial site in Patna? Submit our brief inquiry sheet, and our chief designers will reach back within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Contact Left Column: Studio Details & Mock Patna Map (lg:5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Quick cards */}
            <div className="space-y-4">
              <h3 className="font-serif text-2xl font-bold text-brand-charcoal">Fraser Road Design Studio</h3>
              <p className="text-xs sm:text-sm text-brand-charcoal-light/80 font-sans leading-relaxed">
                Walk into our physical showroom to browse premium wardrobe panels, kitchen hardware fittings, and sample material boards in Patna.
              </p>
            </div>

            {/* Direct Details Box */}
            <div className="space-y-4 bg-brand-beige/20 p-6 rounded-2xl border border-brand-charcoal/5">
              {/* Phone Details */}
              <a
                href="tel:07541822342"
                className="flex items-start space-x-3.5 group p-2 hover:bg-white/40 rounded-xl transition-all"
              >
                <span className="p-2.5 bg-brand-gold/10 rounded-lg text-brand-gold shrink-0 border border-brand-gold/20">
                  <Phone className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-[10px] text-brand-gold uppercase tracking-wider font-bold">Studio Callback</p>
                  <p className="text-base font-bold text-brand-charcoal group-hover:text-brand-gold transition-colors">075418 22342</p>
                  <p className="text-[11px] text-brand-charcoal/50">Call to book a site measurement directly</p>
                </div>
              </a>

              {/* Physical Address */}
              <div className="flex items-start space-x-3.5 p-2 rounded-xl">
                <span className="p-2.5 bg-brand-sage/10 rounded-lg text-brand-sage shrink-0 border border-brand-sage/20">
                  <MapPin className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-[10px] text-brand-sage uppercase tracking-wider font-bold font-sans">Our Address</p>
                  <p className="text-sm font-semibold text-brand-charcoal leading-relaxed">
                    Dumrao Palace, L/B-15, Fraser Rd, Lodipur, Patna, Bihar 800001
                  </p>
                  <p className="text-[11px] text-brand-charcoal/50">Centrally located near Patna Museum & Patna Central Mall</p>
                </div>
              </div>
            </div>

            {/* Styled Interactive Patna Map Board Mockup */}
            <div className="rounded-2xl border border-brand-charcoal/5 overflow-hidden shadow-md bg-brand-beige/35">
              <div className="bg-brand-charcoal text-brand-ivory p-4 flex items-center justify-between border-b border-white/5">
                <div className="flex items-center space-x-2">
                  <Map className="w-4 h-4 text-brand-gold" />
                  <span className="text-xs uppercase tracking-wider font-bold">Patna Central Core Map</span>
                </div>
                <a
                  href="https://maps.google.com/?q=Dumrao+Palace+Fraser+Rd+Patna"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] font-bold uppercase text-brand-gold hover:underline flex items-center space-x-1"
                  id="btn-real-map-link"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              
              {/* Custom High-End Vector Patna Landmarks Map Illustration */}
              <div className="p-6 relative bg-white aspect-[4/3] flex flex-col justify-between font-sans text-xs">
                {/* Geometrical river landmark */}
                <div className="absolute top-2 left-0 w-full h-8 bg-sky-100 flex items-center justify-center text-[10px] font-semibold text-sky-600/60 uppercase tracking-widest pointer-events-none">
                  Ganges River (Patna Ganga Quay)
                </div>

                {/* Grid Grid network representation lines */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1eae0_1px,transparent_1px),linear-gradient(to_bottom,#f1eae0_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-35 pointer-events-none" />

                {/* Patna Landmark pins */}
                <div className="absolute top-20 left-12 p-1.5 bg-brand-charcoal/5 rounded text-[9px] text-brand-charcoal/50 border border-brand-charcoal/5">
                  Gandhi Maidan
                </div>
                <div className="absolute bottom-16 right-16 p-1.5 bg-brand-charcoal/5 rounded text-[9px] text-brand-charcoal/50 border border-brand-charcoal/5">
                  Patna Junction Stn
                </div>

                {/* Actual Studio highlight Pin */}
                <motion.div
                  initial={{ scale: 0.95 }}
                  animate={{ scale: [0.95, 1.05, 0.95] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-charcoal text-brand-ivory p-3.5 rounded-xl border-2 border-brand-gold shadow-xl flex flex-col items-center z-10 w-44"
                >
                  <MapPin className="w-5 h-5 text-brand-gold fill-current mb-1" />
                  <p className="font-serif text-[11px] font-bold text-center tracking-wide text-brand-gold">DECOR 4 ADORE</p>
                  <p className="text-[9px] text-brand-ivory/70 text-center font-light leading-snug">Dumrao Palace, Fraser Rd</p>
                </motion.div>

                {/* Helper text layout */}
                <div className="mt-auto pt-20 text-[10px] text-brand-charcoal/40 text-center w-full z-0 pointer-events-none">
                  Click 'Google Maps' top right to load actual routes.
                </div>
              </div>
            </div>

          </div>

          {/* Contact Right Column: Lead Capture inquiry sheet (lg:7 cols) */}
          <div className="lg:col-span-7 bg-brand-beige/25 p-6 sm:p-10 rounded-3xl border border-brand-charcoal/5 shadow-md">
            
            <div className="space-y-2 mb-8">
              <h3 className="font-serif text-2xl font-bold text-brand-charcoal">Send Us a Design Inquiry</h3>
              <p className="text-xs sm:text-sm text-brand-charcoal-light/75 font-sans">
                Tell us about your space. We'll design a customized initial proposal layout board.
              </p>
            </div>

            {/* Core Form Sheet */}
            <form onSubmit={handleSubmit} className="space-y-5" id="form-inquiry">
              
              {/* Name & Phone fields inline row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-brand-charcoal">
                    Full Name <span className="text-brand-gold">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Ramesh Singh"
                    className="w-full bg-white border border-brand-charcoal/10 rounded-lg px-4 py-3 text-sm text-brand-charcoal placeholder-brand-charcoal/30 focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-brand-charcoal">
                    Phone Number <span className="text-brand-gold">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. 98765 43210"
                    className="w-full bg-white border border-brand-charcoal/10 rounded-lg px-4 py-3 text-sm text-brand-charcoal placeholder-brand-charcoal/30 focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold transition-colors"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div className="space-y-1.5">
                <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-brand-charcoal">
                  Email Address <span className="text-brand-charcoal/30">(Optional)</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. ramesh@example.com"
                  className="w-full bg-white border border-brand-charcoal/10 rounded-lg px-4 py-3 text-sm text-brand-charcoal placeholder-brand-charcoal/30 focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold transition-colors"
                />
              </div>

              {/* Service & Budget selects row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="serviceType" className="text-xs font-bold uppercase tracking-wider text-brand-charcoal">
                    Space of Interest
                  </label>
                  <select
                    id="serviceType"
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleChange}
                    className="w-full bg-white border border-brand-charcoal/10 rounded-lg px-4 py-3 text-sm text-brand-charcoal focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold transition-colors"
                  >
                    {serviceOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="budget" className="text-xs font-bold uppercase tracking-wider text-brand-charcoal">
                    Estimated Budget Range
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full bg-white border border-brand-charcoal/10 rounded-lg px-4 py-3 text-sm text-brand-charcoal focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold transition-colors"
                  >
                    {budgetOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Description message box */}
              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-brand-charcoal">
                  Tell Us About Your Space <span className="text-brand-charcoal/30">(Optional)</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your flat size, site location in Patna, style preferences (e.g., minimal, classic), or key renovation checklist..."
                  className="w-full bg-white border border-brand-charcoal/10 rounded-lg px-4 py-3 text-sm text-brand-charcoal placeholder-brand-charcoal/30 focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold transition-colors resize-none"
                />
              </div>

              {/* Submission Flow Actions row */}
              <div className="pt-2 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-brand-charcoal hover:bg-brand-gold text-brand-ivory hover:text-brand-charcoal py-4 rounded-xl font-semibold tracking-wider uppercase transition-all shadow-md flex items-center justify-center space-x-2 disabled:opacity-75 disabled:cursor-not-allowed"
                  id="btn-submit-inquiry"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-brand-gold border-t-transparent" />
                      <span>Transmitting Proposal Request...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Sheet</span>
                    </>
                  )}
                </button>

                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white py-4 px-6 rounded-xl font-semibold tracking-wider uppercase transition-colors shadow-md flex items-center justify-center space-x-2 shrink-0 text-center"
                  id="btn-whatsapp"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>Direct WhatsApp Chat</span>
                </a>
              </div>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}

import { Sparkles, Phone, MapPin, Instagram, Facebook, Linkedin, Heart, Send } from 'lucide-react';
import React, { useState } from 'react';

interface FooterProps {
  onNewsletterSuccess: (email: string) => void;
}

export default function Footer({ onNewsletterSuccess }: FooterProps) {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    onNewsletterSuccess(email);
    setEmail('');
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-charcoal text-brand-ivory pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      {/* Absolute decorative background mesh */}
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-brand-gold/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Upper footer grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          {/* Brand Presentation (lg:4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <a href="#home" className="flex items-center space-x-2 group">
              <span className="p-1.5 bg-brand-gold/15 rounded-lg border border-brand-gold/30">
                <Sparkles className="w-5 h-5 text-brand-gold" />
              </span>
              <div>
                <span className="font-serif text-2xl font-bold tracking-wider uppercase text-brand-ivory">
                  Decor <span className="text-brand-gold font-light">4</span> Adore
                </span>
                <span className="block text-[8px] uppercase tracking-[0.25em] text-brand-gold/80 -mt-1 font-sans">
                  Luxury Interiors • Patna
                </span>
              </div>
            </a>
            
            <p className="text-xs sm:text-sm text-brand-ivory/60 leading-relaxed font-sans max-w-sm">
              We specialize in architectural-grade modular kitchens, state-of-the-art bedroom stylings, and lavish residential makeovers customized to reflect your fine taste.
            </p>

            {/* Social media connections */}
            <div className="flex space-x-4 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-brand-gold hover:text-brand-gold transition-colors flex items-center justify-center text-brand-ivory/80"
                aria-label="Instagram Profile"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-brand-gold hover:text-brand-gold transition-colors flex items-center justify-center text-brand-ivory/80"
                aria-label="Facebook Page"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-brand-gold hover:text-brand-gold transition-colors flex items-center justify-center text-brand-ivory/80"
                aria-label="LinkedIn Company"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Nav links (lg:2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-xs uppercase font-bold tracking-widest text-brand-gold">Quick Links</h4>
            <ul className="space-y-3.5 text-xs sm:text-sm text-brand-ivory/70 font-sans">
              <li><a href="#home" className="hover:text-brand-gold transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-brand-gold transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-brand-gold transition-colors">Our Services</a></li>
              <li><a href="#portfolio" className="hover:text-brand-gold transition-colors">Projects Portfolio</a></li>
              <li><a href="#process" className="hover:text-brand-gold transition-colors">Design Process</a></li>
            </ul>
          </div>

          {/* Studio Contact Info (lg:3 cols) */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="text-xs uppercase font-bold tracking-widest text-brand-gold">Reach Our Studio</h4>
            <ul className="space-y-4 text-xs sm:text-sm text-brand-ivory/70 font-sans">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                <span className="leading-relaxed text-brand-ivory/85">
                  Dumrao Palace, L/B-15, Fraser Rd, Lodipur, Patna, Bihar 800001
                </span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                <a href="tel:07541822342" className="hover:text-brand-gold transition-colors font-semibold text-brand-ivory/95">
                  075418 22342
                </a>
              </li>
              <li className="text-[11px] text-brand-ivory/50">
                Operating Hours: <br />
                Mon - Sat: 10:00 AM - 8:00 PM
              </li>
            </ul>
          </div>

          {/* Newsletter subscription panel (lg:3 cols) */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="text-xs uppercase font-bold tracking-widest text-brand-gold font-sans">Newsletter Subscription</h4>
            <p className="text-xs text-brand-ivory/50 leading-relaxed font-sans">
              Subscribe to receive curated premium moodboards, trending Patna interior guides, and modular wood tips.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2.5" id="form-newsletter">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-xs text-brand-ivory placeholder-white/30 focus:border-brand-gold focus:outline-none transition-colors"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1.5 p-1.5 text-brand-gold hover:text-brand-charcoal bg-transparent hover:bg-brand-gold rounded-md transition-all"
                  aria-label="Subscribe Button"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>

        </div>

        {/* Lower footer copyright details */}
        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between text-xs text-brand-ivory/40 font-sans gap-4 text-center">
          <p>© {currentYear} Decor 4 Adore Interior Design Studio Patna. All rights reserved.</p>
          <div className="flex items-center space-x-1.5 text-brand-ivory/30">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-brand-terracotta fill-current" />
            <span>for Patna's Premium Homes</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

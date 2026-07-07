import { Star, ArrowRight, Sparkles, Trophy } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onOpenConsultation: () => void;
  onViewProjects: () => void;
}

export default function Hero({ onOpenConsultation, onViewProjects }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 bg-gradient-to-b from-brand-beige/50 via-brand-ivory to-brand-ivory overflow-hidden"
    >
      {/* Decorative subtle visual meshes */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-brand-gold/5 blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-brand-sage/5 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content Column */}
          <div className="lg:col-span-6 text-left flex flex-col justify-center space-y-8">
            
            {/* Trust badge showing 4.6★ rating from 225 reviews */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center space-x-2 bg-brand-charcoal/5 hover:bg-brand-charcoal/10 transition-colors border border-brand-charcoal/5 px-4 py-2 rounded-full self-start shadow-sm cursor-pointer"
            >
              <div className="flex text-brand-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current text-brand-gold" />
                ))}
              </div>
              <span className="text-xs font-semibold font-sans tracking-wide text-brand-charcoal">
                4.6★ <span className="font-light text-brand-charcoal/70">from</span> 225 Patna Reviews
              </span>
            </motion.div>

            {/* Luxurious Main Headline */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight text-brand-charcoal"
              >
                Luxurious Spaces <br />
                <span className="italic font-light text-brand-gold">Crafted for Your</span> <br />
                Aesthetic Adoration
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-base sm:text-lg text-brand-charcoal-light/80 max-w-lg leading-relaxed font-sans"
              >
                Decor 4 Adore transforms ordinary flats, duplexes, and commercial spaces in Patna into high-end, functional masterpieces with premium finishes and impeccable attention to detail.
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 pt-2"
            >
              <button
                onClick={onOpenConsultation}
                className="group bg-brand-charcoal hover:bg-brand-gold text-brand-ivory hover:text-brand-charcoal px-8 py-4 rounded-xl font-semibold tracking-wider uppercase shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2"
                id="btn-hero-consultation"
              >
                <span>Book Consultation</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </button>
              
              <button
                onClick={onViewProjects}
                className="border-2 border-brand-charcoal/20 hover:border-brand-gold text-brand-charcoal hover:text-brand-gold px-8 py-4 rounded-xl font-semibold tracking-wider uppercase transition-colors flex items-center justify-center space-x-2 bg-transparent"
                id="btn-hero-projects"
              >
                <span>View Projects</span>
              </button>
            </motion.div>

            {/* Dynamic Local Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.5 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-brand-charcoal/5"
            >
              <div className="flex items-center space-x-2">
                <span className="p-2 bg-brand-gold/10 rounded-lg text-brand-gold">
                  <Trophy className="w-4 h-4" />
                </span>
                <span className="text-xs font-medium tracking-wide text-brand-charcoal/80">#1 Luxury Studio in Patna</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="p-2 bg-brand-sage/10 rounded-lg text-brand-sage">
                  <Sparkles className="w-4 h-4" />
                </span>
                <span className="text-xs font-medium tracking-wide text-brand-charcoal/80">Premium German Finishes</span>
              </div>
              <div className="hidden sm:flex items-center space-x-2">
                <span className="p-2 bg-brand-terracotta/10 rounded-lg text-brand-terracotta">
                  <Star className="w-4 h-4" />
                </span>
                <span className="text-xs font-medium tracking-wide text-brand-charcoal/80">100% Client Approval</span>
              </div>
            </motion.div>

          </div>

          {/* Hero Right Visual Column */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/60 aspect-square sm:aspect-[4/3] md:aspect-square lg:aspect-[4/5] xl:aspect-[1.1]"
            >
              {/* Main Premium Interior Design Hero Image */}
              <img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200"
                alt="Luxurious Interior Design Patna"
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                referrerPolicy="no-referrer"
              />

              {/* Floating aesthetic widget */}
              <div className="absolute bottom-6 left-6 right-6 bg-brand-charcoal/80 backdrop-blur-md p-5 rounded-xl border border-white/10 text-brand-ivory shadow-lg flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-brand-gold font-semibold">Latest Masterpiece</p>
                  <p className="font-serif text-lg font-bold">The Golden Crest Duplex</p>
                  <p className="text-xs text-brand-ivory/60">Boring Road, Patna</p>
                </div>
                <div className="h-10 w-10 rounded-full border border-brand-gold/30 flex items-center justify-center text-brand-gold bg-brand-gold/10">
                  <Sparkles className="w-5 h-5 animate-spin-slow" />
                </div>
              </div>
            </motion.div>

            {/* Decorative geometrical abstract frame */}
            <div className="absolute -top-6 -right-6 w-full h-full border-2 border-brand-gold/30 rounded-2xl z-[-1] hidden sm:block pointer-events-none" />
          </div>

        </div>
      </div>
    </section>
  );
}

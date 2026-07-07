import { motion } from 'motion/react';
import { Sparkles, Calendar, Award, Sliders, ShieldCheck, MapPin } from 'lucide-react';
import { WHY_CHOOSE_US_ITEMS } from '../data';

export default function WhyChooseUs() {
  // Explicitly map icon names to Lucide icon components
  const iconMap: { [key: string]: any } = {
    Sparkles: Sparkles,
    Calendar: Calendar,
    Award: Award,
    Sliders: Sliders,
    ShieldCheck: ShieldCheck,
    MapPin: MapPin,
  };

  return (
    <section id="why-us" className="py-24 bg-brand-ivory relative overflow-hidden">
      {/* Geometrical luxury lines */}
      <div className="absolute top-0 right-0 w-96 h-96 border-t-2 border-r-2 border-brand-gold/10 rounded-tr-full -z-1 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-gold block">
            Why Partner With Us
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-brand-charcoal">
            The Decor 4 Adore Advantage
          </h2>
          <p className="text-brand-charcoal-light/70 text-sm sm:text-base font-sans">
            We are dedicated to elevating space transformations in Patna. Here is how our commitment to quality guarantees a stress-free, luxurious experience.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US_ITEMS.map((item, idx) => {
            const IconComponent = iconMap[item.icon] || Sparkles;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="bg-brand-beige/20 hover:bg-brand-beige/40 rounded-2xl p-8 border border-brand-charcoal/5 hover:border-brand-gold/20 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col items-start text-left"
                id={`card-whyus-${idx}`}
              >
                {/* Icon Circle */}
                <div className="p-3 bg-brand-gold/10 rounded-xl text-brand-gold border border-brand-gold/20 mb-6">
                  <IconComponent className="w-6 h-6" />
                </div>

                {/* Text Content */}
                <h3 className="font-serif text-lg font-bold text-brand-charcoal tracking-wide mb-3">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-brand-charcoal-light/80 leading-relaxed font-sans">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Quick bottom reassuring trust banner */}
        <div className="mt-16 p-8 bg-brand-charcoal text-brand-ivory rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 border border-white/5">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-serif text-xl font-bold">Ready to co-create your dream interior?</h4>
            <p className="text-xs sm:text-sm text-brand-ivory/60 font-sans">We offer zero-cost initial inspections within Patna municipal boundaries.</p>
          </div>
          <a
            href="#contact"
            className="px-6 py-3.5 bg-brand-gold hover:bg-brand-gold-hover text-brand-charcoal hover:text-brand-ivory font-bold uppercase text-xs tracking-wider rounded-xl transition-all shadow-md shrink-0 text-center"
            id="btn-whyus-consult"
          >
            Claim Free Consultation
          </a>
        </div>

      </div>
    </section>
  );
}

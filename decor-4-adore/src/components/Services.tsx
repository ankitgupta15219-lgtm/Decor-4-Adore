import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { SERVICES } from '../data';
import { Service } from '../types';

interface ServicesProps {
  onOpenConsultationWithService: (serviceName: string) => void;
}

export default function Services({ onOpenConsultationWithService }: ServicesProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  // Helper to dynamically match Lucide icon strings
  const renderIcon = (iconName: string) => {
    const IconComponent = (Icons as any)[iconName];
    if (!IconComponent) return <Icons.HelpCircle className="w-6 h-6" />;
    return <IconComponent className="w-6 h-6 text-brand-gold" />;
  };

  const categories = ['All', 'Residential', 'Kitchen', 'Commercial', 'Consultation', 'Visualization'];

  const filteredServices = selectedCategory === 'All'
    ? SERVICES
    : SERVICES.filter(s => s.category === selectedCategory);

  return (
    <section id="services" className="py-24 bg-brand-ivory relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-gold block">
            Our Specialties
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-brand-charcoal">
            Premium Design & Craft Services
          </h2>
          <p className="text-brand-charcoal-light/70 text-sm sm:text-base font-sans">
            From luxury modular kitchens to complete commercial makeovers, we create spaces that are structurally sound and visually breath-taking.
          </p>
        </div>

        {/* Filter categories tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all ${
                selectedCategory === cat
                  ? 'bg-brand-charcoal text-brand-ivory shadow-md'
                  : 'bg-brand-beige/40 text-brand-charcoal hover:bg-brand-beige/80'
              }`}
              id={`btn-service-filter-${cat.toLowerCase()}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Grid with micro animations */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, index) => (
              <motion.div
                layout
                key={service.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-brand-beige/25 rounded-2xl p-6 border border-brand-charcoal/5 flex flex-col justify-between h-full hover:shadow-xl hover:bg-brand-beige/50 transition-all duration-300 group cursor-pointer"
                onClick={() => setSelectedService(service)}
                id={`card-service-${service.id}`}
              >
                <div className="space-y-4">
                  {/* Service Icon wrapper */}
                  <div className="w-12 h-12 rounded-xl bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center group-hover:bg-brand-gold group-hover:text-brand-charcoal transition-colors duration-300">
                    <div className="group-hover:text-brand-charcoal">
                      {renderIcon(service.iconName)}
                    </div>
                  </div>

                  {/* Service Content */}
                  <div className="space-y-2">
                    <h3 className="font-serif text-lg font-bold text-brand-charcoal tracking-wide group-hover:text-brand-gold transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-brand-charcoal-light/75 leading-relaxed font-sans line-clamp-3">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Footer read more CTA */}
                <div className="pt-6 border-t border-brand-charcoal/5 mt-6 flex items-center justify-between text-xs font-semibold tracking-wider uppercase text-brand-gold group-hover:text-brand-charcoal transition-colors">
                  <span>Explore Details</span>
                  <Icons.ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic Detail Modal Backdrop & Card */}
        <AnimatePresence>
          {selectedService && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-brand-charcoal/60 backdrop-blur-md z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedService(null)}
              id="service-modal-backdrop"
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                className="bg-brand-ivory max-w-3xl w-full rounded-2xl overflow-hidden shadow-2xl border border-brand-charcoal/10 flex flex-col md:flex-row max-h-[90vh] md:max-h-none overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
                id="service-modal-content"
              >
                {/* Modal left: Image */}
                <div className="md:w-1/2 relative h-48 md:h-auto">
                  <img
                    src={selectedService.image}
                    alt={selectedService.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-transparent to-transparent opacity-60 md:hidden" />
                  <span className="absolute top-4 left-4 px-3 py-1.5 bg-brand-gold text-brand-charcoal text-xs font-semibold uppercase tracking-wider rounded-lg">
                    {selectedService.category}
                  </span>
                </div>

                {/* Modal right: Details */}
                <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                  <div>
                    {/* Header close trigger */}
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <p className="text-[10px] font-bold text-brand-gold uppercase tracking-widest font-sans">Specialized Service</p>
                        <h3 className="font-serif text-2xl font-bold text-brand-charcoal">{selectedService.title}</h3>
                      </div>
                      <button
                        onClick={() => setSelectedService(null)}
                        className="p-1 rounded-lg border border-brand-charcoal/10 hover:bg-brand-charcoal/5 transition-colors text-brand-charcoal"
                        id="btn-close-service-modal"
                      >
                        <Icons.X className="w-5 h-5" />
                      </button>
                    </div>

                    <p className="text-brand-charcoal-light/80 text-sm leading-relaxed mt-4 font-sans">
                      {selectedService.description}
                    </p>

                    {/* Features list bullet points */}
                    <div className="space-y-2.5 mt-6">
                      <p className="text-xs font-bold uppercase tracking-wider text-brand-charcoal">What is Included:</p>
                      {selectedService.details.map((detail, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <Icons.Check className="w-4 h-4 text-brand-gold mt-0.5 shrink-0" />
                          <span className="text-xs sm:text-sm text-brand-charcoal-light/90 font-sans leading-snug">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions footer */}
                  <div className="pt-6 border-t border-brand-charcoal/5 flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => {
                        setSelectedService(null);
                        onOpenConsultationWithService(selectedService.title);
                      }}
                      className="flex-1 bg-brand-gold hover:bg-brand-gold-hover text-brand-charcoal hover:text-brand-ivory py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold tracking-wider uppercase shadow-md transition-all text-center"
                      id="btn-modal-inquire-service"
                    >
                      Inquire About This Service
                    </button>
                    <button
                      onClick={() => setSelectedService(null)}
                      className="border border-brand-charcoal/20 hover:bg-brand-charcoal/5 text-brand-charcoal py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold tracking-wider uppercase transition-colors"
                      id="btn-modal-dismiss-service"
                    >
                      Back to Services
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

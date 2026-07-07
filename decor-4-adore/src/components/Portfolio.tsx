import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X, Maximize2, MapPin, Grid } from 'lucide-react';
import { PROJECTS } from '../data';
import { Project } from '../types';

export default function Portfolio() {
  const [selectedStyle, setSelectedStyle] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const styles = ['All', 'Luxury', 'Minimal', 'Classic', 'Contemporary', 'Modern'];

  const filteredProjects = selectedStyle === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.style === selectedStyle);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === 0 ? filteredProjects.length - 1 : lightboxIndex - 1);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === filteredProjects.length - 1 ? 0 : lightboxIndex + 1);
    }
  };

  return (
    <section id="portfolio" className="py-24 bg-brand-beige/25 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-4 max-w-xl">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-gold block">
              Gallery of Masterpieces
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-brand-charcoal">
              A Selection of Our Completed Projects
            </h2>
            <p className="text-brand-charcoal-light/75 text-sm sm:text-base font-sans">
              Explore actual residences and workspace designs completed across prestigious neighborhoods in Patna like Patliputra, Boring Road, and Exhibition Road.
            </p>
          </div>

          {/* Filter Categories */}
          <div className="flex flex-wrap gap-2 shrink-0">
            {styles.map((style) => (
              <button
                key={style}
                onClick={() => setSelectedStyle(style)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wider uppercase transition-colors ${
                  selectedStyle === style
                    ? 'bg-brand-charcoal text-brand-ivory'
                    : 'bg-white border border-brand-charcoal/10 text-brand-charcoal hover:bg-brand-beige/30'
                }`}
                id={`btn-portfolio-filter-${style.toLowerCase()}`}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Bento/Card Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group relative bg-brand-ivory rounded-2xl overflow-hidden shadow-md border border-brand-charcoal/5 aspect-square sm:aspect-[4/3] md:aspect-[1.1] cursor-pointer"
                onClick={() => setLightboxIndex(idx)}
                id={`card-portfolio-${project.id}`}
              >
                {/* Product/Design Image */}
                <div className="w-full h-full overflow-hidden relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-108"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle vignette layer */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/90 via-brand-charcoal/30 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300" />
                </div>

                {/* Always-on-top style tag */}
                <span className="absolute top-4 left-4 z-10 px-3 py-1 bg-brand-gold/90 text-brand-charcoal text-[10px] font-bold uppercase tracking-wider rounded-md">
                  {project.style}
                </span>

                {/* Floating zoom hint */}
                <span className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/40 text-brand-ivory/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm">
                  <Maximize2 className="w-4 h-4" />
                </span>

                {/* Text and context layout overlay */}
                <div className="absolute bottom-0 left-0 w-full p-6 text-brand-ivory z-10 transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-[10px] uppercase tracking-widest text-brand-gold font-semibold mb-1">
                    {project.category}
                  </p>
                  <h3 className="font-serif text-lg sm:text-xl font-bold leading-tight mb-2">
                    {project.title}
                  </h3>
                  
                  {/* Expanded metadata reveal on hover */}
                  <div className="flex items-center space-x-4 text-xs text-brand-ivory/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="flex items-center space-x-1">
                      <MapPin className="w-3 h-3 text-brand-gold" />
                      <span>{project.location}</span>
                    </span>
                    <span>•</span>
                    <span>{project.size}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Fullscreen Lightbox Overlay Slider */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-brand-charcoal/95 z-50 flex flex-col items-center justify-center p-4"
              onClick={() => setLightboxIndex(null)}
              id="portfolio-lightbox"
            >
              {/* Close action */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-6 right-6 p-2 rounded-full border border-white/20 text-brand-ivory hover:bg-white/10 transition-colors z-50"
                id="btn-close-lightbox"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Slider panel content */}
              <div className="relative max-w-5xl w-full flex items-center justify-center h-[70vh]">
                {/* Left controls */}
                <button
                  onClick={handlePrev}
                  className="absolute left-2 sm:-left-16 p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/15 text-brand-ivory transition-colors z-10"
                  id="btn-prev-lightbox"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                {/* Slider Image block */}
                <div
                  className="w-full h-full rounded-xl overflow-hidden relative flex items-center justify-center select-none"
                  onClick={(e) => e.stopPropagation()}
                >
                  <motion.img
                    key={lightboxIndex}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    src={filteredProjects[lightboxIndex].image}
                    alt={filteredProjects[lightboxIndex].title}
                    className="max-h-full max-w-full object-contain rounded-lg"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Right controls */}
                <button
                  onClick={handleNext}
                  className="absolute right-2 sm:-right-16 p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/15 text-brand-ivory transition-colors z-10"
                  id="btn-next-lightbox"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              {/* Lightbox context and indexes */}
              <div
                className="text-center mt-6 text-brand-ivory max-w-xl px-4 select-none"
                onClick={(e) => e.stopPropagation()}
              >
                <p className="text-[10px] text-brand-gold uppercase tracking-widest font-semibold font-sans mb-1">
                  Style Style: {filteredProjects[lightboxIndex].style} • Year: {filteredProjects[lightboxIndex].year}
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-bold mb-2">
                  {filteredProjects[lightboxIndex].title}
                </h3>
                <p className="text-sm text-brand-ivory/60 font-sans">
                  {filteredProjects[lightboxIndex].description}
                </p>
                <div className="flex items-center justify-center space-x-6 text-xs text-brand-ivory/50 mt-4 font-sans">
                  <span className="flex items-center space-x-1">
                    <MapPin className="w-3.5 h-3.5 text-brand-gold" />
                    <span>{filteredProjects[lightboxIndex].location}</span>
                  </span>
                  <span>•</span>
                  <span>{filteredProjects[lightboxIndex].size}</span>
                  <span>•</span>
                  <span>
                    {lightboxIndex + 1} / {filteredProjects.length}
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

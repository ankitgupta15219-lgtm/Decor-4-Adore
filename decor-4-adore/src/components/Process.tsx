import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, HelpCircle, ChevronRight, CheckCircle2 } from 'lucide-react';
import { PROCESS_STEPS } from '../data';

export default function Process() {
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);

  return (
    <section id="process" className="py-24 bg-brand-beige/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-gold block">
            How We Work
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-brand-charcoal">
            Our Seamless Step-by-Step Process
          </h2>
          <p className="text-brand-charcoal-light/70 text-sm sm:text-base font-sans">
            We simplify your interior renovation journey. From initial conversation at Fraser Road to final keys handover, we guide you at every stage.
          </p>
        </div>

        {/* Process Horizontal Navigation Steps for Desktop */}
        <div className="hidden lg:block relative mb-16">
          {/* Connector Line in background */}
          <div className="absolute top-1/2 left-0 w-full h-[2px] bg-brand-charcoal/10 -translate-y-1/2 z-0" />
          <div
            className="absolute top-1/2 left-0 h-[2.5px] bg-brand-gold -translate-y-1/2 z-0 transition-all duration-500"
            style={{ width: `${(activeStepIdx / (PROCESS_STEPS.length - 1)) * 100}%` }}
          />

          <div className="relative z-10 flex justify-between">
            {PROCESS_STEPS.map((step, idx) => {
              const isCompleted = idx < activeStepIdx;
              const isActive = idx === activeStepIdx;

              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStepIdx(idx)}
                  className="flex flex-col items-center group focus:outline-none"
                  id={`btn-process-step-${idx}`}
                >
                  {/* Step bubble */}
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center border-2 font-serif font-bold text-sm transition-all duration-300 ${
                      isActive
                        ? 'bg-brand-charcoal border-brand-gold text-brand-gold scale-110 shadow-lg'
                        : isCompleted
                        ? 'bg-brand-gold border-brand-gold text-brand-charcoal'
                        : 'bg-white border-brand-charcoal/15 text-brand-charcoal/50 group-hover:border-brand-charcoal'
                    }`}
                  >
                    {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : step.stepNumber}
                  </div>

                  {/* Title labels */}
                  <span
                    className={`text-xs uppercase font-bold tracking-wider mt-4 transition-colors ${
                      isActive ? 'text-brand-gold' : 'text-brand-charcoal/60 group-hover:text-brand-charcoal'
                    }`}
                  >
                    {step.title.split(' ')[0]} {/* Shorthand labels */}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Unified Display Panel: Active Step Details */}
        <div className="bg-brand-ivory rounded-2xl p-6 sm:p-10 border border-brand-charcoal/5 shadow-md grid grid-cols-1 md:grid-cols-12 gap-8 items-center min-h-[300px]">
          
          {/* Active step number and text info (md:7 cols) */}
          <div className="md:col-span-7 space-y-6">
            <div className="flex items-center space-x-3">
              <span className="font-serif text-4xl sm:text-5xl font-black text-brand-gold/30">
                {PROCESS_STEPS[activeStepIdx].stepNumber}
              </span>
              <div className="h-0.5 w-12 bg-brand-gold/55" />
              <span className="text-xs font-bold uppercase tracking-widest text-brand-gold font-sans">
                Active Process Phase
              </span>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-charcoal">
                {PROCESS_STEPS[activeStepIdx].title}
              </h3>
              <p className="text-sm sm:text-base text-brand-charcoal-light/90 font-sans font-medium">
                {PROCESS_STEPS[activeStepIdx].description}
              </p>
              <p className="text-xs sm:text-sm text-brand-charcoal-light/70 font-sans leading-relaxed">
                {PROCESS_STEPS[activeStepIdx].detailText}
              </p>
            </div>

            {/* Quick action linking to next step or book */}
            <div className="flex items-center space-x-4 pt-2">
              {activeStepIdx < PROCESS_STEPS.length - 1 ? (
                <button
                  onClick={() => setActiveStepIdx(activeStepIdx + 1)}
                  className="inline-flex items-center space-x-2 text-xs sm:text-sm font-semibold tracking-wider uppercase text-brand-gold hover:text-brand-charcoal transition-colors group"
                  id="btn-process-next"
                >
                  <span>Understand Next Stage</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              ) : (
                <a
                  href="#contact"
                  className="inline-flex items-center space-x-2 text-xs sm:text-sm font-semibold tracking-wider uppercase text-brand-gold hover:text-brand-charcoal transition-colors group"
                >
                  <span>Ready to start consultation?</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              )}
            </div>
          </div>

          {/* Graphical decorative preview of active step (md:5 cols) */}
          <div className="md:col-span-5 relative self-stretch flex items-center justify-center">
            <div className="w-full h-48 md:h-full rounded-xl overflow-hidden relative border border-brand-charcoal/5 shadow-inner">
              {/* Illustrative images representing steps */}
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeStepIdx}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  src={
                    activeStepIdx === 0
                      ? 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&q=80&w=500' // Consultation
                      : activeStepIdx === 1
                      ? 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&q=80&w=500' // Space Planning
                      : activeStepIdx === 2
                      ? 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=500' // 3D Render
                      : activeStepIdx === 3
                      ? 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=500' // Execution
                      : 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=500' // Handover
                  }
                  alt={PROCESS_STEPS[activeStepIdx].title}
                  className="w-full h-full object-cover absolute inset-0"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-brand-charcoal/20 backdrop-blur-[1px] pointer-events-none" />
            </div>
          </div>

        </div>

        {/* Mobile vertical responsive timeline switcher (Shown only on lg screens below) */}
        <div className="lg:hidden mt-8 flex justify-center gap-1.5 flex-wrap">
          {PROCESS_STEPS.map((step, idx) => (
            <button
              key={step.id}
              onClick={() => setActiveStepIdx(idx)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                idx === activeStepIdx
                  ? 'bg-brand-charcoal text-brand-gold'
                  : 'bg-brand-beige/50 text-brand-charcoal/60'
              }`}
              id={`btn-mobile-process-${idx}`}
            >
              Step {step.stepNumber}
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}

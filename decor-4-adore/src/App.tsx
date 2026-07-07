import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, CheckCircle2, Info, X } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ConsultationModal from './components/ConsultationModal';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info';
}

export default function App() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [servicePreset, setServicePreset] = useState('');
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Simple floating alert notification trigger
  const triggerToast = (message: string, type: 'success' | 'info' = 'success') => {
    const id = Math.random().toString(36).substr(2, 9);
    const newToast: Toast = { id, message, type };
    setToasts((prev) => [...prev, newToast]);
    
    // Automatically fade out after 5 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5500);
  };

  const handleOpenConsultation = (preset: string = '') => {
    setServicePreset(preset);
    setIsConsultationOpen(true);
  };

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookingSuccess = (name: string, date: string, time: string) => {
    triggerToast(
      `Congratulations ${name}! Your luxury interior consultation is successfully scheduled for ${date} at ${time}. Our senior designer will contact you shortly!`,
      'success'
    );
  };

  const handleFormSubmitSuccess = (name: string) => {
    triggerToast(
      `Thank you, ${name}. Your design inquiry details have been transmitted securely to our Fraser Road studio. We will get back within 24 hours.`,
      'success'
    );
  };

  const handleNewsletterSuccess = (email: string) => {
    triggerToast(
      `Splendid! ${email} is now subscribed to Decor 4 Adore newsletters. Check your inbox for our latest Patna luxury lookbook.`,
      'info'
    );
  };

  return (
    <div className="min-h-screen bg-brand-ivory text-brand-charcoal selection:bg-brand-gold/30 selection:text-brand-charcoal">
      
      {/* Sticky Top Header bar */}
      <Header onOpenConsultation={() => handleOpenConsultation('')} />

      {/* Main Pages Flow */}
      <main>
        
        {/* HERO SECTION */}
        <Hero
          onOpenConsultation={() => handleOpenConsultation('Home Interior Design')}
          onViewProjects={() => handleScrollToSection('portfolio')}
        />

        {/* ABOUT PHILOSOPHY SECTION */}
        <About />

        {/* SERVICES GRID SECTION */}
        <Services onOpenConsultationWithService={(srv) => handleOpenConsultation(srv)} />

        {/* PROJECTS PORTFOLIO SECTION */}
        <Portfolio />

        {/* WHY CHOOSE US CARD BOARD */}
        <WhyChooseUs />

        {/* FIVE-STEP PROCESS FLOW TIMELINE */}
        <Process />

        {/* TESTIMONIALS & REVIEWS RATINGS BOARD */}
        <Testimonials />

        {/* CONTACT INFORMATION FORM & MAP BOARD */}
        <Contact
          onFormSubmitSuccess={handleFormSubmitSuccess}
          selectedServicePreset={servicePreset}
        />

      </main>

      {/* PREMIUM LEGAL & REACH FOOTER */}
      <Footer onNewsletterSuccess={handleNewsletterSuccess} />

      {/* MULTISTEP SCHEDULING WIZARD MODAL */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        selectedServicePreset={servicePreset}
        onBookingSuccess={handleBookingSuccess}
      />

      {/* FLOATING ABSOLUTE ALERT NOTIFICATION TOAST WRAPPER */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3.5 max-w-sm w-full px-4 sm:px-0 pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              className="bg-brand-charcoal border border-brand-gold/30 rounded-xl p-4 shadow-xl text-brand-ivory flex items-start gap-3 pointer-events-auto"
              id={`toast-alert-${toast.id}`}
            >
              {toast.type === 'success' ? (
                <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5 animate-bounce" />
              ) : (
                <Info className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
              )}
              <div className="flex-1 space-y-0.5">
                <p className="text-xs font-sans leading-relaxed text-brand-ivory/90">
                  {toast.message}
                </p>
              </div>
              <button
                onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
                className="text-white/40 hover:text-white transition-colors shrink-0 p-0.5"
                aria-label="Dismiss Toast Alert"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

    </div>
  );
}

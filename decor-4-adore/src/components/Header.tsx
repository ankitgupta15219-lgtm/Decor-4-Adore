import { useState, useEffect } from 'react';
import { Menu, X, Phone, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  onOpenConsultation: () => void;
}

export default function Header({ onOpenConsultation }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Track active section for navigation highlighting
      const sections = ['home', 'about', 'services', 'portfolio', 'process', 'why-us', 'testimonials', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Our Process', href: '#process' },
    { label: 'Why Choose Us', href: '#why-us' },
    { label: 'Reviews', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-brand-charcoal/90 backdrop-blur-md shadow-lg border-b border-white/5 py-4'
            : 'bg-transparent py-6'
        }`}
        id="app-header"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Elegant Brand Logo */}
            <a href="#home" className="flex items-center space-x-2 group focus:outline-none">
              <span className="p-1.5 bg-brand-gold/10 rounded-lg border border-brand-gold/30 group-hover:bg-brand-gold/20 transition-all">
                <Sparkles className="w-5 h-5 text-brand-gold" />
              </span>
              <div>
                <span className={`font-serif text-xl sm:text-2xl font-bold tracking-wider uppercase transition-colors ${
                  isScrolled ? 'text-brand-ivory' : 'text-brand-charcoal'
                }`}>
                  Decor <span className="text-brand-gold font-light">4</span> Adore
                </span>
                <span className="block text-[8px] uppercase tracking-[0.25em] text-brand-gold/80 -mt-1 font-sans">
                  Luxury Interiors • Patna
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`text-sm tracking-wide font-medium relative py-1 transition-colors hover:text-brand-gold ${
                    activeSection === item.href.slice(1)
                      ? 'text-brand-gold font-semibold'
                      : isScrolled
                      ? 'text-brand-ivory/80'
                      : 'text-brand-charcoal/80'
                  }`}
                >
                  {item.label}
                  {activeSection === item.href.slice(1) && (
                    <motion.span
                      layoutId="activeUnderline"
                      className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-gold"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </a>
              ))}
            </nav>

            {/* Header Actions */}
            <div className="hidden sm:flex items-center space-x-6">
              <a
                href="tel:07541822342"
                className={`flex items-center space-x-2 text-sm font-medium transition-colors hover:text-brand-gold ${
                  isScrolled ? 'text-brand-ivory/90' : 'text-brand-charcoal/90'
                }`}
              >
                <Phone className="w-4 h-4 text-brand-gold animate-pulse" />
                <span>075418 22342</span>
              </a>
              <button
                onClick={onOpenConsultation}
                className="bg-brand-gold hover:bg-brand-gold-hover text-brand-charcoal hover:text-brand-ivory px-5 py-2.5 rounded-lg text-sm font-semibold tracking-wide shadow-md hover:shadow-lg transition-all duration-300 uppercase transform hover:-translate-y-0.5"
                id="btn-book-header"
              >
                Book Consultation
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center space-x-4">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`p-2 rounded-lg border focus:outline-none transition-colors ${
                  isScrolled
                    ? 'border-white/10 text-brand-ivory hover:bg-white/5'
                    : 'border-brand-charcoal/10 text-brand-charcoal hover:bg-brand-charcoal/5'
                }`}
                aria-label="Toggle Menu"
                id="btn-mobile-toggle"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-brand-charcoal/80 backdrop-blur-sm z-50 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
            id="mobile-drawer-overlay"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 h-full w-full max-w-sm bg-brand-charcoal text-brand-ivory p-6 shadow-2xl flex flex-col justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/5 pb-6 mb-8">
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-6 h-6 text-brand-gold" />
                    <div>
                      <span className="font-serif text-xl font-bold tracking-wider uppercase text-brand-ivory">
                        Decor <span className="text-brand-gold font-light">4</span> Adore
                      </span>
                      <span className="block text-[8px] uppercase tracking-[0.25em] text-brand-gold/80 -mt-1 font-sans">
                        Luxury Interiors
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-1.5 rounded-lg border border-white/10 hover:bg-white/5 text-brand-ivory"
                    id="btn-close-drawer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex flex-col space-y-4">
                  {navItems.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`text-lg font-medium tracking-wide py-2 border-b border-white/5 transition-colors ${
                        activeSection === item.href.slice(1)
                          ? 'text-brand-gold'
                          : 'text-brand-ivory/80 hover:text-brand-gold'
                      }`}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/5 pt-6 space-y-6">
                <a
                  href="tel:07541822342"
                  className="flex items-center space-x-3 text-brand-ivory/90 hover:text-brand-gold transition-colors py-1"
                >
                  <span className="p-2 bg-brand-gold/10 rounded-lg">
                    <Phone className="w-5 h-5 text-brand-gold" />
                  </span>
                  <div>
                    <p className="text-xs text-brand-gold font-semibold uppercase tracking-wider">Call Our Studio</p>
                    <p className="text-base font-semibold">075418 22342</p>
                  </div>
                </a>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenConsultation();
                  }}
                  className="w-full bg-brand-gold hover:bg-brand-gold-hover text-brand-charcoal hover:text-brand-ivory py-4 rounded-xl text-sm font-bold tracking-wider uppercase transition-colors shadow-lg"
                  id="btn-book-drawer"
                >
                  Book Free Consultation
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

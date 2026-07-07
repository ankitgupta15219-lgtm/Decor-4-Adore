import { useState } from 'react';
import { Sparkles, Check, HelpCircle, Layers, Sliders } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function About() {
  const [activeTab, setActiveTab] = useState<'story' | 'philosophy' | 'execution'>('story');

  const tabsContent = {
    story: {
      title: 'Elevating Patna’s Architectural Standard',
      description:
        'Decor 4 Adore was founded with a singular, high-end goal: to bridge the gap between traditional craftsmanship and global interior concepts in Patna. Our journey began at Dumrao Palace, Fraser Road, and has blossomed into a full-service design studio trusted by over 200 luxury homeowners.',
      highlights: [
        'Central showroom and design lounge at Fraser Road',
        'Over 5 years of transforming Patna apartments & villas',
        'In-house team of premium carpenters and design consultants',
        'Deep local relationships ensuring hassle-free municipal coordination',
      ],
    },
    philosophy: {
      title: 'Aesthetic Sophistication Meets Spatial Logic',
      description:
        'We believe that a space should never sacrifice function for form, nor compromise beauty for utility. Our designs optimize cross-ventilation, natural daylight, and daily movement. Each line, texture, and light source is chosen intentionally to reflect your personality.',
      highlights: [
        'Vastu-optimized layout planning upon request',
        'Scientific color psychology for sleep and focus areas',
        'Intelligent multi-tier lighting (Task, Accent, Ambient)',
        'Strategic utilization of negative space for serene living',
      ],
    },
    execution: {
      title: 'Uncompromising Quality and Hotel-Grade Finish',
      description:
        'A great design is only as good as its final installation. We are passionate about raw material integrity. We source ISO-certified waterproof ply, original German Hettich and Blum fittings, and premium Italian quartz to guarantee your interiors stay pristine for decades.',
      highlights: [
        'Strict 120-point quality checks during installation',
        'Precision edge-banding and laser-cut modular joints',
        'Premium zero-VOC chemical treatments and premium paints',
        '5-year structural warranty on modular woodworks',
      ],
    },
  };

  const stats = [
    { value: '225+', label: 'Verified Reviews', description: 'With 4.6★ overall satisfaction' },
    { value: '150+', label: 'Spaces Completed', description: 'From luxury flats to duplexes' },
    { value: '100%', label: 'Bespoke Layouts', description: 'Tailor-made, never duplicated' },
    { value: '5 Yr', label: 'Solid Warranty', description: 'On premium modular fittings' },
  ];

  return (
    <section id="about" className="py-24 bg-brand-beige/30 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[30%] h-[50%] rounded-full bg-brand-gold/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* About Left: Beautiful Dual Image Collage */}
          <div className="lg:col-span-5 relative">
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-8">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="rounded-2xl overflow-hidden shadow-xl aspect-[3/4] border-2 border-white"
                >
                  <img
                    src="https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&q=80&w=600"
                    alt="Creative interior design drafting"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </div>
              <div className="col-span-4 flex flex-col justify-end">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="rounded-xl overflow-hidden shadow-lg aspect-square border-2 border-white bg-brand-gold p-4 text-brand-charcoal flex flex-col justify-between"
                >
                  <Sparkles className="w-6 h-6" />
                  <p className="font-serif text-sm font-semibold leading-snug">Designing Patna with Love & Pride</p>
                </motion.div>
              </div>
              <div className="col-span-4">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="rounded-xl overflow-hidden shadow-lg aspect-square border-2 border-white"
                >
                  <img
                    src="https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&q=80&w=400"
                    alt="Interior designer examining material boards"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </div>
              <div className="col-span-8">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="rounded-2xl overflow-hidden shadow-xl aspect-[4/3] border-2 border-white"
                >
                  <img
                    src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=600"
                    alt="Living room false ceiling detail"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </div>
            </div>
            
            {/* Absolute background accent line */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border-b-2 border-l-2 border-brand-gold/30 rounded-bl-3xl -z-10" />
          </div>

          {/* About Right: Company Story, Tabs, Philosophy */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-gold block">
                Who We Are
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-brand-charcoal">
                Creative Thinkers. <br />
                <span className="text-brand-gold italic font-light">Flawless Builders.</span>
              </h2>
            </div>

            {/* Premium Selector Tabs */}
            <div className="flex border-b border-brand-charcoal/10 pb-1">
              {(['story', 'philosophy', 'execution'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-3 px-6 text-sm font-semibold tracking-wider uppercase relative transition-colors ${
                    activeTab === tab ? 'text-brand-gold font-bold' : 'text-brand-charcoal/60 hover:text-brand-charcoal'
                  }`}
                  id={`btn-about-tab-${tab}`}
                >
                  {tab === 'story' ? 'Our Story' : tab === 'philosophy' ? 'Philosophy' : 'Execution'}
                  {activeTab === tab && (
                    <motion.div
                      layoutId="activeAboutTab"
                      className="absolute bottom-[-1.5px] left-0 w-full h-[3px] bg-brand-gold"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Tab content display */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <h3 className="text-xl font-serif font-bold text-brand-charcoal">
                  {tabsContent[activeTab].title}
                </h3>
                <p className="text-brand-charcoal-light/80 leading-relaxed text-sm sm:text-base font-sans">
                  {tabsContent[activeTab].description}
                </p>

                {/* Highlights list */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {tabsContent[activeTab].highlights.map((highlight, index) => (
                    <div key={index} className="flex items-start space-x-2.5">
                      <span className="mt-1 p-0.5 bg-brand-gold/15 rounded text-brand-gold">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-xs sm:text-sm text-brand-charcoal/80 font-sans">{highlight}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

          </div>
        </div>

        {/* Stats Row Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-16 mt-16 border-t border-brand-charcoal/10">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center p-6 bg-brand-ivory rounded-xl border border-brand-charcoal/5 shadow-sm hover:shadow-md transition-shadow"
            >
              <p className="font-serif text-3xl sm:text-4xl font-bold text-brand-gold mb-1">{stat.value}</p>
              <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-brand-charcoal mb-2">
                {stat.label}
              </p>
              <p className="text-[11px] text-brand-charcoal/60 leading-relaxed font-sans">{stat.description}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

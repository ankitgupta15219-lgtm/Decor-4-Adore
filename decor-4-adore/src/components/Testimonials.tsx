import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ShieldCheck, Quote, ChevronRight, MessageSquare } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  const [ratingFilter, setRatingFilter] = useState<number | 'All'>('All');

  const filteredReviews = ratingFilter === 'All'
    ? TESTIMONIALS
    : TESTIMONIALS.filter(t => t.rating === ratingFilter);

  // Ratings breakdown metrics
  const ratingBreakdown = [
    { stars: 5, percentage: 84, count: 189 },
    { stars: 4, percentage: 12, count: 27 },
    { stars: 3, percentage: 3, count: 7 },
    { stars: 2, percentage: 1, count: 2 },
    { stars: 1, percentage: 0, count: 0 },
  ];

  return (
    <section id="testimonials" className="py-24 bg-brand-beige/25 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-gold block">
            Client Appreciations
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-brand-charcoal">
            Word from Our Adoring Clients
          </h2>
          <p className="text-brand-charcoal-light/70 text-sm sm:text-base font-sans">
            Hear from our wonderful clients across Patna who experienced the luxury finish, timely delivery, and stress-free execution of Decor 4 Adore.
          </p>
        </div>

        {/* Combined review dashboard section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          
          {/* Dashboard Panel: Rating breakdown and metrics (lg:4 cols) */}
          <div className="lg:col-span-4 bg-brand-ivory rounded-2xl p-8 border border-brand-charcoal/5 shadow-md space-y-6">
            <div className="text-center pb-6 border-b border-brand-charcoal/5">
              <p className="text-[10px] font-bold text-brand-gold uppercase tracking-widest font-sans">Verified Overall Rating</p>
              <div className="flex items-center justify-center space-x-1 mt-2 mb-1">
                <span className="font-serif text-5xl font-black text-brand-charcoal">4.6</span>
                <span className="text-lg text-brand-charcoal/40 font-serif">/ 5</span>
              </div>
              <div className="flex text-brand-gold justify-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-xs text-brand-charcoal-light/70 font-sans">
                Based on <span className="font-bold text-brand-charcoal">225 Verified Reviews</span>
              </p>
            </div>

            {/* Progress breakdown charts */}
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase text-brand-charcoal tracking-wider">Rating Breakdown</p>
              {ratingBreakdown.map((row) => (
                <div
                  key={row.stars}
                  onClick={() => setRatingFilter(ratingFilter === row.stars ? 'All' : row.stars)}
                  className={`flex items-center text-xs space-x-3 cursor-pointer p-1 rounded hover:bg-brand-beige/25 transition-colors ${
                    ratingFilter === row.stars ? 'bg-brand-gold/10 font-bold' : ''
                  }`}
                  title={`Click to filter by ${row.stars} stars`}
                >
                  <span className="w-3 text-right shrink-0">{row.stars}</span>
                  <Star className="w-3.5 h-3.5 text-brand-gold fill-current shrink-0" />
                  
                  {/* Progress bar line */}
                  <div className="flex-1 h-2 bg-brand-charcoal/5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-brand-gold rounded-full"
                      style={{ width: `${row.percentage}%` }}
                    />
                  </div>
                  
                  <span className="w-8 text-right text-brand-charcoal/50 shrink-0">{row.count}</span>
                </div>
              ))}
            </div>

            {/* Quick reset active filter display */}
            {ratingFilter !== 'All' && (
              <button
                onClick={() => setRatingFilter('All')}
                className="w-full text-center text-xs font-bold uppercase tracking-wider text-brand-gold hover:text-brand-charcoal transition-colors border-t border-brand-charcoal/5 pt-4"
                id="btn-reset-review-filter"
              >
                Clear Rating Filter
              </button>
            )}
          </div>

          {/* Testimonial Cards List Grid (lg:8 cols) */}
          <div className="lg:col-span-8">
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredReviews.map((testimonial, idx) => (
                  <motion.div
                    layout
                    key={testimonial.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="bg-brand-ivory rounded-2xl p-6 border border-brand-charcoal/5 shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between"
                    id={`card-testimonial-${testimonial.id}`}
                  >
                    {/* Double quotation aesthetic ornament */}
                    <Quote className="absolute top-4 right-4 w-10 h-10 text-brand-gold/10 rotate-180 pointer-events-none" />

                    <div className="space-y-4">
                      {/* Rating stars row */}
                      <div className="flex text-brand-gold">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 fill-current ${
                              i < testimonial.rating ? 'text-brand-gold' : 'text-brand-charcoal/10'
                            }`}
                          />
                        ))}
                      </div>

                      {/* Review actual text content */}
                      <p className="text-xs sm:text-sm text-brand-charcoal-light/85 font-sans leading-relaxed italic">
                        "{testimonial.review}"
                      </p>
                    </div>

                    {/* Author profile card details */}
                    <div className="flex items-center space-x-3.5 pt-6 border-t border-brand-charcoal/5 mt-6">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-11 h-11 rounded-full object-cover border border-brand-gold/20 shadow-sm"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <div className="flex items-center space-x-1.5">
                          <h4 className="font-serif text-sm font-bold text-brand-charcoal">
                            {testimonial.name}
                          </h4>
                          {testimonial.verified && (
                            <ShieldCheck className="w-4 h-4 text-brand-sage" title="Verified Customer" />
                          )}
                        </div>
                        <p className="text-[11px] text-brand-charcoal/65 font-sans">
                          {testimonial.role} • {testimonial.date}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Empty state when rating has no items */}
            {filteredReviews.length === 0 && (
              <div className="text-center py-16 bg-brand-ivory rounded-2xl border border-brand-charcoal/5">
                <MessageSquare className="w-10 h-10 text-brand-charcoal/20 mx-auto mb-3" />
                <p className="text-brand-charcoal/60 text-sm font-sans">No reviews found matching this filter.</p>
                <button
                  onClick={() => setRatingFilter('All')}
                  className="mt-4 text-xs font-bold text-brand-gold uppercase tracking-wider"
                >
                  View All Reviews
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}

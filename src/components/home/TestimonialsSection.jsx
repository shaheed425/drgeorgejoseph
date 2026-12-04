import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote, ShieldCheck } from 'lucide-react';
import { CardGridSkeleton } from '../common/SectionState';

const getInitials = (name = '') => {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return (parts[0]?.[0] || 'P').toUpperCase();
};

const getRelativeOffset = (index, activeIndex, count) => {
  let diff = index - activeIndex;
  if (diff > count / 2) diff -= count;
  if (diff < -count / 2) diff += count;
  return diff;
};

export const TestimonialsSection = ({ testimonials = [], isLoading = false }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const count = testimonials?.length || 0;

  useEffect(() => {
    if (count <= 1 || isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 4500);
    return () => clearInterval(timer);
  }, [count, isPaused]);

  if (isLoading) {
    return (
      <section className="py-12 sm:py-16 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-brand-navy tracking-tight">
              Patient Journeys & Reflections
            </h2>
            <div className="w-16 h-1 bg-brand-teal rounded-full mx-auto mt-3.5" />
          </div>
          <CardGridSkeleton count={3} colsClass="grid-cols-1 lg:grid-cols-3" heightClass="h-[310px]" />
        </div>
      </section>
    );
  }

  if (!testimonials || count === 0) {
    return null;
  }

  const handleNext = () => setActiveIndex((prev) => (prev + 1) % count);
  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + count) % count);

  return (
    <section
      className="py-12 sm:py-16 bg-white border-t border-slate-100 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-teal-light text-brand-teal-dark text-xs font-bold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Verified Patient Experiences</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-brand-navy tracking-tight">
            Patient Journeys & Reflections
          </h2>
          <div className="w-16 h-1 bg-brand-teal rounded-full mx-auto mt-3.5 mb-3" />
          <p className="text-sm sm:text-base text-brand-muted">
            Voluntary, consent-approved feedback following arthroscopic reconstruction and rehabilitation.
          </p>
        </div>

        {/* Modern Side-Rotation Carousel Stage (Fixed Uniform Card Size) */}
        <div className="relative h-[370px] sm:h-[360px] flex items-center justify-center max-w-6xl mx-auto">
          {testimonials.map((item, idx) => {
            const offset = getRelativeOffset(idx, activeIndex, count);
            const isCenter = offset === 0;
            const isVisible = Math.abs(offset) <= 1;

            // Uniform horizontal spacing & subtle side-rotation only on side cards
            const xOffset = offset * 330;
            const rotateY = isCenter ? 0 : offset * -12;
            const scale = isCenter ? 1 : 0.88;
            const opacity = isCenter ? 1 : isVisible ? 0.85 : 0;
            const zIndex = isCenter ? 30 : isVisible ? 20 : 0;

            return (
              <motion.div
                key={item._id || `${item.patientName}-${idx}`}
                onClick={() => !isCenter && isVisible && setActiveIndex(idx)}
                initial={false}
                animate={{
                  x: xOffset,
                  scale,
                  ...(isCenter ? {} : { rotateY }),
                  opacity,
                  zIndex,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 210,
                  damping: 26,
                  mass: 0.9,
                }}
                style={{
                  pointerEvents: isVisible ? 'auto' : 'none',
                }}
                className={`absolute w-[calc(100%-1rem)] max-w-[380px] sm:w-[390px] ${
                  !isCenter ? 'hidden lg:block cursor-pointer' : 'block'
                }`}
              >
                {/* Fixed-Height Card so all cards are always identical in size */}
                <div
                  className={`relative h-[310px] rounded-3xl px-7 pt-6 pb-12 text-center flex flex-col justify-between transition-colors duration-500 ${
                    isCenter
                      ? 'bg-gradient-to-br from-brand-navy via-brand-navy-dark to-brand-navy-dark text-white shadow-premium border border-white/10'
                      : 'bg-white text-brand-text shadow-card border border-slate-200/90 hover:border-brand-teal/40'
                  }`}
                >
                  {/* Top Quote + Stars */}
                  <div>
                    <div className="flex items-center justify-center gap-3 mb-3">
                      <span
                        className={`h-px w-10 ${
                          isCenter ? 'bg-white/40' : 'bg-brand-teal/40'
                        }`}
                      />
                      <Quote
                        className={`w-5 h-5 ${
                          isCenter ? 'text-white fill-white/20' : 'text-brand-teal fill-brand-teal/15'
                        }`}
                      />
                      <span
                        className={`h-px w-10 ${
                          isCenter ? 'bg-white/40' : 'bg-brand-teal/40'
                        }`}
                      />
                    </div>

                    <div className="flex items-center justify-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < (item.rating || 5)
                              ? isCenter
                                ? 'text-amber-300 fill-amber-300'
                                : 'text-brand-orange fill-brand-orange'
                              : isCenter
                              ? 'text-white/30'
                              : 'text-slate-200'
                          }`}
                        />
                      ))}
                    </div>

                    {/* Review Text (Clamped cleanly for uniform height) */}
                    <p
                      className={`text-sm leading-relaxed line-clamp-4 ${
                        isCenter ? 'text-white/95 font-normal' : 'text-brand-muted'
                      }`}
                    >
                      "{item.testimonialText}"
                    </p>
                  </div>

                  {/* Patient Name & Procedure */}
                  <div className="pt-2">
                    <h4
                      className={`font-heading font-bold text-base tracking-tight truncate ${
                        isCenter ? 'text-white' : 'text-brand-navy'
                      }`}
                    >
                      {item.patientName}
                    </h4>
                    <p
                      className={`text-[11px] font-medium mt-0.5 truncate ${
                        isCenter ? 'text-[#2DD4BF]' : 'text-brand-teal'
                      }`}
                    >
                      {item.procedureOrCondition}
                      {item.date ? ` • ${item.date}` : ''}
                    </p>
                  </div>

                  {/* Overlapping Bottom Avatar / Initials Badge */}
                  <div className="absolute left-1/2 -bottom-7 -translate-x-1/2">
                    <div
                      className={`w-14 h-14 rounded-full border-4 border-white shadow-card flex items-center justify-center font-heading font-extrabold text-sm transition-colors duration-500 ${
                        isCenter
                          ? 'bg-brand-teal text-white'
                          : 'bg-brand-teal-light text-brand-teal-dark'
                      }`}
                    >
                      {getInitials(item.patientName)}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Controls: Arrows & Counter (01 / 03) */}
        {count > 1 && (
          <div className="flex items-center justify-center gap-6 mt-4">
            <button
              onClick={handlePrev}
              className="w-9 h-9 rounded-full border border-slate-200 hover:border-brand-teal text-slate-500 hover:text-brand-teal flex items-center justify-center transition-colors bg-white shadow-subtle"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="text-xs font-heading font-bold tracking-widest text-brand-navy">
              {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>

            <button
              onClick={handleNext}
              className="w-9 h-9 rounded-full border border-slate-200 hover:border-brand-teal text-slate-500 hover:text-brand-teal flex items-center justify-center transition-colors bg-white shadow-subtle"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default TestimonialsSection;


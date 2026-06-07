import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TESTIMONIALS } from "../data";
import { Sparkles, Quote, ArrowLeft, ArrowRight } from "lucide-react";

interface TestimonialsProps {
  onOpenBooking: () => void;
}

export default function Testimonials({ onOpenBooking }: TestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[activeIndex];

  return (
    <section id="results" className="py-24 px-6 md:px-16 lg:px-24 bg-gradient-to-br from-white to-ice-blue scroll-mt-6 text-left overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center" id="testimonials-grid">
          
          {/* Left Side: Images (Aligned beautifully for phone/desktop) */}
          <div className="relative flex gap-4 md:gap-6 justify-center md:justify-start" id="showcase-visuals">
            {/* Deepika's Portrait */}
            <div className="w-1/2 max-w-[280px] h-80 sm:h-96 md:h-[480px] overflow-hidden rounded shadow-xl border border-navy/5">
              <img
                src={TESTIMONIALS[0].image}
                alt={TESTIMONIALS[0].clientName}
                className="w-full h-full object-cover filter brightness-[0.96] hover:scale-105 transition-transform duration-700"
                referreypolicy="no-referrer"
              />
            </div>
            
            {/* Siddharth's Portrait (Offset on desktop/tablet, standard on phone to avoid visual clutter) */}
            <div className="w-1/2 max-w-[280px] h-80 sm:h-96 md:h-[480px] md:translate-y-20 overflow-hidden rounded shadow-xl border border-navy/5">
              <img
                src={TESTIMONIALS[1].image}
                alt={TESTIMONIALS[1].clientName}
                className="w-full h-full object-cover filter brightness-[0.96] hover:scale-105 transition-transform duration-700"
                referreypolicy="no-referrer"
              />
            </div>

            {/* Absolute badge */}
            <div className="absolute top-4 left-4 bg-navy text-white px-3.5 py-2 rounded text-[10px] tracking-widest font-semibold uppercase shadow-lg border border-light-gold/20 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-light-gold animate-pulse" /> Real Transformations
            </div>
          </div>

          {/* Right Side: Text Quote Details */}
          <div className="space-y-6 md:pl-6 lg:pl-12" id="showcase-detail-text">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#B4942B] font-semibold flex items-center gap-1.5 mb-2">
                <Sparkles className="w-3.5 h-3.5 text-light-gold" /> The Shine Standard
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl text-navy leading-tight tracking-tight font-medium">
                A Transformation <br className="sm:block hidden" /> that Inspires.
              </h2>
            </div>

            {/* Testimonials Slider Area with smooth transition */}
            <div className="relative min-h-[300px] flex flex-col justify-between" id="testimonials-fader-box">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <div className="relative pt-6">
                    <Quote className="absolute top-0 left-0 w-12 h-12 text-navy/5 -z-10" />
                    <p className="font-serif text-lg sm:text-xl lg:text-2xl text-navy italic leading-snug font-light">
                      "{current.quote}"
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm sm:text-base text-navy tracking-tight">
                      {current.clientName}
                    </h4>
                    <p className="text-[11px] text-light-gold tracking-widest uppercase font-medium mt-1">
                      Restoration: <span className="text-royal-blue">{current.treatment}</span>
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Slider Toggles */}
              <div className="flex items-center gap-3 pt-6 mt-6 border-t border-navy/15">
                <button
                  onClick={prevTestimonial}
                  className="p-2.5 rounded-full border border-navy/10 hover:border-navy text-navy hover:bg-navy hover:text-white transition-all cursor-pointer"
                  id="testimonial-prev-btn"
                  aria-label="Previous story"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
                <span className="text-xs text-navy/40 font-mono">
                  0{activeIndex + 1} / 0{TESTIMONIALS.length}
                </span>
                <button
                  onClick={nextTestimonial}
                  className="p-2.5 rounded-full border border-navy/10 hover:border-navy text-navy hover:bg-navy hover:text-white transition-all cursor-pointer"
                  id="testimonial-next-btn"
                  aria-label="Next story"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={onOpenBooking}
                className="px-8 py-3.5 bg-navy text-white hover:bg-light-gold hover:text-navy border border-navy hover:border-light-gold rounded text-[11px] font-semibold tracking-widest uppercase transition-all duration-300 shadow hover:shadow-lg cursor-pointer"
                id="testimonial-cta-btn"
              >
                Begin Your Journey
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

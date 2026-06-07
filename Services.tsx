import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SERVICES } from "../data";
import { Service } from "../types";
import { Sparkles, Check, ChevronDown, ChevronUp, Clock, Info } from "lucide-react";

interface ServicesProps {
  onOpenBooking: (serviceName?: string) => void;
}

export default function Services({ onOpenBooking }: ServicesProps) {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);

  const categories = ["All", "Cosmetic", "Surgical", "Therapy", "General"];

  const filteredServices = SERVICES.filter(
    (service) => activeFilter === "All" || service.category === activeFilter
  );

  const toggleExpand = (id: string) => {
    if (expandedCardId === id) {
      setExpandedCardId(null);
    } else {
      setExpandedCardId(id);
    }
  };

  return (
    <section id="services" className="py-24 px-6 md:px-16 lg:px-24 bg-ice-blue/40 scroll-mt-12 text-left">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[10px] uppercase tracking-widest text-[#B4942B] font-semibold flex items-center justify-center gap-1.5 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-light-gold" /> Curated Dental Masterwork
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-navy tracking-tight mb-4">
            Luminescent Treatments
          </h2>
          <p className="text-sm sm:text-base text-navy-light/60 font-light max-w-xl mx-auto">
            Discover a sophisticated array of advanced cosmetic, surgical, and therapeutic services, 
            crafted to elevate your natural aesthetics and oral biomechanics.
          </p>
        </div>

        {/* Category Filters - Highly Touch Friendly for Mobile Phones */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12" id="services-filter-tabs">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveFilter(category);
                setExpandedCardId(null);
              }}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                activeFilter === category
                  ? "bg-navy text-white shadow-md shadow-navy/10"
                  : "bg-white text-navy/70 border border-navy/5 hover:border-navy/20 hover:text-navy"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          id="services-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service: Service, index) => {
              const isExpanded = expandedCardId === service.id;
              
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  key={service.id}
                  className="bg-white rounded overflow-hidden shadow-md hover:shadow-xl border border-navy/5 transition-all duration-300 flex flex-col group relative"
                  id={`service-card-${service.id}`}
                >
                  {/* Main Image Strip with Number Badge */}
                  <div className="relative h-56 overflow-hidden">
                    <div className="absolute top-4 left-4 z-10 w-9 h-9 bg-navy/80 text-light-gold text-xs font-semibold flex items-center justify-center rounded border border-light-gold/20">
                      {service.num}
                    </div>
                    <img
                      src={service.mainImage}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                      referreypolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                  </div>

                  {/* Template-inspired dual horizontal image strip */}
                  <div className="grid grid-cols-2 gap-0.5 h-16 border-y border-navy/10 bg-ice-blue/30 overflow-hidden">
                    <img
                      src={service.stripImages[0]}
                      alt={`${service.title} detail`}
                      className="w-full h-full object-cover filter brightness-90 hover:brightness-100 transition-all duration-300"
                      referreypolicy="no-referrer"
                    />
                    <img
                      src={service.stripImages[1]}
                      alt={`${service.title} outcome`}
                      className="w-full h-full object-cover filter brightness-90 hover:brightness-100 transition-all duration-300"
                      referreypolicy="no-referrer"
                    />
                  </div>

                  {/* Body Info */}
                  <div className="p-6 md:p-8 flex-grow flex flex-col justify-between border-t-4 border-light-gold">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[9px] uppercase tracking-widest font-bold text-light-gold bg-navy/5 px-2.5 py-1 rounded">
                          {service.category}
                        </span>
                        <span className="text-[10px] text-navy/40 font-mono tracking-tighter flex items-center gap-1">
                          <Clock className="w-3 h-3 text-light-gold/80" /> Session: ~1h
                        </span>
                      </div>
                      
                      <h3 className="font-serif text-2xl lg:text-3xl text-navy font-semibold tracking-tight mb-3">
                        {service.title}
                      </h3>
                      
                      <p className="text-navy-light/80 text-xs sm:text-sm font-light leading-relaxed mb-4">
                        {service.shortDesc}
                      </p>
                    </div>

                    {/* Interactive Learn More Panel - Ideal for Phones */}
                    <div className="mt-4 pt-4 border-t border-navy/5">
                      <button
                        onClick={() => toggleExpand(service.id)}
                        className="w-full py-1.5 flex items-center justify-between text-xs text-navy-light font-medium hover:text-light-gold transition-colors"
                        aria-expanded={isExpanded}
                      >
                        <span className="flex items-center gap-1.5">
                          <Info className="w-3.5 h-3.5 text-royal-blue" />
                          {isExpanded ? "Hide benefits and details" : "Show comprehensive details"}
                        </span>
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden mt-3 space-y-3"
                          >
                            <p className="text-xs text-navy-light/90 italic border-l-2 border-light-gold pl-2">
                              {service.longDesc}
                            </p>
                            
                            <div className="space-y-1.5 pt-1">
                              <h5 className="text-[10px] font-bold tracking-widest text-[#B4942B] uppercase">
                                KEY CLINICAL BENEFITS:
                              </h5>
                              {service.benefits.map((benefit, i) => (
                                <div key={i} className="flex items-start gap-2">
                                  <div className="p-0.5 rounded-full bg-light-gold/10 mt-0.5">
                                    <Check className="w-3 h-3 text-light-gold" />
                                  </div>
                                  <span className="text-[11px] text-navy-light/95 leading-normal font-light">
                                    {benefit}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* CTA Reserve button */}
                    <button
                      onClick={() => onOpenBooking(service.title)}
                      className="w-full mt-6 py-3 border border-navy/15 text-navy hover:text-white hover:bg-navy hover:border-navy text-[10px] font-semibold tracking-widest uppercase rounded transition-all duration-300 cursor-pointer text-center"
                    >
                      Book Treatment &rarr;
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic empty/fallback state */}
        {filteredServices.length === 0 && (
          <div className="text-center py-12 bg-white rounded border border-navy/10 mt-6 animate-fade-in">
            <p className="text-navy-light text-sm italic">No specialist treatments currently selected for this filter path.</p>
            <button
              onClick={() => setActiveFilter("All")}
              className="mt-4 px-4 py-2 bg-navy text-white text-xs font-semibold tracking-wider uppercase rounded"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
}

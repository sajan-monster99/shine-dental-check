import { motion } from "motion/react";
import { Sparkles, Compass } from "lucide-react";

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 px-6 md:px-16 lg:px-24 overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center z-0 scale-105 pointer-events-none"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?q=80&w=2070&auto=format&fit=crop')`,
        }}
      />

      {/* Optimized Multi-Device Gradient Mask */}
      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-transparent md:block hidden z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-white/90 md:hidden block z-10 pointer-events-none" />

      {/* Hero content */}
      <div className="w-full max-w-4xl z-20 relative text-left">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-3 py-1 bg-navy/5 rounded-full border border-navy/10 mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-light-gold animate-ping" />
          <span className="text-[9px] uppercase tracking-widest font-semibold text-navy flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-light-gold" /> Curated Aesthetic Sanctuary
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.2 }}
          className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-navy leading-[1.05] tracking-tight font-medium mb-6"
          id="hero-heading"
        >
          The Artistry <br className="sm:block hidden" />
          <span className="text-royal-blue italic">of Curated</span> Smiles
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.4 }}
          className="text-base sm:text-lg text-navy-light/80 max-w-xl font-light leading-relaxed mb-8"
          id="hero-paragraph"
        >
          Welcome to a sanctuary of oral wellness and design. Shine Dental merges
          elite architectural aesthetics with pioneering dental technology to create
          an experience that transcends traditional clinic care. Located in Kathmandu.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          id="hero-actions"
        >
          <button
            onClick={() => onOpenBooking()}
            className="px-8 py-4 bg-navy text-white hover:bg-light-gold hover:text-navy border border-navy hover:border-light-gold rounded text-xs font-semibold tracking-widest uppercase transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl text-center cursor-pointer"
            id="hero-primary-cta"
          >
            Schedule Private Consultation
          </button>
          
          <a
            href="#services"
            className="group flex items-center justify-center gap-2.5 px-6 py-4 border border-navy/15 hover:border-navy text-navy text-xs font-semibold tracking-widest uppercase rounded transition-all duration-300 text-center"
            id="hero-secondary-cta"
          >
            <Compass className="w-4 h-4 text-light-gold group-hover:rotate-45 transition-transform" /> Explore Treatments
          </a>
        </motion.div>

        {/* Dynamic bottom highlights for phones */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 1.0 }}
          className="mt-16 grid grid-cols-3 gap-4 xl:gap-8 border-t border-navy/10 pt-8 max-w-lg"
          id="hero-metrics"
        >
          <div>
            <p className="font-serif text-2xl font-semibold text-navy">100%</p>
            <p className="text-[10px] text-navy-light/60 tracking-wider uppercase font-medium mt-1">Bespoke Design</p>
          </div>
          <div>
            <p className="font-serif text-2xl font-semibold text-navy">0.1mm</p>
            <p className="text-[10px] text-navy-light/60 tracking-wider uppercase font-medium mt-1">AI Guided accuracy</p>
          </div>
          <div>
            <p className="font-serif text-2xl font-semibold text-navy">5★</p>
            <p className="text-[10px] text-navy-light/60 tracking-wider uppercase font-medium mt-1">VVIP Treatment</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

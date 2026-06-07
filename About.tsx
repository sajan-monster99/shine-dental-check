import { motion } from "motion/react";
import { Sparkles, Trophy, Heart } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-16 lg:px-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        
        {/* Left Side: Copy */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-left"
          id="about-content"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="h-px w-8 bg-light-gold" />
            <p className="text-[11px] font-semibold text-light-gold uppercase tracking-widest">
              The Philosophy
            </p>
          </div>
          
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-navy leading-none mb-6 tracking-tight">
            Luxury,<br />Recalibrated.
          </h2>
          
          <div className="w-12 h-0.5 bg-light-gold mb-8" />
          
          <p className="text-navy-light/80 font-light leading-relaxed mb-6 text-sm sm:text-base">
            We abandoned the cold, clinical anxiety of traditional waiting rooms. At Shine Dental, 
            your wellness journey begins in a tranquil, sensory-focused lounge environment designed to 
            put your mind at absolute ease. High architecture meets premium relaxation.
          </p>
          
          <p className="text-navy-light/80 font-light leading-relaxed mb-8 text-sm sm:text-base">
            Backed by a world-class restorative clinical team, elite diagnostic mapping instruments, 
            and customized care plans. We treat every visitor as an esteemed private client—guaranteeing 
            absolute confidentiality, unparalleled dental comfort, and luminescent outcomes.
          </p>

          {/* Quick core values list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="about-features">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-ice-blue rounded mt-0.5">
                <Heart className="w-4 h-4 text-royal-blue" />
              </div>
              <div>
                <h4 className="font-serif text-base font-semibold text-navy">Patient Sanctuary</h4>
                <p className="text-xs text-navy-light/60 mt-0.5">Custom noise-canceling headsets & calming aromatherapies.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="p-2 bg-ice-blue rounded mt-0.5">
                <Trophy className="w-4 h-4 text-royal-blue" />
              </div>
              <div>
                <h4 className="font-serif text-base font-semibold text-navy">Master Ceramists</h4>
                <p className="text-xs text-navy-light/60 mt-0.5">Veneers designed by hand to match facial proportions.</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Visual Image */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex-1 w-full"
          id="about-visual"
        >
          <div className="relative group rounded overflow-hidden max-h-[600px] shadow-2xl border border-navy/5">
            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2068&auto=format&fit=crop"
              alt="Luxury Patient Consultation Lounge Setup"
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              id="about-image"
            />
            {/* Ambient gold corner highlight */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-light-gold/20 to-transparent pointer-events-none" />
            <div className="absolute bottom-6 left-6 bg-navy text-white px-5 py-4 rounded shadow-lg hidden sm:block">
              <p className="font-serif text-base text-light-gold font-normal">Sajan Parajuli</p>
              <p className="text-[9px] tracking-widest uppercase text-white/60 mt-0.5">Master Clinic Director</p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

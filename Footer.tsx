import { Compass, Mail, Phone, MapPin, ShieldAlert, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-navy text-white/70 py-16 px-6 md:px-16 lg:px-24 border-t border-light-gold/10 text-left">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12" id="footer-links-grid">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-4" id="footer-brand-col">
            <h3 
              onClick={scrollToTop}
              className="font-serif text-3xl font-medium tracking-[2px] uppercase text-white cursor-pointer hover:text-light-gold transition-colors block"
            >
              Shine
            </h3>
            <p className="text-white/60 font-light text-xs sm:text-sm leading-relaxed">
              Kathmandu's premier sanctuary for oral wellness and aesthetic mastery. 
              Curated precision for the discerning individual who demands clinical and aesthetic excellence.
            </p>
          </div>

          {/* Col 2: High level address links */}
          <div className="space-y-4" id="footer-contact-col">
            <h4 className="text-[11px] font-bold tracking-widest text-white uppercase">
              Sanctuary Access
            </h4>
            <ul className="space-y-3 text-xs font-light text-white/70">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-light-gold shrink-0 mt-0.5" />
                <span>Boudha Pipalbot, Kathmandu, Nepal</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-light-gold shrink-0" />
                <span className="font-semibold text-white">+977 9741875307</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-light-gold shrink-0" />
                <span>inquiry@shinedental.com.np</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Navigation helpers */}
          <div className="space-y-4" id="footer-links-col">
            <h4 className="text-[11px] font-bold tracking-widest text-white uppercase">
              Internal Links
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs font-light text-white/60">
              <a href="#home" className="hover:text-light-gold transition-colors duration-200">Home</a>
              <a href="#about" className="hover:text-light-gold transition-colors duration-200">Philosophy</a>
              <a href="#services" className="hover:text-light-gold transition-colors duration-200">Treatments</a>
              <a href="#gallery" className="hover:text-light-gold transition-colors duration-200">Clinic</a>
              <a href="#results" className="hover:text-light-gold transition-colors duration-200">Showcase</a>
              <a href="#location" className="hover:text-light-gold transition-colors duration-200">Location</a>
            </div>
          </div>

          {/* Col 4: Quality Standard badge */}
          <div className="space-y-4" id="footer-standard-col">
            <h4 className="text-[11px] font-bold tracking-widest text-white uppercase">
              Standard
            </h4>
            <div className="p-4 bg-navy-light rounded border border-light-gold/10 space-y-2">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-light-gold" />
                <span className="text-[10px] uppercase tracking-widest text-white font-bold">VIP ACCREDITATION</span>
              </div>
              <p className="text-[10px] text-white/50 leading-relaxed font-light">
                Shine Dental maintains strict WHO-grade biological sterilization standards, state-of-the-art diagnostics, and bespoke aesthetic dental mastery.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Sajan Parajuli signature & Legal rights */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-[11px] font-light text-white/40">
          <div>
            <p>© {currentYear} Shine Aesthetics. All rights reserved.</p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-white/50" id="designer-credit-container">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-light-gold fill-light-gold" />
            <span>by</span>
            <span className="font-serif tracking-wide text-white underline decoration-light-gold decoration-1 underline-offset-4">
              Sajan Parajuli
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

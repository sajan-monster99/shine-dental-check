import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  onOpenBooking: (serviceName?: string) => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of compressed nav
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-40 transition-all duration-500">
      <div
        className={`w-full transition-all duration-500 px-6 md:px-16 lg:px-24 flex items-center justify-between ${
          isScrolled
            ? "py-4 bg-white/95 backdrop-blur-md shadow-lg border-b border-navy/5"
            : "py-6 bg-white/70 md:bg-white/40 backdrop-blur-sm"
        }`}
        id="navbar-container"
      >
        {/* Logo */}
        <div
          onClick={() => scrollToSection("home")}
          className="font-serif text-2xl md:text-3xl tracking-[3px] uppercase font-medium text-navy cursor-pointer hover:opacity-80 transition-opacity"
          id="navbar-logo"
        >
          Shine
        </div>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-10" id="desktop-nav">
          <button
            onClick={() => scrollToSection("home")}
            className="text-[11px] font-medium tracking-widest text-navy uppercase hover:text-light-gold transition-colors duration-200 cursor-pointer"
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection("about")}
            className="text-[11px] font-medium tracking-widest text-navy uppercase hover:text-light-gold transition-colors duration-200 cursor-pointer"
          >
            Philosophy
          </button>
          <button
            onClick={() => scrollToSection("services")}
            className="text-[11px] font-medium tracking-widest text-navy uppercase hover:text-light-gold transition-colors duration-200 cursor-pointer"
          >
            Treatments
          </button>
          <button
            onClick={() => scrollToSection("gallery")}
            className="text-[11px] font-medium tracking-widest text-navy uppercase hover:text-light-gold transition-colors duration-200 cursor-pointer"
          >
            Clinic
          </button>
          <button
            onClick={() => scrollToSection("results")}
            className="text-[11px] font-medium tracking-widest text-navy uppercase hover:text-light-gold transition-colors duration-200 cursor-pointer"
          >
            Showcase
          </button>
          <button
            onClick={() => scrollToSection("location")}
            className="text-[11px] font-medium tracking-widest text-navy uppercase hover:text-light-gold transition-colors duration-200 cursor-pointer"
          >
            Location
          </button>
        </nav>

        {/* Right Call To Action (Desktop) */}
        <div className="hidden lg:block">
          <button
            onClick={() => onOpenBooking()}
            className="px-6 py-2.5 text-[10px] font-semibold tracking-widest uppercase border border-navy text-white bg-navy hover:bg-transparent hover:text-navy transition-all duration-300 rounded cursor-pointer"
            id="nav-consultation-btn"
          >
            Reserve VIP Space
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="lg:hidden flex items-center gap-4">
          <button
            onClick={() => onOpenBooking()}
            className="px-4 py-2 text-[9px] font-semibold tracking-widest uppercase bg-navy text-white rounded border border-navy hover:opacity-90 active:scale-95 transition-all"
            id="nav-mobile-reserve-btn"
          >
            Reserve
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-1.5 text-navy hover:text-light-gold transition-colors duration-200"
            id="mobile-menu-toggle"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer (Smooth overlay) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-[65px] left-0 w-full bg-white shadow-2xl border-b border-navy/5 lg:hidden z-30"
            id="mobile-navigation-menu"
          >
            <div className="flex flex-col p-6 space-y-4 font-sans text-center">
              <button
                onClick={() => scrollToSection("home")}
                className="py-3 text-[12px] font-medium tracking-widest text-navy uppercase border-b border-ice-blue/60 hover:text-light-gold transition-colors duration-200 cursor-pointer"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="py-3 text-[12px] font-medium tracking-widest text-navy uppercase border-b border-ice-blue/60 hover:text-light-gold transition-colors duration-200 cursor-pointer"
              >
                Philosophy
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="py-3 text-[12px] font-medium tracking-widest text-navy uppercase border-b border-ice-blue/60 hover:text-light-gold transition-colors duration-200 cursor-pointer"
              >
                Treatments
              </button>
              <button
                onClick={() => scrollToSection("gallery")}
                className="py-3 text-[12px] font-medium tracking-widest text-navy uppercase border-b border-ice-blue/60 hover:text-light-gold transition-colors duration-200 cursor-pointer"
              >
                Clinic Gallery
              </button>
              <button
                onClick={() => scrollToSection("results")}
                className="py-3 text-[12px] font-medium tracking-widest text-navy uppercase border-b border-ice-blue/60 hover:text-light-gold transition-colors duration-200 cursor-pointer"
              >
                VVIP Showcase
              </button>
              <button
                onClick={() => scrollToSection("location")}
                className="py-3 text-[12px] font-medium tracking-widest text-navy uppercase hover:text-light-gold transition-colors duration-200 cursor-pointer"
              >
                Location & Map
              </button>

              <div className="pt-2">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full py-3.5 bg-navy hover:bg-light-gold text-white text-[11px] font-semibold tracking-widest uppercase transition-all duration-200 rounded flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  Consult via WhatsApp <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

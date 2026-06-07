/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Location from "./components/Location";
import Footer from "./components/Footer";
import BookingModal from "./components/BookingModal";
import { Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [isLoaderActive, setIsLoaderActive] = useState(true);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("General Consultation");

  useEffect(() => {
    // 1.5s premium preloader timer
    const timer = setTimeout(() => {
      setIsLoaderActive(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const openBooking = (treatmentName?: string) => {
    if (treatmentName) {
      setSelectedService(treatmentName);
    } else {
      setSelectedService("General Consultation");
    }
    setIsBookingOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-white" id="main-application-wrapper">
      
      {/* Brand Preloader */}
      <AnimatePresence>
        {isLoaderActive && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 bg-white z-[9999] flex flex-col items-center justify-center text-center"
            id="brand-preloader"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.0, ease: "easeOut" }}
              className="flex flex-col items-center gap-4"
            >
              <h1 className="font-serif text-5xl md:text-6xl text-navy tracking-[6px] uppercase font-light">
                SHINE
              </h1>
              <div className="h-0.5 w-12 bg-light-gold animate-pulse" />
              <p className="text-[10px] text-navy-light/40 tracking-widest uppercase font-medium mt-1 inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-light-gold animate-spin" style={{ animationDuration: "3s" }} /> 
                Aesthetic Dental Sanctuary
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Page Layout */}
      {!isLoaderActive && (
        <div className="animate-fade-in">
          {/* Glass Navigation Header */}
          <Navbar onOpenBooking={openBooking} />

          {/* Luxury Hero Banner */}
          <Hero onOpenBooking={openBooking} />

          {/* Philosophy Split Segment */}
          <About />

          {/* Treatments / Services Catalog Grid */}
          <Services onOpenBooking={openBooking} />

          {/* Bento Clinic Gallery */}
          <Gallery />

          {/* Testimonials Showcase Slider */}
          <Testimonials onOpenBooking={openBooking} />

          {/* Interactive Map & Coordinates / Address Details */}
          <Location />

          {/* Footer Accreditation & Sajan Parajuli signature */}
          <Footer />

          {/* WhatsApp Booking Dialog */}
          <BookingModal
            isOpen={isBookingOpen}
            onClose={() => setIsBookingOpen(false)}
            initialService={selectedService}
          />
        </div>
      )}
    </div>
  );
}


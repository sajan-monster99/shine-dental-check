import { MapPin, Phone, Mail, Calendar, Navigation, Copy, Check } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";

export default function Location() {
  const [copied, setCopied] = useState(false);
  const coords = "27.720802, 85.365745";

  const copyHeading = () => {
    navigator.clipboard.writeText("Boudha Pipalbot, Kathmandu, Nepal");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const openInMaps = () => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${coords}`;
    window.open(url, "_blank");
  };

  return (
    <section id="location" className="py-24 px-6 md:px-16 lg:px-24 bg-ice-blue/30 text-left relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-stretch" id="location-grid">
          
          {/* Card 1: Visit detail */}
          <div className="bg-white p-8 md:p-10 rounded border border-navy/5 shadow-md flex flex-col justify-between" id="location-address-box">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#B4942B] font-semibold block mb-2">
                Visit Our Sanctuary
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-navy tracking-tight mb-6">
                Boudha Pipalbot, <br />Kathmandu
              </h2>
              
              <div className="space-y-6 pt-2">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-ice-blue rounded text-royal-blue mt-0.5">
                    <MapPin className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs uppercase tracking-wider text-navy/40">Address</h4>
                    <p className="text-sm font-light text-navy-light/90 mt-1">
                      Main Highway, Boudha Pipalbot, Kathmandu 44600, Nepal
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-ice-blue rounded text-royal-blue mt-0.5">
                    <Phone className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs uppercase tracking-wider text-navy/40">Priority WhatsApp</h4>
                    <p className="text-sm font-semibold text-royal-blue mt-1 hover:underline">
                      <a href="tel:+9779741875307">+977 9741875307</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-ice-blue rounded text-royal-blue mt-0.5">
                    <Mail className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs uppercase tracking-wider text-navy/40">Inquiries Email</h4>
                    <p className="text-sm font-light text-navy-light/90 mt-1">
                      inquiry@shinedental.com.np
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions for Mobile Phones */}
            <div className="flex gap-3 pt-8 mt-8 border-t border-navy/10">
              <button
                onClick={openInMaps}
                className="flex-1 py-3 bg-navy text-white hover:bg-royal-blue text-[10px] font-semibold tracking-widest uppercase rounded flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95 shadow"
                id="location-directions-btn"
              >
                <Navigation className="w-3.5 h-3.5 text-light-gold" /> Navigate Map
              </button>
              <button
                onClick={copyHeading}
                className="px-4 py-3 border border-navy/15 hover:border-navy text-navy rounded flex items-center justify-center gap-1.5 cursor-pointer transition-all active:scale-95"
                title="Copy Address"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5 text-navy-light" />}
              </button>
            </div>
          </div>

          {/* Card 2: Clinic Hours */}
          <div className="bg-white p-8 md:p-10 rounded border border-navy/5 shadow-md flex flex-col justify-between" id="location-hours-box">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#B4942B] font-semibold block mb-2">
                Consultation Timings
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-navy tracking-tight mb-6">
                Premium Availability
              </h2>

              <div className="space-y-4 pt-2 divide-y divide-navy/5">
                <div className="flex items-center justify-between pb-3">
                  <span className="text-xs font-semibold text-navy/60 uppercase tracking-wider">Sunday - Friday</span>
                  <span className="text-sm font-medium text-navy">9:00 AM – 7:00 PM</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-xs font-semibold text-navy/60 uppercase tracking-wider">Saturdays</span>
                  <span className="text-xs font-semibold text-light-gold uppercase bg-navy/5 px-2.5 py-1 rounded">Emergency Only</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-xs font-semibold text-navy/60 uppercase tracking-wider">VVIP Consultations</span>
                  <span className="text-sm font-light text-navy-light/95 italic">Prior reservation required</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-ice-blue/80 rounded border border-light-gold/20 flex gap-3 text-left">
              <Calendar className="w-5 h-5 text-light-gold shrink-0 mt-0.5" />
              <p className="text-[11px] text-navy-light/90 leading-relaxed font-light">
                Our clinic values your time. Scheduled private sessions guarantee zero lobby waiting delays. Feel free to message ahead.
              </p>
            </div>
          </div>

          {/* Map Frame Container: Beautiful mapping */}
          <div className="relative overflow-hidden rounded border border-navy/5 shadow-md min-h-[300px]" id="iframe-map-box">
            <iframe
              src="https://maps.google.com/maps?q=27.720801955568515,85.36574490520692&hl=en&z=17&output=embed"
              className="absolute inset-0 w-full h-full border-0 filter contrast-105 saturate-[0.9]"
              allowFullScreen={true}
              loading="lazy"
              title="Shine Dental Clinic Location on Google Maps"
              referreypolicy="no-referrer"
            />
          </div>

        </div>
      </div>
    </section>
  );
}

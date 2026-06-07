import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Calendar, Clock, Sparkles, MessageSquare } from "lucide-react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export default function BookingModal({ isOpen, onClose, initialService = "General Consultation" }: BookingModalProps) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [service, setService] = useState(initialService);
  const [note, setNote] = useState("");

  React.useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const phone = "9779741875307";
    const formattedMessage = `Hello Shine Dental. I would like to reserve a VIP consultation.\n\n*Preferred Date:* ${date}\n*Preferred Time:* ${time}\n*Treatment Interest:* ${service}${note.trim() ? `\n*Additional Requests:* ${note}` : ''}\n\nPlease confirm availability.`;
    
    const encodedMessage = encodeURIComponent(formattedMessage);
    const whatsappUrl = `https://wa.me/${phone}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, "_blank");
    onClose();
    
    // Reset fields
    setDate("");
    setTime("");
    setService("General Consultation");
    setNote("");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-navy/80 backup-blur-sm backdrop-blur-md"
            id="modal-backdrop"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.95, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-lg overflow-hidden rounded-md bg-white p-6 shadow-2xl md:p-8 z-10 border border-light-gold/20"
            id="booking-form-container"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-light-gold font-semibold flex items-center gap-1.5 mb-1">
                  <Sparkles className="w-3 h-3" /> VIP Reservation
                </span>
                <h3 className="font-serif text-3xl md:text-4xl text-navy tracking-tight font-medium">
                  Curate Your Smile
                </h3>
              </div>
              <button
                onClick={onClose}
                className="rounded-full p-1.5 text-navy-light/60 hover:text-navy hover:bg-ice-blue transition-colors duration-200"
                aria-label="Close dialog"
                id="close-modal-btn"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5" id="booking-form">
              <div>
                <label className="block text-[11px] font-semibold text-navy uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-light-gold" /> Preferred Date
                </label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-3 bg-ice-blue/40 border border-navy/10 rounded focus:border-light-gold focus:bg-white focus:outline-none transition-all duration-200 text-sm font-medium"
                  id="booking-date"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-navy uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-light-gold" /> Preferred Time
                </label>
                <input
                  type="time"
                  required
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full px-4 py-3 bg-ice-blue/40 border border-navy/10 rounded focus:border-light-gold focus:bg-white focus:outline-none transition-all duration-200 text-sm font-medium"
                  id="booking-time"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-navy uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-light-gold" /> Treatment Interest
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-4 py-3 bg-ice-blue/40 border border-navy/10 rounded focus:border-light-gold focus:bg-white focus:outline-none transition-all duration-200 text-sm font-medium appearance-none"
                  id="booking-treatment"
                >
                  <option value="General Consultation">General Consultation</option>
                  <option value="Bespoke Veneers">Bespoke Veneers</option>
                  <option value="Guided Implants">Guided Implants</option>
                  <option value="Laser Brightening">Laser Brightening</option>
                  <option value="Invisalign Aligners">Invisalign Aligners</option>
                  <option value="Microscope Therapy">Microscope Therapy</option>
                  <option value="Luxury Oral Spa">Luxury Oral Spa</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-navy uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-light-gold" /> Custom Note (Optional)
                </label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Specify any sensitivity, questions or aesthetic requests..."
                  rows={3}
                  className="w-full px-4 py-3 bg-ice-blue/40 border border-navy/10 rounded focus:border-light-gold focus:bg-white focus:outline-none transition-all duration-200 text-sm font-normal resize-none"
                  id="booking-note"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 mt-2 bg-navy hover:bg-gold/90 text-white hover:text-navy hover:bg-light-gold border border-navy hover:border-light-gold hover:-translate-y-0.5 transition-all duration-300 rounded font-semibold text-[11px] uppercase tracking-widest text-center cursor-pointer shadow-md hover:shadow-lg"
                id="booking-submit-btn"
              >
                Send VIP Request to WhatsApp
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

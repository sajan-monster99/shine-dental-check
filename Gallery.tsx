import { motion } from "motion/react";
import { GALLERY_ITEMS } from "../data";
import { Camera, Sparkles } from "lucide-react";

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 px-6 md:px-16 lg:px-24 bg-white overflow-hidden text-left">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-12">
          <span className="text-[10px] uppercase tracking-widest text-[#B4942B] font-semibold flex items-center gap-1.5 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-light-gold" /> The Environment
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-navy tracking-tight">
            An Atmosphere <br className="sm:block hidden" /> of Absolute Precision
          </h2>
        </div>

        {/* Responsive Bento Grid */}
        <div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[250px] md:auto-rows-[300px]"
          id="gallery-bento-container"
        >
          {GALLERY_ITEMS.map((item, index) => {
            // Determine sizes based on screen specs
            let sizeClass = "";
            if (item.size === "wide") {
              sizeClass = "lg:col-span-2 lg:row-span-2 sm:col-span-2 sm:row-span-2";
            } else if (item.size === "tall") {
              sizeClass = "lg:row-span-2 sm:row-span-2";
            }

            return (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                key={item.id}
                className={`relative overflow-hidden rounded group shadow-md bg-[#fafafa] border border-navy/5 ${sizeClass}`}
                id={`gallery-item-${item.id}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110 filter brightness-[0.93] group-hover:brightness-100"
                  referreypolicy="no-referrer"
                />

                {/* Subtle gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6" />

                {/* Always-on bottom pill label for phones & persistent on desktop hover */}
                <div className="absolute bottom-4 left-4 bg-navy/95 backdrop-blur-sm px-3.5 py-2 rounded text-white border border-light-gold/15 max-w-[85%] text-left">
                  <span className="text-[8px] uppercase tracking-widest text-light-gold font-bold block mb-0.5">
                    {item.category}
                  </span>
                  <span className="font-serif text-xs md:text-sm tracking-tight font-medium block">
                    {item.title}
                  </span>
                </div>

                {/* Camera icon button inside item */}
                <div className="absolute top-4 right-4 p-2 rounded-full bg-white/20 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Camera className="w-4 h-4 text-white" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

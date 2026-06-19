"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { services } from "@/lib/data";
import SectionLabel from "@/ui/SectionLabel";
import GoldLine from "@/ui/GoldLine";

export default function ServicesExperience() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const activeImage = hoveredIdx !== null ? services[hoveredIdx].image : services[0].image;

  return (
    <section className="relative bg-background py-32 px-6 md:px-20 overflow-hidden">
      
      {/* Background Image Parallax Overlay */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeImage}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.08, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="w-full h-full bg-cover bg-center filter grayscale blur-[2px]"
            style={{ backgroundImage: `url(${activeImage})` }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-background/90" />
      </div>

      <div className="max-w-7xl mx-auto flex flex-col gap-16 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <SectionLabel number="08" title="Atelier Services" />
          <h2 className="font-display text-4xl md:text-6xl text-white uppercase tracking-tighter">
            Scope of Composition
          </h2>
        </div>

        {/* Services List */}
        <div className="flex flex-col border-t border-white/[0.06] mt-8">
          {services.map((service, idx) => (
            <div
              key={service.id}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="group py-8 md:py-12 border-b border-white/[0.06] flex flex-col md:flex-row justify-between items-start md:items-center gap-6 cursor-pointer relative"
            >
              {/* Number and Title */}
              <div className="flex items-center gap-6 md:gap-12">
                <span className="font-display text-2xl md:text-4xl text-accent-gold/40 group-hover:text-accent-gold transition-colors duration-500">
                  {service.number}
                </span>
                <h3 className="font-display text-3xl md:text-5xl text-white group-hover:translate-x-3 transition-transform duration-500 uppercase">
                  {service.title}
                </h3>
              </div>

              {/* Description */}
              <div className="max-w-md md:text-right">
                <p className="font-body text-[14px] text-secondary group-hover:text-white transition-colors duration-500 leading-relaxed font-light">
                  {service.description}
                </p>
              </div>

              {/* Hover highlight bar */}
              <motion.div
                layoutId="services-highlight"
                className="absolute left-0 bottom-0 w-full h-[2px] bg-accent-gold origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

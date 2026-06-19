"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import SectionLabel from "@/ui/SectionLabel";
import GlassPanel from "@/ui/GlassPanel";

export default function WardrobeFurnitureSection() {
  const [shutterOpen, setShutterOpen] = useState(false);

  const furnitureDetails = [
    { title: "Bespoke Console Table", type: "Living Room", spec: "Travertine and burnished bronze joinery." },
    { title: "Fluted Glass partitions", type: "Bedroom", spec: "Textured privacy dividers with satin brass brackets." },
    { title: "Floating Bed Platform", type: "Suite", spec: "Mitered solid oak base with indirect warm underglow." },
    { title: "Integrated Vanity Unit", type: "Dressing Room", spec: "Polished brass mirror backing and velvet lined inserts." },
  ];

  return (
    <section className="relative bg-background py-32 px-6 md:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-4">
            <SectionLabel number="12" title="Bespoke Joinery" />
          </div>
          <div className="md:col-span-8 space-y-4">
            <h2 className="font-display text-4xl md:text-6xl text-white uppercase leading-none tracking-tighter">
              BESPOKE DETAILS<br />FOR <span className="italic text-accent-gold font-serif">EVERY CORNER</span>.
            </h2>
            <p className="font-body text-[16px] text-secondary max-w-xl leading-relaxed font-light">
              We design custom wardrobe units and loose furniture details to ensure total spatial harmony. Operational components are detailed to provide absolute silence and precise haptic responses.
            </p>
          </div>
        </div>

        {/* Visual Showcase Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Wardrobe Interactive Shutter (Left 7 columns) */}
          <div className="lg:col-span-7 bg-surface border border-white/[0.04] p-8 flex flex-col justify-between h-[450px] relative overflow-hidden">
            <div className="space-y-4">
              <span className="font-label text-[10px] tracking-[0.25em] text-accent-gold uppercase block">
                Detail Spotlight
              </span>
              <h3 className="font-display text-3xl text-white uppercase leading-none">
                Bespoke Wardrobe Shutters
              </h3>
              <p className="font-body text-[14px] text-secondary leading-relaxed font-light max-w-md">
                Click or hover below to toggle the sliding fluted glass pocket door and preview the internal wardrobe layout and warm LED backlighting.
              </p>
            </div>

            {/* Simulated Shutter Box */}
            <div
              onMouseEnter={() => setShutterOpen(true)}
              onMouseLeave={() => setShutterOpen(false)}
              onClick={() => setShutterOpen(!shutterOpen)}
              className="h-48 border border-white/10 bg-[#0a0a0a] relative flex items-center justify-between overflow-hidden cursor-pointer"
            >
              
              {/* Internal Wardrobe Shelves (Revealed behind) */}
              <div className="absolute inset-0 px-8 py-6 flex gap-6 z-0 transition-opacity duration-500">
                {/* Simulated illuminated clothes slots */}
                <div className="flex-1 border-r border-white/5 pr-4 flex flex-col justify-between">
                  <div className="w-full h-1.5 bg-accent-gold/40 shadow-[0_0_10px_#C9A86A]" /> {/* glowing rod */}
                  <div className="flex gap-2">
                    <div className="w-1/3 h-16 bg-white/5 border border-white/10" />
                    <div className="w-1/3 h-16 bg-white/5 border border-white/10" />
                  </div>
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div className="w-full h-1 bg-white/10" />
                  <div className="h-20 bg-white/5 border border-white/10 w-1/2" />
                </div>
              </div>

              {/* Shutter Panel (Sliding overlay) */}
              <motion.div
                animate={{ x: shutterOpen ? "80%" : "0%" }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className="absolute inset-y-0 left-0 w-[60%] bg-[#121212]/95 border-r border-white/15 backdrop-blur-md z-10 flex items-center justify-end px-6 shadow-2xl"
              >
                <div className="flex flex-col items-end gap-1.5">
                  <div className="w-1.5 h-16 bg-accent-gold" /> {/* bronze handle recess */}
                  <span className="font-label text-[8px] tracking-widest text-accent-gold uppercase select-none">
                    FLUTED GLASS
                  </span>
                </div>
              </motion.div>

              <div className="absolute bottom-4 right-6 pointer-events-none z-20">
                <span className="font-label text-[9px] tracking-[0.2em] text-secondary/40 uppercase">
                  {shutterOpen ? "Click to close" : "Hover or Click to slide"}
                </span>
              </div>

            </div>
          </div>

          {/* Details list (Right 5 columns) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="font-label text-[10px] tracking-[0.25em] text-secondary/60 uppercase">
              Joinery Catalog
            </span>
            <div className="flex flex-col gap-4">
              {furnitureDetails.map((item) => (
                <div key={item.title} className="p-6 bg-surface border border-white/[0.04] hover:border-accent-gold/20 transition-all duration-300">
                  <span className="font-label text-[9px] tracking-[0.15em] text-accent-gold/60 uppercase block">
                    {item.type}
                  </span>
                  <h4 className="font-display text-xl text-white uppercase mt-1 mb-2">
                    {item.title}
                  </h4>
                  <p className="font-body text-[13px] text-secondary/70 leading-relaxed font-light">
                    {item.spec}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionLabel from "@/ui/SectionLabel";
import GoldLine from "@/ui/GoldLine";

interface ServiceItem {
  id: string;
  number: string;
  title: string;
  desc: string;
  image: string;
  details: string[];
}

export default function ServicesSection() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(0);

  const services: ServiceItem[] = [
    {
      id: "architecture",
      number: "01",
      title: "ARCHITECTURAL PLANNING",
      desc: "Composing full-scale structural blueprints, spatial configurations, and exterior silhouettes from monolithic concrete and glass.",
      image: "/images/projects/villa.png",
      details: ["Monolith Concrete Schemas", "Travertine Exterior Facades", "Structural Frame Analysis"]
    },
    {
      id: "interior",
      number: "02",
      title: "INTERIOR COMPOSITION",
      desc: "Sourcing rare stone slabs, coordinating custom metal inlays, and aligning grain details across bespoke millwork.",
      image: "/images/projects/living.png",
      details: ["Italian Marble Curation", "Walnut Veneer Slat Paneling", "Acoustic Plaster Finishes"]
    },
    {
      id: "construction",
      number: "03",
      title: "LUXURY CONSTRUCTION",
      desc: "Delivering ground-up villa construction and premium interior installations with micro-precision craftsmanship.",
      image: "/images/projects/farmhouse.png",
      details: ["Precision Wall Framing", "Integrated Lighting Tracks", "Bespoke Millwork Assembly"]
    },
    {
      id: "villas",
      number: "04",
      title: "BESPOKE CULINARY CHAMBERS",
      desc: "Engineering custom structural kitchens featuring hidden pocket shutters, volcanic stone islands, and premium appliances.",
      image: "/images/kitchen/island.png",
      details: ["Stealth Sliding Shutters", "Volcanic Basalt Countertops", "Integrated Faucet Joinery"]
    },
    {
      id: "commercial",
      number: "05",
      title: "WARDROBES & CLOSET SYSTEMS",
      desc: "Designing custom dressing chambers, walk-in closets, and fluted glass partitions featuring smart approach backlighting.",
      image: "/images/projects/bedroom.png",
      details: ["Fluted Glass Dividers", "Sandy Oak Veneer Shells", "Smart Backlit LED Channels"]
    }
  ];

  return (
    <section id="services" className="relative bg-background py-32 px-6 md:px-20 border-t border-white/[0.03] overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start relative z-10">
        
        {/* Left Side: Services List (7 columns) */}
        <div className="lg:col-span-7 flex flex-col gap-12">
          
          <div className="space-y-4">
            <SectionLabel number="04" title="Capabilities" />
            <h2 className="font-display text-4xl md:text-7xl text-white uppercase leading-none tracking-tighter">
              SYSTEM OF <br />
              <span className="italic text-accent-gold font-serif">SPATIAL DESIGN</span>
            </h2>
          </div>

          <div className="flex flex-col border-t border-white/10 mt-8">
            {services.map((service, idx) => (
              <div
                key={service.id}
                onMouseEnter={() => setHoveredIdx(idx)}
                className="group py-8 border-b border-white/10 flex flex-col gap-4 cursor-pointer transition-all duration-300"
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-6">
                    <span className="font-label text-[10px] tracking-[0.2em] text-accent-gold/60 group-hover:text-accent-gold transition-colors">
                      {service.number}
                    </span>
                    <h3 className="font-display text-2xl md:text-3xl text-white uppercase group-hover:text-accent-gold transition-colors">
                      {service.title}
                    </h3>
                  </div>
                  <span className="font-label text-[12px] text-accent-gold opacity-0 group-hover:opacity-100 transition-opacity">
                    →
                  </span>
                </div>

                <div className="pl-12 max-w-xl">
                  <p className="font-body text-[13px] text-secondary leading-relaxed font-light group-hover:text-white transition-colors">
                    {service.desc}
                  </p>
                  
                  {/* Bullet points on hover */}
                  <motion.div
                    initial={false}
                    animate={{
                      height: hoveredIdx === idx ? "auto" : 0,
                      opacity: hoveredIdx === idx ? 1 : 0
                    }}
                    transition={{ duration: 0.4 }}
                    className="overflow-hidden flex flex-wrap gap-x-6 gap-y-2 mt-4 font-label text-[10px] text-accent-gold/70"
                  >
                    {service.details.map((detail, dIdx) => (
                      <span key={dIdx} className="flex items-center gap-2">
                        <span className="w-1 h-1 bg-accent-gold rounded-full" />
                        {detail}
                      </span>
                    ))}
                  </motion.div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Right Side: Floating Image Frame (5 columns) */}
        <div className="lg:col-span-5 lg:sticky lg:top-32 h-[55vh] md:h-[65vh] bg-[#0c0c0c] border border-white/[0.04] overflow-hidden relative">
          <div className="absolute top-4 left-6 z-10">
            <span className="font-label text-[9px] tracking-[0.2em] text-secondary/40 uppercase">
              Visual Catalog Frame
            </span>
          </div>

          <AnimatePresence mode="wait">
            {hoveredIdx !== null && (
              <motion.div
                key={hoveredIdx}
                initial={{ opacity: 0, scale: 1.05, filter: "blur(5px)" }}
                animate={{ opacity: 0.6, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.95, filter: "blur(5px)" }}
                transition={{ duration: 0.8 }}
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url(${services[hoveredIdx].image})` }}
              />
            )}
          </AnimatePresence>

          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

      </div>
    </section>
  );
}

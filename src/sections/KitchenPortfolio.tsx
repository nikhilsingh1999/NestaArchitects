"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import SectionLabel from "@/ui/SectionLabel";
import GlassPanel from "@/ui/GlassPanel";
import ImageMask from "@/ui/ImageMask";

const SceneCanvas = dynamic(() => import("@/three/SceneCanvas"), { ssr: false });
const KitchenModelScene = dynamic(() => import("@/three/KitchenModelScene"), { ssr: false });

export default function KitchenPortfolio() {
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);

  const hotspots = [
    {
      title: "Sculptural Marble Countertop",
      desc: "20mm book-matched Calacatta marble slab detailing, with a mitered drop apron edge.",
      coords: { top: "22%", left: "50%" },
    },
    {
      title: "Fluted Timber Pocket Doors",
      desc: "Floor-to-ceiling walnut pocket doors conceal culinary appliances to maintain furniture uniformity.",
      coords: { top: "45%", left: "20%" },
    },
    {
      title: "Hand-Burnished Brass Handles",
      desc: "Satin brushed champagne gold profiles embedded into drawer joins for seamless tactile interaction.",
      coords: { top: "60%", left: "62%" },
    },
    {
      title: "Under-Cabinet Lighting",
      desc: "Recessed 2700K warm LED strips cast a soft light wash over volcanic backsplash stone.",
      coords: { top: "35%", left: "80%" },
    },
  ];

  const kitchenStyles = [
    { name: "Modern Luxury Kitchen", area: "Milan, IT", img: "/images/kitchen/island.png" },
    { name: "Monolithic Travertine Kitchen", area: "Como, IT", img: "/images/projects/villa.png" },
    { name: "Rustic Timber Oak Culinary", area: "Tuscany, IT", img: "/images/projects/farmhouse.png" },
  ];

  return (
    <section id="kitchens" className="relative bg-surface py-32 px-6 md:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-24">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-4">
            <SectionLabel number="04" title="Atelier Focus" />
          </div>
          <div className="md:col-span-8 space-y-4">
            <h2 className="font-display text-4xl md:text-6xl text-white uppercase leading-none tracking-tighter">
              KITCHENS DESIGNED<br />LIKE <span className="italic text-accent-gold font-serif">LIVING SPACES</span>.
            </h2>
            <p className="font-body text-[16px] text-secondary max-w-xl leading-relaxed font-light">
              From sculptural islands to seamless, hidden storage arrays, every kitchen is composed as a refined social and culinary experience. We erase utility to celebrate gathering.
            </p>
          </div>
        </div>

        {/* Dual Visual Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Real Kitchen Image with Glass Overlay (5 columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 relative">
            <div className="relative w-full h-full min-h-[350px] overflow-hidden">
              <ImageMask
                src="/images/kitchen/island.png"
                alt="Luxury kitchen photography"
                aspectRatio="w-full h-full"
                className="h-full min-h-[380px]"
              />
              
              {/* Glass Overlay Panel */}
              <div className="absolute bottom-6 left-6 right-6 p-6 bg-surface/85 backdrop-blur-xl border border-white/5 shadow-2xl">
                <h6 className="font-label text-[10px] text-accent-gold mb-1.5 uppercase tracking-widest">
                  Material Composition
                </h6>
                <p className="font-body text-[13px] text-white font-light">
                  Hand-burnished brass details and volcanic basalt counters.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 3D Configurable Model (7 columns) */}
          <div className="lg:col-span-7 h-[50vh] lg:h-auto bg-[#0c0c0c] border border-white/[0.04] relative group min-h-[450px]">
            
            <div className="absolute top-4 left-6 z-10">
              <span className="font-label text-[9px] tracking-[0.2em] text-secondary/40 uppercase">
                Interactive 3D Island Concept
              </span>
            </div>

            {/* R3F Canvas */}
            <div className="w-full h-full">
              <SceneCanvas camera={{ position: [0, 1.2, 3.2], fov: 50 }}>
                <KitchenModelScene finishColor="#1f1f1f" countertopColor="#e5e2e1" handleColor="#C9A86A" lightingMood="warm" />
              </SceneCanvas>
            </div>

            {/* Hotspots Overlaid */}
            {hotspots.map((spot, idx) => (
              <div
                key={idx}
                className="absolute z-20"
                style={{ top: spot.coords.top, left: spot.coords.left }}
              >
                <button
                  onMouseEnter={() => setActiveHotspot(idx)}
                  onMouseLeave={() => setActiveHotspot(null)}
                  className={`w-6 h-6 rounded-full border flex items-center justify-center cursor-pointer transition-all duration-300 ${
                    activeHotspot === idx
                      ? "bg-accent-gold border-accent-gold scale-125 shadow-[0_0_15px_rgba(201,168,106,0.4)]"
                      : "bg-background/80 border-white/30 hover:border-white text-white text-[10px]"
                  }`}
                  aria-label="View details"
                >
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping absolute" />
                  <span className="w-1.5 h-1.5 bg-white rounded-full relative" />
                </button>

                {/* Hover Details Panel */}
                {activeHotspot === idx && (
                  <GlassPanel className="absolute top-8 left-1/2 -translate-x-1/2 w-64 p-4 z-30 shadow-2xl pointer-events-none">
                    <h4 className="font-label text-[11px] text-accent-gold tracking-widest uppercase mb-1.5">
                      {spot.title}
                    </h4>
                    <p className="font-body text-[12px] text-secondary leading-relaxed font-light">
                      {spot.desc}
                    </p>
                  </GlassPanel>
                )}
              </div>
            ))}

            <div className="absolute bottom-4 right-6 pointer-events-none">
              <span className="font-label text-[9px] tracking-[0.2em] text-secondary/40 uppercase">
                Model revolves automatically
              </span>
            </div>

          </div>

        </div>

        {/* Secondary Gallery: Luxury Culinary Archetypes */}
        <div className="space-y-8 pt-8 border-t border-white/[0.04]">
          <span className="font-label text-[10px] tracking-[0.25em] text-secondary/60 uppercase block">
            Culinary Archives
          </span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {kitchenStyles.map((item) => (
              <div key={item.name} className="group cursor-pointer space-y-4">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                </div>
                <div className="flex justify-between items-baseline">
                  <h4 className="font-display text-lg text-white uppercase group-hover:text-accent-gold transition-colors">
                    {item.name}
                  </h4>
                  <span className="font-label text-[9px] tracking-[0.1em] text-secondary/60 uppercase">
                    {item.area}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

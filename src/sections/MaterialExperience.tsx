"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import { materials } from "@/lib/data";
import SectionLabel from "@/ui/SectionLabel";
import GlassPanel from "@/ui/GlassPanel";

const SceneCanvas = dynamic(() => import("@/three/SceneCanvas"), { ssr: false });
const MaterialSamplesScene = dynamic(() => import("@/three/MaterialSamplesScene"), { ssr: false });

export default function MaterialExperience() {
  const [activeIdx, setActiveIdx] = useState(0);

  const activeMaterial = materials[activeIdx];

  return (
    <section id="materials" className="relative bg-surface py-32 px-6 md:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <SectionLabel number="06" title="Provenance" />
          <h2 className="font-display text-4xl md:text-6xl text-white uppercase tracking-tighter">
            Material Library
          </h2>
        </div>

        {/* Library Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Materials Swatch Selection (Left 7 columns) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 order-2 lg:order-1">
            {materials.map((mat, idx) => (
              <div
                key={mat.name}
                onMouseEnter={() => setActiveIdx(idx)}
                className={`p-6 border transition-all duration-500 cursor-pointer flex flex-col justify-between h-48 relative ${
                  idx === activeIdx
                    ? "border-accent-gold bg-accent-gold/[0.02]"
                    : "border-white/[0.04] bg-transparent hover:border-white/20"
                }`}
              >
                <div className="flex justify-between items-start">
                  <span className="font-label text-[10px] tracking-[0.2em] text-accent-gold uppercase">
                    Spec 0{idx + 1}
                  </span>
                  {idx === activeIdx && (
                    <span className="w-1.5 h-1.5 bg-accent-gold rounded-full" />
                  )}
                </div>

                <div className="space-y-2">
                  <h4 className="font-display text-2xl text-white uppercase">{mat.name}</h4>
                  <p className="font-body text-[12px] text-secondary/60 line-clamp-2 leading-relaxed">
                    {mat.mood}
                  </p>
                </div>

                {/* Micro accent corner border */}
                {idx === activeIdx && (
                  <>
                    <span className="absolute top-0 left-0 w-2 h-[1px] bg-accent-gold" />
                    <span className="absolute top-0 left-0 w-[1px] h-2 bg-accent-gold" />
                  </>
                )}
              </div>
            ))}
          </div>

          {/* 3D Slab Viewport (Right 5 columns) */}
          <div className="lg:col-span-5 order-1 lg:order-2 h-[50vh] bg-[#0c0c0c] border border-white/[0.04] p-8 flex flex-col justify-between relative">
            <div className="absolute top-4 left-6 z-10">
              <span className="font-label text-[9px] tracking-[0.2em] text-secondary/40 uppercase">
                Active Material Spec Render
              </span>
            </div>

            {/* R3F Slab Viewer */}
            <div className="w-full h-full my-auto">
              <SceneCanvas camera={{ position: [0, 0, 3.5], fov: 45 }}>
                <MaterialSamplesScene
                  color={activeMaterial.color}
                  roughness={activeMaterial.roughness}
                  metalness={activeMaterial.metalness}
                />
              </SceneCanvas>
            </div>

            {/* Detail Spec Overlay */}
            <div className="space-y-2 pt-4 border-t border-white/[0.04] relative z-10 bg-background/40 backdrop-blur-sm p-4">
              <h5 className="font-display text-lg text-white uppercase">{activeMaterial.name}</h5>
              <p className="font-body text-[13px] text-secondary leading-relaxed font-light">
                <strong className="text-accent-gold font-normal">Applications:</strong> {activeMaterial.application}
              </p>
              <p className="font-body text-[12px] text-secondary/60 leading-relaxed font-light italic">
                {activeMaterial.mood}
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

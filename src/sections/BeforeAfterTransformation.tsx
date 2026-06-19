"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import SectionLabel from "@/ui/SectionLabel";
import GlassPanel from "@/ui/GlassPanel";

const SceneCanvas = dynamic(() => import("@/three/SceneCanvas"), { ssr: false });
const BeforeAfterRoomScene = dynamic(() => import("@/three/BeforeAfterRoomScene"), { ssr: false });

export default function BeforeAfterTransformation() {
  const [progress, setProgress] = useState(0.5); // Start mid-transformation

  return (
    <section className="relative bg-background py-32 px-6 md:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-4">
            <SectionLabel number="07" title="Transformation" />
          </div>
          <div className="md:col-span-8 space-y-4">
            <h2 className="font-display text-4xl md:text-6xl text-white uppercase leading-none tracking-tighter">
              FROM EMPTY ROOMS<br />TO <span className="italic text-accent-gold font-serif">LIVING EXPERIENCES</span>.
            </h2>
            <p className="font-body text-[16px] text-secondary max-w-xl leading-relaxed font-light">
              We shape spatial transformations in layers. Drag the slider to witness raw architectural wireframe grids crystallize into fully textured, warm luxury spaces.
            </p>
          </div>
        </div>

        {/* Interaction Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* 3D Viewport (Left 8 columns) */}
          <div className="lg:col-span-8 h-[55vh] md:h-[65vh] bg-[#0c0c0c] border border-white/[0.04] relative">
            <div className="absolute top-4 left-6 z-10">
              <span className="font-label text-[9px] tracking-[0.2em] text-secondary/40 uppercase">
                Interactive Dissolve Viewport
              </span>
            </div>

            {/* R3F Canvas */}
            <div className="w-full h-full">
              <SceneCanvas camera={{ position: [0, 0.5, 3.8], fov: 60 }}>
                <BeforeAfterRoomScene progress={progress} />
              </SceneCanvas>
            </div>

            {/* Float Overlay Indicator (Before / After Labels) */}
            <div className="absolute top-4 right-6 flex gap-4 font-label text-[10px] tracking-[0.2em]">
              <span className={progress < 0.3 ? "text-accent-gold" : "text-secondary/40"}>BLUEPRINT</span>
              <span className="text-secondary/20">|</span>
              <span className={progress > 0.7 ? "text-accent-gold" : "text-secondary/40"}>RESIDENCE</span>
            </div>
          </div>

          {/* Slider Controls (Right 4 columns) */}
          <div className="lg:col-span-4 flex flex-col justify-center gap-8 bg-surface border border-white/[0.04] p-8 h-full">
            <div className="space-y-4">
              <h4 className="font-display text-2xl text-white uppercase">Crystallize Space</h4>
              <p className="font-body text-[13px] text-secondary/80 leading-relaxed font-light">
                Use the slider below to control the chemical assembly of textures, light sources, and furnishings.
              </p>
            </div>

            {/* Custom Premium Slider */}
            <div className="space-y-4">
              <div className="flex justify-between font-label text-[10px] tracking-[0.1em] text-secondary/60">
                <span>0.0 (WIRE)</span>
                <span>1.0 (LIVED)</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={progress}
                onChange={(e) => setProgress(parseFloat(e.target.value))}
                className="w-full h-[2px] bg-white/10 appearance-none cursor-pointer accent-accent-gold outline-none"
                style={{
                  background: `linear-gradient(to right, #C9A86A ${progress * 100}%, rgba(255,255,255,0.1) ${progress * 100}%)`
                }}
              />
            </div>

            {/* Metrics Info */}
            <div className="space-y-4 pt-6 border-t border-white/[0.04] font-label text-[11px] text-secondary/60">
              <div className="flex justify-between">
                <span>Structural wire</span>
                <span className="text-white">{(100 - progress * 100).toFixed(0)}%</span>
              </div>
              <div className="flex justify-between">
                <span>Texture alignment</span>
                <span className="text-white">{(progress * 100).toFixed(0)}%</span>
              </div>
              <div className="flex justify-between">
                <span>Luminous heat</span>
                <span className="text-white">{(progress * 100).toFixed(0)}%</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

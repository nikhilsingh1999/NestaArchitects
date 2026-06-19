"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import { rooms } from "@/lib/data";
import SectionLabel from "@/ui/SectionLabel";
import GlassPanel from "@/ui/GlassPanel";

const SceneCanvas = dynamic(() => import("@/three/SceneCanvas"), { ssr: false });
const RoomExplorerScene = dynamic(() => import("@/three/RoomExplorerScene"), { ssr: false });

export default function RoomExplorer() {
  const [selectedIdx, setSelectedIdx] = useState(1); // Default to Grand Salon (living)

  const activeRoom = rooms[selectedIdx];

  const paletteColors: Record<string, string[]> = {
    entrance: ["#121414", "#d8c3a5", "#C9A86A"],
    living: ["#141414", "#222222", "#C9A86A"],
    dining: ["#181818", "#333333", "#bba895"],
    kitchen: ["#121212", "#e5e2e1", "#C9A86A"],
    bedroom: ["#131313", "#262626", "#d8c3a5"]
  };

  const activePalette = paletteColors[activeRoom.id] || ["#111", "#222", "#333"];

  return (
    <section className="relative bg-background py-32 px-6 md:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <SectionLabel number="05" title="Studio Configurator" />
          <h2 className="font-display text-4xl md:text-6xl text-white uppercase tracking-tighter">
            Room Explorer
          </h2>
        </div>

        {/* Configuration Interface Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Room Selector Panel (Left 4 columns) */}
          <div className="lg:col-span-4 flex flex-col justify-between bg-surface border border-white/[0.04] p-8 space-y-8 z-10">
            <div className="space-y-6">
              <span className="font-label text-[10px] tracking-[0.25em] text-secondary/60 uppercase block">
                Select Chamber
              </span>
              <div className="flex flex-col gap-2">
                {rooms.map((room, idx) => (
                  <button
                    key={room.id}
                    onClick={() => setSelectedIdx(idx)}
                    className={`text-left font-display text-2xl md:text-3xl uppercase transition-all duration-500 cursor-pointer ${
                      idx === selectedIdx
                        ? "text-accent-gold translate-x-2 pl-2 border-l-2 border-accent-gold"
                        : "text-secondary/50 hover:text-white hover:translate-x-1"
                    }`}
                  >
                    {room.name.split(" ")[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Room description info */}
            <div className="space-y-4 pt-6 border-t border-white/[0.04]">
              <span className="font-label text-[9px] tracking-[0.2em] text-accent-gold uppercase">
                Composition Spec
              </span>
              <h4 className="font-display text-xl text-white uppercase">{activeRoom.name}</h4>
              <p className="font-body text-[13px] text-secondary leading-relaxed font-light">
                {activeRoom.description}
              </p>
            </div>
          </div>

          {/* 3D Map viewport (Center 5 columns) */}
          <div className="lg:col-span-5 h-[40vh] lg:h-auto bg-[#0a0a0a] border border-white/[0.04] relative">
            <div className="absolute top-4 left-6 z-10">
              <span className="font-label text-[9px] tracking-[0.2em] text-secondary/40 uppercase">
                R3F Active Node Focus
              </span>
            </div>
            
            <div className="w-full h-full">
              <SceneCanvas camera={{ position: [0, 2, 4], fov: 60 }}>
                <RoomExplorerScene selectedRoomId={activeRoom.id} />
              </SceneCanvas>
            </div>
          </div>

          {/* Material & Palette Panel (Right 3 columns) */}
          <div className="lg:col-span-3 flex flex-col justify-between bg-surface border border-white/[0.04] p-8 space-y-8 z-10">
            {/* Color Swatch Palette */}
            <div className="space-y-4">
              <span className="font-label text-[10px] tracking-[0.25em] text-secondary/60 uppercase block">
                Color Compass
              </span>
              <div className="flex gap-3">
                {activePalette.map((col, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-1.5">
                    <div
                      className="w-10 h-10 border border-white/10"
                      style={{ backgroundColor: col }}
                    />
                    <span className="font-label text-[8px] text-secondary tracking-widest">{col}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Materials List */}
            <div className="space-y-4 pt-6 border-t border-white/[0.04]">
              <span className="font-label text-[10px] tracking-[0.25em] text-secondary/60 uppercase block">
                Primary Textures
              </span>
              <div className="flex flex-col gap-4">
                {activeRoom.annotations.map((note) => (
                  <div key={note} className="space-y-1">
                    <span className="font-body text-[13px] text-white block">{note}</span>
                    <span className="font-label text-[8px] tracking-[0.1em] text-accent-gold uppercase block">
                      Custom Spec Crafted
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

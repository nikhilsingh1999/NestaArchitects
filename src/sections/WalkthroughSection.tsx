"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import { rooms } from "@/lib/data";
import SectionLabel from "@/ui/SectionLabel";
import GlassPanel from "@/ui/GlassPanel";

const SceneCanvas = dynamic(() => import("@/three/SceneCanvas"), { ssr: false });
const RoomExplorerScene = dynamic(() => import("@/three/RoomExplorerScene"), { ssr: false });

export default function WalkthroughSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Monitor scroll positioning to update active room node
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalHeight = rect.height;
      const scrolled = -rect.top;
      
      // Calculate active room slice (5 rooms total)
      if (scrolled >= 0 && scrolled <= totalHeight) {
        const percentage = scrolled / (totalHeight - window.innerHeight);
        const nextIdx = Math.min(
          Math.max(Math.floor(percentage * rooms.length), 0),
          rooms.length - 1
        );
        setActiveIdx(nextIdx);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const activeRoom = rooms[activeIdx];

  return (
    <section
      ref={containerRef}
      id="walkthrough"
      className="relative bg-background h-[300vh]" // Creates enough scroll length for pinning
    >
      {/* Sticky viewport container */}
      <div className="sticky top-0 h-screen w-full flex flex-col md:flex-row overflow-hidden">
        
        {/* Left Half: 3D Spatial Blueprint Node (R3F Room Explorer) */}
        <div className="w-full md:w-1/2 h-[40vh] md:h-full relative bg-[#0b0b0b] border-r border-white/[0.04] z-10">
          <div className="absolute top-8 left-6 md:left-20 z-20">
            <SectionLabel number="02" title="3D Residence Walkthrough" />
          </div>

          {/* R3F Map */}
          <div className="w-full h-full">
            <SceneCanvas camera={{ position: [0, 3, 5], fov: 50 }}>
              <RoomExplorerScene selectedRoomId={activeRoom.id} />
            </SceneCanvas>
          </div>

          {/* Room Progress Navigator */}
          <div className="absolute bottom-8 left-6 md:left-20 flex gap-4 items-center z-20">
            {rooms.map((room, idx) => (
              <button
                key={room.id}
                onClick={() => {
                  // Quick scroll helper
                  if (containerRef.current) {
                    const rect = containerRef.current.getBoundingClientRect();
                    const absoluteTop = window.scrollY + rect.top;
                    const stepSize = (rect.height - window.innerHeight) / (rooms.length - 1);
                    window.scrollTo({
                      top: absoluteTop + idx * stepSize,
                      behavior: "smooth"
                    });
                  }
                }}
                className={`w-3 h-3 rounded-full border transition-all duration-500 cursor-pointer ${
                  idx === activeIdx
                    ? "bg-accent-gold border-accent-gold scale-125"
                    : "border-white/20 hover:border-white/60"
                }`}
                aria-label={`Go to ${room.name}`}
              />
            ))}
          </div>
        </div>

        {/* Right Half: Cinematic Visuals & Hotspot Annotations */}
        <div className="w-full md:w-1/2 h-[60vh] md:h-full relative flex flex-col justify-end md:justify-center p-6 md:p-16 z-20 bg-background/50 backdrop-blur-sm">
          
          {/* Animated Background Image panels */}
          <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRoom.id}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 0.35, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url(${activeRoom.image})` }}
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background/80" />
          </div>

          {/* Room Details overlay */}
          <div className="relative z-10 space-y-6 max-w-lg">
            <span className="font-label text-[10px] tracking-[0.3em] text-accent-gold uppercase bg-accent-gold/10 px-3 py-1.5 border border-accent-gold/20 inline-block">
              {activeRoom.tag}
            </span>
            
            <h3 className="font-display text-3xl md:text-5xl text-white uppercase leading-none">
              {activeRoom.name}
            </h3>

            <p className="font-body text-[14px] md:text-[16px] text-secondary leading-relaxed font-light">
              {activeRoom.description}
            </p>

            {/* Annotations List */}
            <div className="pt-6 space-y-4">
              <span className="font-label text-[9px] tracking-[0.25em] text-secondary/60 uppercase block">
                Spatial Annotations
              </span>
              <div className="flex flex-col gap-2">
                {activeRoom.annotations.map((note, idx) => (
                  <motion.div
                    key={note}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1, duration: 0.8 }}
                    className="flex items-center gap-3"
                  >
                    <span className="w-1.5 h-1.5 bg-accent-gold rounded-full" />
                    <span className="font-body text-[13px] text-white/90">{note}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

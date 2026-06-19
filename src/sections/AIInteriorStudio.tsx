"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Sparkles, RefreshCw, UploadCloud } from "lucide-react";
import SectionLabel from "@/ui/SectionLabel";
import GlassPanel from "@/ui/GlassPanel";

export default function AIInteriorStudio() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState(0); // 0: Idle, 1: Scanning, 2: Done

  const handleScan = () => {
    setIsScanning(true);
    setScanStep(1);

    // Simulate scanning pipeline
    setTimeout(() => {
      setScanStep(2);
      setIsScanning(false);
    }, 4000);
  };

  const resetScan = () => {
    setScanStep(0);
    setIsScanning(false);
  };

  return (
    <section className="relative bg-background py-32 px-6 md:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <SectionLabel number="10" title="Studio Alpha" />
          <h2 className="font-display text-4xl md:text-6xl text-white uppercase tracking-tighter">
            AI Spatial Vision
          </h2>
        </div>

        {/* AI Lab Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Controls & Upload Area (Left 7 columns) */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-surface border border-white/[0.04] p-8 gap-8 relative overflow-hidden">
            
            {/* Glowing decorative border */}
            <div className="absolute inset-0 border border-accent-gold/10 pointer-events-none" />

            <div className="space-y-4">
              <h3 className="font-display text-3xl text-white uppercase leading-none">
                Generative Spatial Intelligence
              </h3>
              <p className="font-body text-[14px] text-secondary leading-relaxed font-light max-w-xl">
                Upload a capture of your raw space coordinates. Our AI model will perform a mesh reconstruction to generate bespoke, luxury interior material profiles.
              </p>
            </div>

            {/* Upload/Scanner Area */}
            <div className="flex-1 flex flex-col items-center justify-center border border-dashed border-white/10 hover:border-accent-gold/40 py-12 px-6 bg-white/[0.01] transition-all relative">
              
              {scanStep === 0 && (
                <div className="flex flex-col items-center gap-4 text-center">
                  <UploadCloud size={40} className="text-accent-gold/60" />
                  <div className="space-y-1">
                    <span className="font-label text-[11px] tracking-[0.2em] text-white uppercase block">
                      Drag Raw coordinates here
                    </span>
                    <span className="font-body text-[12px] text-secondary/60 block font-light">
                      Supports point clouds, OBJ mesh, or panoramas (Max 50MB)
                    </span>
                  </div>
                  <button
                    onClick={handleScan}
                    className="mt-4 px-8 py-3 bg-accent-gold font-label text-[10px] tracking-[0.2em] text-background hover:brightness-110 transition-all uppercase cursor-pointer"
                  >
                    Load Sample Chamber
                  </button>
                </div>
              )}

              {scanStep === 1 && (
                <div className="flex flex-col items-center gap-6 w-full text-center">
                  {/* Floating mesh scanner line effect */}
                  <div className="w-48 h-48 bg-accent-gold/5 relative overflow-hidden flex items-center justify-center border border-accent-gold/20">
                    {/* Sliding laser line */}
                    <motion.div
                      animate={{ top: ["0%", "100%", "0%"] }}
                      transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                      className="absolute left-0 right-0 h-[2px] bg-accent-gold shadow-[0_0_10px_#C9A86A] z-10"
                    />
                    <div className="w-36 h-36 border border-white/5 grid grid-cols-4 gap-2 opacity-30">
                      {Array.from({ length: 16 }).map((_, i) => (
                        <div key={i} className="border border-white/10 bg-white/5 animate-pulse" />
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="font-label text-[10px] tracking-[0.2em] text-accent-gold uppercase block animate-pulse">
                      Reconstructing Spatial Meshes...
                    </span>
                    <span className="font-body text-[12px] text-secondary/60 block font-light">
                      Resolving textures, calculating light paths
                    </span>
                  </div>
                </div>
              )}

              {scanStep === 2 && (
                <div className="flex flex-col items-center gap-4 text-center">
                  <Sparkles size={40} className="text-accent-gold animate-bounce" />
                  <div className="space-y-1">
                    <span className="font-label text-[11px] tracking-[0.2em] text-white uppercase block">
                      Composition Rendered
                    </span>
                    <span className="font-body text-[12px] text-secondary/60 block font-light">
                      Spatial mapping completed with 99.4% precision
                    </span>
                  </div>
                  <button
                    onClick={resetScan}
                    className="mt-4 px-8 py-3 border border-white/10 hover:border-accent-gold/40 text-white font-label text-[10px] tracking-[0.2em] transition-all uppercase cursor-pointer flex items-center gap-2"
                  >
                    <RefreshCw size={12} /> Scan Another Chamber
                  </button>
                </div>
              )}

            </div>

          </div>

          {/* Results & Analysis Panel (Right 5 columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-surface border border-white/[0.04] p-8 gap-8">
            <div className="space-y-4">
              <span className="font-label text-[10px] tracking-[0.25em] text-secondary/60 uppercase block">
                Spatial Analysis
              </span>
              <h4 className="font-display text-xl text-white uppercase">Atmospheric Report</h4>
            </div>

            {scanStep !== 2 ? (
              <div className="flex-1 flex items-center justify-center border border-white/[0.02] bg-white/[0.005] p-8">
                <span className="font-label text-[10px] tracking-[0.2em] text-secondary/40 uppercase text-center">
                  Awaiting spatial mesh capture to run analytics
                </span>
              </div>
            ) : (
              <div className="flex-1 flex flex-col justify-center gap-6">
                {/* Generated Card list */}
                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="font-label text-[8px] tracking-[0.2em] text-accent-gold uppercase">Recommended material</span>
                    <span className="font-display text-lg text-white block">Statuario Marble</span>
                    <span className="font-body text-[12px] text-secondary/80 block font-light">To bounce ambient light off double height columns.</span>
                  </div>
                  
                  <div className="space-y-1 pt-4 border-t border-white/[0.04]">
                    <span className="font-label text-[8px] tracking-[0.2em] text-accent-gold uppercase">Atmospheric Mood</span>
                    <span className="font-display text-lg text-white block">Nocturnal Sanctuary</span>
                    <span className="font-body text-[12px] text-secondary/80 block font-light">Calculated to favor dim spotlighting and high silence ratios.</span>
                  </div>

                  <div className="space-y-1 pt-4 border-t border-white/[0.04]">
                    <span className="font-label text-[8px] tracking-[0.2em] text-accent-gold uppercase">Color Palette recommendation</span>
                    <div className="flex gap-2 pt-2">
                      {["#1a1917", "#d8c3a5", "#C9A86A", "#111111"].map((col) => (
                        <div key={col} className="w-6 h-6 border border-white/10" style={{ backgroundColor: col }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-white/[0.04]">
              <span className="font-label text-[8px] tracking-[0.2em] text-secondary/40 uppercase block">
                Nesta AI Engine v4.0.0
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

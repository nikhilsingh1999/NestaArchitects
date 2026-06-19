"use client";

import React from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import MagneticButton from "@/ui/MagneticButton";
import RevealText from "@/ui/RevealText";
import FloatingParticles from "@/ui/FloatingParticles";

const SceneCanvas = dynamic(() => import("@/three/SceneCanvas"), { ssr: false });
const LuxuryRoomScene = dynamic(() => import("@/three/LuxuryRoomScene"), { ssr: false });

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center px-6 md:px-20 pt-24 overflow-hidden bg-background">
      {/* Ambient glowing particle canvas overlay */}
      <FloatingParticles />

      {/* R3F WebGL Luxury Room Background (Hidden on small mobile screens for performance) */}
      <div className="absolute inset-0 w-full h-full opacity-50 md:opacity-75 z-0">
        <SceneCanvas camera={{ position: [0, 0, 4.5], fov: 65 }}>
          <LuxuryRoomScene />
        </SceneCanvas>
      </div>

      {/* Decorative vertical thin gold lines */}
      <div className="absolute left-6 md:left-20 top-0 bottom-0 w-[1px] bg-white/[0.04] hidden md:block" />
      
      {/* Content grid */}
      <div className="relative z-20 grid grid-cols-1 md:grid-cols-12 gap-8 w-full max-w-7xl mx-auto">
        <div className="md:col-span-8 flex flex-col justify-center gap-8">
          
          <RevealText
            text="ARCHITECTURE.\nEMOTION.\nLIFESTYLE."
            tag="h1"
            className="font-display text-[48px] md:text-[90px] leading-none text-white tracking-tighter"
            delay={0.2}
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1.2 }}
            className="font-body text-[14px] md:text-[18px] text-secondary max-w-md leading-relaxed"
          >
            We compose spaces as emotional environments — shaped through materiality, silence, proportion, and quiet luxury.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1.2 }}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <MagneticButton onClick={() => {
              const el = document.getElementById("walkthrough");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}>
              Explore The Experience
            </MagneticButton>
            <MagneticButton
              accent
              onClick={() => {
                const el = document.getElementById("consultation");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Schedule Consultation
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* Subtle indicator scroll line */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <span className="font-label text-[9px] tracking-[0.3em] text-secondary/60 uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-[1px] h-10 bg-accent-gold"
        />
      </div>
    </section>
  );
}

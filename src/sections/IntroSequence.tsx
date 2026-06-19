"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import RevealText from "@/ui/RevealText";

// Dynamic import of 3D elements to prevent hydration issue and optimize loading
const SceneCanvas = dynamic(() => import("@/three/SceneCanvas"), { ssr: false });
const BlueprintResidenceScene = dynamic(() => import("@/three/BlueprintResidenceScene"), {
  ssr: false,
});

interface IntroSequenceProps {
  onComplete: () => void;
}

export default function IntroSequence({ onComplete }: IntroSequenceProps) {
  const [showSkip, setShowSkip] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Show skip button after 2 seconds
    const timer = setTimeout(() => setShowSkip(true), 2000);
    // Auto-complete intro after 8.5 seconds
    const autoTimer = setTimeout(() => handleComplete(), 9000);

    return () => {
      clearTimeout(timer);
      clearTimeout(autoTimer);
    };
  }, []);

  const handleComplete = () => {
    setIsFadingOut(true);
    setTimeout(() => {
      onComplete();
    }, 1200); // Allow fadeout transition to complete
  };

  return (
    <AnimatePresence>
      {!isFadingOut && (
        <motion.div
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] bg-background flex flex-col justify-between overflow-hidden"
        >
          {/* WebGL Blueprint Canvas Background */}
          <div className="absolute inset-0 w-full h-full opacity-60 z-0">
            <SceneCanvas camera={{ position: [0, 2, 5], fov: 60 }}>
              <BlueprintResidenceScene />
            </SceneCanvas>
          </div>

          {/* Skip Button */}
          <div className="relative z-10 w-full flex justify-end px-6 md:px-20 py-8">
            {showSkip && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={handleComplete}
                className="font-label text-[10px] tracking-[0.3em] uppercase text-accent-gold/60 hover:text-accent-gold border-b border-accent-gold/20 hover:border-accent-gold pb-1 transition-all duration-300 cursor-pointer"
              >
                Skip Walkthrough
              </motion.button>
            )}
          </div>

          {/* Heading overlays */}
          <div className="relative z-10 text-center px-6 max-w-4xl mx-auto space-y-6">
            <RevealText
              text="DESIGNING SPACES\nTHAT FEEL TIMELESS"
              tag="h1"
              className="font-display text-4xl md:text-7xl leading-none text-white tracking-tighter"
              delay={0.5}
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 2, duration: 1.5 }}
              className="font-body text-[14px] md:text-[18px] text-secondary max-w-xl mx-auto"
            >
              Luxury interiors crafted through architecture, emotion, and innovation.
            </motion.p>
          </div>

          {/* Bottom Actions */}
          <div className="relative z-10 w-full flex justify-center pb-16 px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3, duration: 1.2 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button
                onClick={handleComplete}
                className="px-10 py-5 bg-accent-gold font-label text-[11px] tracking-[0.25em] text-background hover:brightness-110 transition-all uppercase cursor-pointer"
              >
                Explore The Experience
              </button>
              <a
                href="#consultation"
                onClick={handleComplete}
                className="px-10 py-5 border border-white/10 hover:border-accent-gold/40 bg-transparent text-white font-label text-[11px] tracking-[0.25em] transition-all uppercase text-center cursor-pointer"
              >
                Schedule Consultation
              </a>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

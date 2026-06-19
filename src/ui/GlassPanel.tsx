"use client";

import React from "react";
import { motion } from "framer-motion";
import { GLASS_ENTRANCE } from "@/lib/animation";

interface GlassPanelProps {
  children: React.ReactNode;
  className?: string;
  hoverGlow?: boolean;
}

export default function GlassPanel({
  children,
  className = "",
  hoverGlow = true,
}: GlassPanelProps) {
  return (
    <motion.div
      variants={GLASS_ENTRANCE}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className={`bg-white/[0.03] backdrop-blur-2xl border border-white/5 p-8 relative transition-all duration-700 ${
        hoverGlow
          ? "hover:border-accent-gold/25 hover:shadow-[0_0_50px_rgba(201,168,106,0.03)]"
          : ""
      } ${className}`}
    >
      {/* Decorative accent corner line */}
      <span className="absolute top-0 left-0 w-2 h-[1px] bg-accent-gold/40" />
      <span className="absolute top-0 left-0 w-[1px] h-2 bg-accent-gold/40" />
      <span className="absolute bottom-0 right-0 w-2 h-[1px] bg-accent-gold/40" />
      <span className="absolute bottom-0 right-0 w-[1px] h-2 bg-accent-gold/40" />
      
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

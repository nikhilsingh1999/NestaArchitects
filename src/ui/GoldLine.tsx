"use client";

import React from "react";
import { motion } from "framer-motion";

interface GoldLineProps {
  vertical?: boolean;
  className?: string;
  delay?: number;
}

export default function GoldLine({
  vertical = false,
  className = "",
  delay = 0,
}: GoldLineProps) {
  return (
    <div
      className={`relative overflow-hidden bg-white/5 ${
        vertical ? "w-[1px] h-full" : "h-[1px] w-full"
      } ${className}`}
    >
      <motion.div
        initial={vertical ? { height: "0%" } : { width: "0%" }}
        whileInView={vertical ? { height: "100%" } : { width: "100%" }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{
          duration: 1.5,
          ease: [0.25, 1, 0.5, 1],
          delay,
        }}
        className={`absolute top-0 left-0 bg-accent-gold ${
          vertical ? "w-full h-full" : "h-full w-full"
        }`}
      />
    </div>
  );
}

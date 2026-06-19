"use client";

import React from "react";
import { motion } from "framer-motion";

export default function RecognitionSection() {
  const tags = [
    "Featured in Design Journals",
    "Luxury Residence Projects",
    "Bespoke Interior Concepts",
    "Premium Villa Transformations",
    "Architecture-Led Interior Design",
    "Awwwards Spatial Nominee",
    "Milano Design Week",
  ];

  // Repeat items to fill space and enable seamless looping
  const repeatedTags = [...tags, ...tags, ...tags];

  return (
    <section className="relative bg-background py-16 border-y border-white/[0.04] overflow-hidden select-none">
      
      {/* Endless Horizontal Scroll Container */}
      <div className="flex w-max relative">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{
            repeat: Infinity,
            duration: 35,
            ease: "linear",
          }}
          className="flex gap-20 items-center whitespace-nowrap pl-20"
        >
          {repeatedTags.map((tag, idx) => (
            <div key={idx} className="flex items-center gap-8">
              <span className="font-label text-[11px] tracking-[0.3em] text-white uppercase">
                {tag}
              </span>
              <span className="w-2 h-2 bg-accent-gold rounded-full" />
            </div>
          ))}
        </motion.div>
      </div>

    </section>
  );
}

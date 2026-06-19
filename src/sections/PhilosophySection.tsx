"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionLabel from "@/ui/SectionLabel";
import RevealText from "@/ui/RevealText";

export default function PhilosophySection() {
  return (
    <section id="philosophy" className="relative bg-surface py-32 md:py-48 px-6 md:px-20 overflow-hidden">
      
      {/* Background architectural fine lines */}
      <div className="absolute right-1/4 top-0 bottom-0 w-[1px] bg-white/[0.03] hidden md:block" />
      <div className="absolute left-1/3 top-0 bottom-0 w-[1px] bg-white/[0.03] hidden md:block" />

      <div className="max-w-7xl mx-auto flex flex-col gap-12 md:gap-20">
        
        {/* Section Marker */}
        <SectionLabel number="01" title="Philosophy" />

        {/* Text Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-10 lg:col-span-8">
            <RevealText
              text="INTERIORS ARE NOT\nDECORATED. THEY ARE\nCOMPOSED."
              tag="h2"
              className="font-display text-4xl md:text-7xl leading-tight text-white tracking-tighter"
              delay={0.1}
            />
          </div>

          <div className="md:col-span-8 md:col-start-5 lg:col-span-5 lg:col-start-7 mt-8 md:mt-0 space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="font-body text-[16px] md:text-[20px] text-secondary leading-relaxed font-light"
            >
              We design residences as emotional environments — shaped through custom architecture, pure materiality, soft lighting, and proportion.
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.2, duration: 1.2, ease: "easeOut" }}
              className="font-body text-[14px] text-secondary/60 leading-relaxed font-light"
            >
              Every shadow is calculated; every texture acts as an emotional anchor. Our work does not scream for attention. It celebrates the rare elegance of absolute silence and spatial permanence.
            </motion.p>
          </div>
        </div>

      </div>
    </section>
  );
}

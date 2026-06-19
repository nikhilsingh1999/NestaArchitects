"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { processStages } from "@/lib/data";
import SectionLabel from "@/ui/SectionLabel";

export default function ProcessJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll inside section to animate gold thread drawing
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section ref={containerRef} className="relative bg-surface py-32 px-6 md:px-20 overflow-hidden">
      
      {/* Central Gold Thread Line */}
      <div className="absolute left-[30px] md:left-1/2 top-32 bottom-32 w-[1px] bg-white/[0.04] z-0">
        <motion.div
          style={{ scaleY, originY: 0 }}
          className="w-full h-full bg-accent-gold"
        />
      </div>

      <div className="max-w-7xl mx-auto flex flex-col gap-20 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <SectionLabel number="09" title="Studio Blueprint" />
          <h2 className="font-display text-4xl md:text-6xl text-white uppercase tracking-tighter">
            Composition Phases
          </h2>
        </div>

        {/* Timeline Stages */}
        <div className="flex flex-col gap-24 relative pl-[60px] md:pl-0">
          {processStages.map((stage, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <div
                key={stage.number}
                className={`grid grid-cols-1 md:grid-cols-2 gap-8 items-start relative`}
              >
                {/* Visual node on central thread line */}
                <div className="absolute left-[-41px] md:left-1/2 md:-translate-x-1/2 top-2 flex items-center justify-center z-20">
                  <motion.div
                    whileInView={{
                      backgroundColor: "#C9A86A",
                      borderColor: "#C9A86A",
                      scale: 1.2
                    }}
                    viewport={{ once: false, margin: "-150px" }}
                    className="w-4 h-4 rounded-full border-2 border-white/20 bg-background transition-all duration-500"
                  />
                </div>

                {/* Left side content box (on desktop, alternates right/left) */}
                <div
                  className={`md:pr-12 md:text-right ${
                    isEven ? "md:col-start-1" : "md:col-start-2 md:order-2 md:pl-12 md:text-left"
                  }`}
                >
                  <span className="font-display text-4xl text-accent-gold/40 block mb-2">
                    {stage.number}
                  </span>
                  <h3 className="font-display text-2xl text-white uppercase">{stage.title}</h3>
                </div>

                {/* Right side description box */}
                <div
                  className={`md:pl-12 ${
                    isEven ? "md:col-start-2" : "md:col-start-1 md:order-1 md:pr-12 md:text-right"
                  }`}
                >
                  <p className="font-body text-[14px] text-secondary leading-relaxed font-light max-w-md md:mx-auto">
                    {stage.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

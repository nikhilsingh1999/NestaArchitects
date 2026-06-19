"use client";

import React from "react";
import { motion } from "framer-motion";
import { testimonials } from "@/lib/data";
import SectionLabel from "@/ui/SectionLabel";
import GlassPanel from "@/ui/GlassPanel";

export default function TestimonialsSection() {
  return (
    <section className="relative bg-surface py-32 px-6 md:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <SectionLabel number="13" title="Testimonials" />
          <h2 className="font-display text-4xl md:text-6xl text-white uppercase tracking-tighter">
            Provenance Reviews
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          {testimonials.map((test, idx) => (
            <GlassPanel key={idx} className="flex flex-col justify-between gap-8 h-full min-h-[280px]">
              {/* Quote Mark */}
              <span className="font-display text-6xl text-accent-gold/25 pointer-events-none select-none">
                “
              </span>

              {/* Quote Text */}
              <p className="font-body text-[16px] md:text-[18px] text-white/90 leading-relaxed font-light italic">
                {test.quote}
              </p>

              {/* Client Info */}
              <div className="flex justify-between items-end border-t border-white/[0.04] pt-6 mt-4">
                <div>
                  <h4 className="font-display text-lg text-white uppercase">{test.name}</h4>
                  <span className="font-label text-[9px] tracking-[0.2em] text-accent-gold uppercase block mt-1">
                    {test.project}
                  </span>
                </div>
                <span className="font-label text-[9px] tracking-[0.2em] text-secondary/40 uppercase">
                  Verified Client
                </span>
              </div>
            </GlassPanel>
          ))}
        </div>

      </div>
    </section>
  );
}

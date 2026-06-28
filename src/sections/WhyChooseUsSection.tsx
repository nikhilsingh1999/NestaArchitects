"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionLabel from "@/ui/SectionLabel";
import GlassPanel from "@/ui/GlassPanel";

interface CounterProps {
  value: number;
  suffix?: string;
  duration?: number;
}

function AnimatedCounter({ value, suffix = "", duration = 2 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    const totalMiliseconds = duration * 1000;
    const stepTime = Math.max(Math.floor(totalMiliseconds / end), 15);
    
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) {
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="font-display text-5xl md:text-7xl text-accent-gold tracking-tight">
      {count}
      {suffix}
    </span>
  );
}

export default function WhyChooseUsSection() {
  const cards = [
    {
      label: "Years of Experience",
      number: 15,
      suffix: "+",
      desc: "Perfecting spatial architecture, structural coordination, and detailed interior finishing."
    },
    {
      label: "Completed Projects",
      number: 140,
      suffix: "+",
      desc: "Delivering custom bespoke villas, culinary suites, and private workspaces worldwide."
    },
    {
      label: "Client Loyalty",
      number: 98,
      suffix: "%",
      desc: "Retaining high-net-worth clients through strict confidentiality, trust, and craftsmanship."
    },
    {
      label: "Luxury Finishes",
      number: 100,
      suffix: "%",
      desc: "Sourcing rare monolithic marbles, premium wood veneers, and burnished champagne metals."
    },
    {
      label: "Architectural Awards",
      number: 25,
      suffix: "+",
      desc: "Recognized internationally for minimalist innovation and interior storytelling."
    }
  ];

  return (
    <section className="relative bg-surface/30 py-32 px-6 md:px-20 border-t border-white/[0.03]">
      <div className="max-w-7xl mx-auto flex flex-col gap-20">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <SectionLabel number="03" title="Provenance" />
          </div>
          <div className="lg:col-span-8 space-y-4">
            <h2 className="font-display text-4xl md:text-7xl text-white uppercase leading-none tracking-tighter">
              THE MEASURE OF <br />
              <span className="italic text-accent-gold font-serif">PERFECTION</span>
            </h2>
            <p className="font-body text-[16px] text-secondary max-w-xl leading-relaxed font-light">
              Craftsmanship is measured in numbers. Our studio operates at the intersection of structural rigor and artistic intuition, delivering peerless standards.
            </p>
          </div>
        </div>

        {/* Counter Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              className="flex flex-col justify-between bg-surface border border-white/[0.04] p-8 h-full space-y-8"
            >
              <div>
                <span className="font-label text-[9px] tracking-[0.25em] text-secondary/40 uppercase block mb-4">
                  METRIC {idx + 1}
                </span>
                <AnimatedCounter value={card.number} suffix={card.suffix} />
              </div>

              <div className="space-y-2">
                <h4 className="font-display text-[15px] text-white uppercase tracking-wider">
                  {card.label}
                </h4>
                <p className="font-body text-[12px] text-secondary leading-relaxed font-light">
                  {card.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

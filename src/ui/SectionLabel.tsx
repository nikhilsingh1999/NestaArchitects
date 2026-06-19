"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionLabelProps {
  number: string;
  title: string;
  className?: string;
}

export default function SectionLabel({ number, title, className = "" }: SectionLabelProps) {
  return (
    <div className={`flex items-center gap-4 select-none ${className}`}>
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: 32 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeInOut" }}
        className="h-[1px] bg-accent-gold" 
      />
      <div className="flex gap-2 items-baseline font-label text-[11px] tracking-[0.25em] uppercase text-accent-gold">
        <span className="opacity-60">{number}</span>
        <span>/</span>
        <span className="font-semibold text-white">{title}</span>
      </div>
    </div>
  );
}

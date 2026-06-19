"use client";

import React from "react";
import { motion } from "framer-motion";
import GoldLine from "@/ui/GoldLine";

export default function Footer() {
  return (
    <footer className="w-full bg-background border-t border-white/[0.04] pt-24 pb-12 px-6 md:px-20 overflow-hidden relative">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        
        {/* Animated Gold Divider line */}
        <GoldLine className="opacity-40" />

        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          {/* Column 1: Locations */}
          <div className="space-y-4">
            <h5 className="font-label text-[11px] tracking-[0.25em] text-accent-gold uppercase">Ateliers</h5>
            <p className="font-body text-[14px] text-secondary leading-relaxed">
              Como: Via Plinio 12, 22100 Como, IT<br />
              Milan: Via Brera 15, 20121 Milan, IT<br />
              Zurich: Seestrasse 84, 8002 Zurich, CH
            </p>
          </div>

          {/* Column 2: Inquiries */}
          <div className="space-y-4">
            <h5 className="font-label text-[11px] tracking-[0.25em] text-accent-gold uppercase">Inquiries</h5>
            <p className="font-body text-[14px] text-secondary leading-relaxed">
              General: inquiry@nesta.com<br />
              Press: media@nesta.com<br />
              Careers: studio@nesta.com
            </p>
          </div>

          {/* Column 3: Navigation */}
          <div className="space-y-4">
            <h5 className="font-label text-[11px] tracking-[0.25em] text-accent-gold uppercase">Archives</h5>
            <div className="flex flex-col gap-2">
              {["Gallery", "Atelier Profile", "Materials provenance", "Before & After Library"].map((item) => (
                <a key={item} href="#" className="font-body text-[14px] text-secondary hover:text-white transition-colors duration-300">
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Column 4: Closing Motto */}
          <div className="space-y-4 md:text-right">
            <h5 className="font-label text-[11px] tracking-[0.25em] text-accent-gold uppercase">Legacy</h5>
            <p className="font-display text-[18px] text-white italic leading-relaxed">
              Spaces designed<br />to be remembered.
            </p>
          </div>
        </div>

        {/* Brand Big Typography */}
        <div className="relative pt-8 select-none">
          <h1 className="font-display text-[10vw] leading-none text-white opacity-5 tracking-[0.1em] text-center uppercase">
            NESTA
          </h1>
        </div>

        {/* Copyright info */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center border-t border-white/[0.03] pt-8">
          <span className="font-label text-[10px] tracking-[0.2em] text-secondary uppercase">
            © 2026 Nesta Architects. Architectural Permanence.
          </span>
          <div className="flex gap-6">
            {["Instagram", "Pinterest", "Journal", "Vimeo"].map((social) => (
              <a key={social} href="#" className="font-label text-[10px] tracking-[0.2em] text-secondary hover:text-accent-gold transition-colors duration-300 uppercase">
                {social}
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}

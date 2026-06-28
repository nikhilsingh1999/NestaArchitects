"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { projects } from "@/lib/data";
import SectionLabel from "@/ui/SectionLabel";
import GoldLine from "@/ui/GoldLine";

export default function ProjectsSection() {
  const [sliderProgress, setSliderProgress] = useState(0.5);

  return (
    <section id="projects" className="relative bg-background py-40 px-6 md:px-20 border-t border-white/[0.03]">
      <div className="max-w-7xl mx-auto flex flex-col gap-28">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div className="space-y-4">
            <SectionLabel number="02" title="Selected Archives" />
            <h2 className="font-display text-4xl md:text-7xl text-white uppercase leading-none tracking-tighter">
              ARCHIVES OF <br />
              <span className="italic text-accent-gold font-serif">SPATIAL EXCELLENCE</span>
            </h2>
          </div>
          <p className="font-body text-[14px] md:text-[16px] text-secondary max-w-sm leading-relaxed font-light">
            A curated showcase of high-end private residences, structural monographs, and culinary chambers engineered for luxury.
          </p>
        </div>

        {/* 100% Photorealistic Before/After Transformation Slider */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-surface/40 border border-white/[0.04] p-8 md:p-12 items-center rounded-sm">
          {/* Visual Dissolve Frame (Left 7 columns) */}
          <div className="lg:col-span-7 h-[45vh] md:h-[55vh] relative bg-[#0b0b0b] overflow-hidden border border-white/[0.03] select-none rounded-sm">
            
            {/* Blueprint Layer (Bottom) */}
            <div className="absolute inset-0 w-full h-full">
              <img
                src="/images/walkthrough/detail_blueprint.png"
                alt="Architectural Blueprint"
                className="w-full h-full object-cover brightness-75 contrast-125"
              />
            </div>

            {/* Completed Villa Layer (Top, clipped horizontally by progress) */}
            <div
              className="absolute inset-0 w-full h-full overflow-hidden transition-all duration-75"
              style={{ clipPath: `polygon(0 0, ${sliderProgress * 100}% 0, ${sliderProgress * 100}% 100%, 0 100%)` }}
            >
              <img
                src="/images/walkthrough/hero_exterior.png"
                alt="Completed Villa Render"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Slider bar overlay line */}
            <div
              className="absolute top-0 bottom-0 w-[1px] bg-accent-gold z-10 pointer-events-none"
              style={{ left: `${sliderProgress * 100}%` }}
            >
              {/* Slider thumb dot indicator */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-background border border-accent-gold flex items-center justify-center shadow-lg">
                <span className="text-[10px] text-accent-gold font-bold">↔</span>
              </div>
            </div>

            <div className="absolute top-4 left-6 z-20">
              <span className="font-label text-[9px] tracking-[0.25em] text-white/50 uppercase bg-black/40 backdrop-blur px-2.5 py-1.5 border border-white/10 rounded-sm">
                Interactive Dissolve Viewport
              </span>
            </div>

            {/* Labels */}
            <div className="absolute bottom-4 left-6 z-20 font-label text-[9px] tracking-[0.2em] text-white/70 bg-black/40 backdrop-blur px-3 py-1.5 border border-white/10 rounded-sm">
              DRAG SLIDER BELOW TO CRYSTALLIZE
            </div>
          </div>

          {/* Details & Slider Control (Right 5 columns) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="font-label text-[9px] tracking-[0.3em] text-accent-gold uppercase">
              STUDIO TRANSFORMATION
            </span>
            <h3 className="font-display text-3xl md:text-5xl text-white uppercase leading-tight">
              FROM COMPONENT WIRE TO LIVED RESIDENCE
            </h3>
            <p className="font-body text-[13px] text-secondary leading-relaxed font-light">
              We orchestrate spatial design in meticulous stages. Adjust the control to dissolve the boundaries between technical wireframe coordinates and the finished tactile textures of a completed villa.
            </p>

            <GoldLine className="opacity-10" />

            {/* Controls */}
            <div className="space-y-4">
              <div className="flex justify-between font-label text-[9px] tracking-[0.15em] text-secondary/50">
                <span>0.0 (TECHNICAL WIRE)</span>
                <span>1.0 (COMPLETED VILLA)</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={sliderProgress}
                onChange={(e) => setSliderProgress(parseFloat(e.target.value))}
                className="w-full h-[2px] bg-white/10 appearance-none cursor-pointer accent-accent-gold outline-none"
                style={{
                  background: `linear-gradient(to right, #C9A86A ${sliderProgress * 100}%, rgba(255,255,255,0.1) ${sliderProgress * 100}%)`
                }}
              />
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/[0.04] font-label text-[10px] text-secondary/50">
              <div>
                <span>Wire structure</span>
                <span className="text-white block mt-1">{(100 - sliderProgress * 100).toFixed(0)}%</span>
              </div>
              <div>
                <span>Texture mapping</span>
                <span className="text-white block mt-1">{(sliderProgress * 100).toFixed(0)}%</span>
              </div>
              <div>
                <span>Luminous level</span>
                <span className="text-white block mt-1">{(sliderProgress * 100).toFixed(0)}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Projects Cards List */}
        <div className="flex flex-col gap-32">
          {projects.map((project, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <div
                key={project.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center"
              >
                {/* Parallax Image Card */}
                <div
                  className={`lg:col-span-7 overflow-hidden bg-surface border border-white/[0.04] rounded-sm ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <motion.div
                    whileHover={{ scale: 1.015 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="relative w-full aspect-[16/10] md:aspect-[21/10] cursor-pointer"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 hover:brightness-100 transition-all duration-[1500ms]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-40" />
                  </motion.div>
                </div>

                {/* Info details */}
                <div
                  className={`lg:col-span-5 flex flex-col gap-6 ${
                    isEven ? "lg:order-2 lg:pl-12" : "lg:order-1 lg:pr-12"
                  }`}
                >
                  <span className="font-label text-[10px] tracking-[0.3em] text-accent-gold uppercase">
                    PROJECT {project.number}
                  </span>
                  
                  <h3 className="font-display text-3xl md:text-5xl text-white uppercase leading-tight">
                    {project.title}
                  </h3>

                  <p className="font-body text-[14px] text-secondary leading-relaxed font-light">
                    {project.description}
                  </p>

                  <GoldLine className="opacity-10" />

                  {/* Statistics Table */}
                  <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                    <div>
                      <span className="font-label text-[9px] tracking-[0.25em] text-secondary/40 uppercase block">
                        LOCATION
                      </span>
                      <span className="font-body text-[13px] text-white mt-1 block font-light">
                        {project.location}
                      </span>
                    </div>
                    <div>
                      <span className="font-label text-[9px] tracking-[0.25em] text-secondary/40 uppercase block">
                        AREA
                      </span>
                      <span className="font-body text-[13px] text-white mt-1 block font-light">
                        {project.area}
                      </span>
                    </div>
                    <div>
                      <span className="font-label text-[9px] tracking-[0.25em] text-secondary/40 uppercase block">
                        STYLE
                      </span>
                      <span className="font-body text-[13px] text-white mt-1 block font-light">
                        {project.style}
                      </span>
                    </div>
                    <div>
                      <span className="font-label text-[9px] tracking-[0.25em] text-secondary/40 uppercase block">
                        COMPLETION YEAR
                      </span>
                      <span className="font-body text-[13px] text-white mt-1 block font-light">
                        {project.year}
                      </span>
                    </div>
                  </div>

                  <GoldLine className="opacity-10" />

                  <div className="pt-4">
                    <button className="font-label text-[10px] tracking-[0.25em] text-accent-gold hover:text-white uppercase transition-colors duration-300 border-b border-accent-gold/20 hover:border-white pb-1 inline-block cursor-pointer">
                      VIEW PROJECT MONOGRAPH
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

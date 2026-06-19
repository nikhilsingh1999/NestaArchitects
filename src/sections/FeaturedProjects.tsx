"use client";

import React from "react";
import { motion } from "framer-motion";
import { projects } from "@/lib/data";
import SectionLabel from "@/ui/SectionLabel";
import ImageMask from "@/ui/ImageMask";
import GoldLine from "@/ui/GoldLine";

export default function FeaturedProjects() {
  return (
    <section id="portfolio" className="relative bg-background py-32 px-6 md:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-20">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <SectionLabel number="03" title="Archives" />
          <h2 className="font-display text-4xl md:text-6xl text-white uppercase tracking-tighter">
            Selected Works
          </h2>
        </div>

        {/* Projects List */}
        <div className="flex flex-col gap-32">
          {projects.map((project, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <div
                key={project.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                {/* Visual Image Mask (Left/Right placement) */}
                <div
                  className={`lg:col-span-7 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <ImageMask
                    src={project.image}
                    alt={project.title}
                    aspectRatio="aspect-[16/10] md:aspect-[21/10]"
                  />
                </div>

                {/* Details Card */}
                <div
                  className={`lg:col-span-5 flex flex-col gap-6 ${
                    isEven ? "lg:order-2 lg:pl-12" : "lg:order-1 lg:pr-12"
                  }`}
                >
                  <span className="font-label text-[10px] tracking-[0.3em] text-accent-gold uppercase">
                    Project {project.number}
                  </span>
                  
                  <h3 className="font-display text-3xl md:text-5xl text-white uppercase leading-tight">
                    {project.title}
                  </h3>

                  <p className="font-body text-[14px] text-secondary leading-relaxed font-light">
                    {project.description}
                  </p>

                  <GoldLine className="my-2 opacity-20" />

                  {/* Metadata Table */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="font-label text-[9px] tracking-[0.2em] text-secondary/60 uppercase block">
                        Location
                      </span>
                      <span className="font-body text-[13px] text-white">
                        {project.location}
                      </span>
                    </div>
                    <div>
                      <span className="font-label text-[9px] tracking-[0.2em] text-secondary/60 uppercase block">
                        Area
                      </span>
                      <span className="font-body text-[13px] text-white">
                        {project.area}
                      </span>
                    </div>
                    <div>
                      <span className="font-label text-[9px] tracking-[0.2em] text-secondary/60 uppercase block">
                        Style
                      </span>
                      <span className="font-body text-[13px] text-white">
                        {project.style}
                      </span>
                    </div>
                    <div>
                      <span className="font-label text-[9px] tracking-[0.2em] text-secondary/60 uppercase block">
                        Year
                      </span>
                      <span className="font-body text-[13px] text-white">
                        {project.year}
                      </span>
                    </div>
                  </div>

                  <GoldLine className="my-2 opacity-20" />

                  <div className="pt-4">
                    <button className="font-label text-[11px] tracking-[0.2em] text-accent-gold hover:text-white uppercase transition-colors duration-300 border-b border-accent-gold/20 hover:border-white pb-1 inline-block cursor-pointer">
                      View Project Details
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

"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { kitchenConfiguratorOptions } from "@/lib/data";
import SectionLabel from "@/ui/SectionLabel";
import GlassPanel from "@/ui/GlassPanel";

const SceneCanvas = dynamic(() => import("@/three/SceneCanvas"), { ssr: false });
const KitchenModelScene = dynamic(() => import("@/three/KitchenModelScene"), { ssr: false });

export default function KitchenConfigurator() {
  const [selectedFinish, setSelectedFinish] = useState("dark-walnut");
  const [selectedCountertop, setSelectedCountertop] = useState("calacatta");
  const [selectedHandle, setSelectedHandle] = useState("brushed-gold");
  const [selectedLighting, setSelectedLighting] = useState<"warm" | "stealth" | "daylight">("warm");

  const activeFinish = kitchenConfiguratorOptions.finishes.find((f) => f.id === selectedFinish) || kitchenConfiguratorOptions.finishes[0];
  const activeCountertop = kitchenConfiguratorOptions.countertops.find((c) => c.id === selectedCountertop) || kitchenConfiguratorOptions.countertops[0];
  const activeHandle = kitchenConfiguratorOptions.handles.find((h) => h.id === selectedHandle) || kitchenConfiguratorOptions.handles[0];

  return (
    <section className="relative bg-surface py-32 px-6 md:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <SectionLabel number="11" title="Configurator" />
          <h2 className="font-display text-4xl md:text-6xl text-white uppercase tracking-tighter">
            Kitchen Configurator
          </h2>
        </div>

        {/* Configurator UI Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* 3D Visualizer Canvas (Left 8 columns) */}
          <div className="lg:col-span-8 h-[55vh] md:h-[65vh] bg-[#0c0c0c] border border-white/[0.04] relative">
            <div className="absolute top-4 left-6 z-10">
              <span className="font-label text-[9px] tracking-[0.2em] text-secondary/40 uppercase">
                Active Architectural Mockup
              </span>
            </div>

            {/* R3F Configurable Scene */}
            <div className="w-full h-full">
              <SceneCanvas camera={{ position: [0, 1.2, 3.4], fov: 50 }}>
                <KitchenModelScene
                  finishColor={activeFinish.value}
                  countertopColor={activeCountertop.value}
                  handleColor={activeHandle.value}
                  lightingMood={selectedLighting}
                />
              </SceneCanvas>
            </div>

            {/* Configured Status Bar */}
            <div className="absolute bottom-4 left-6 flex gap-6 font-label text-[10px] tracking-[0.1em] text-secondary/60 bg-background/50 backdrop-blur-sm p-4 hidden md:flex">
              <div>
                <span>Cabinet:</span> <span className="text-white uppercase">{activeFinish.name}</span>
              </div>
              <div className="w-[1px] bg-white/10" />
              <div>
                <span>Stone:</span> <span className="text-white uppercase">{activeCountertop.name}</span>
              </div>
              <div className="w-[1px] bg-white/10" />
              <div>
                <span>Handle:</span> <span className="text-white uppercase">{activeHandle.name}</span>
              </div>
            </div>
          </div>

          {/* Controls Panels (Right 4 columns) */}
          <div className="lg:col-span-4 flex flex-col justify-between bg-surface border border-white/[0.04] p-8 gap-8">
            <div className="space-y-6">
              <h3 className="font-display text-2xl text-white uppercase">Personalize Island</h3>
              <p className="font-body text-[13px] text-secondary leading-relaxed font-light">
                Compose your bespoke island configuration. Adjust cabinetry wood veneers, monolithic stone counters, custom handles, and ambient lighting states.
              </p>
            </div>

            {/* Selection Controls */}
            <div className="space-y-6 flex-1">
              
              {/* Cabinet Finish */}
              <div className="space-y-3">
                <span className="font-label text-[10px] tracking-[0.2em] text-secondary/60 uppercase block">
                  Cabinet Joinery
                </span>
                <div className="flex gap-2">
                  {kitchenConfiguratorOptions.finishes.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setSelectedFinish(f.id)}
                      className={`px-4 py-2 border font-label text-[10px] tracking-[0.1em] uppercase cursor-pointer transition-all duration-300 ${
                        selectedFinish === f.id
                          ? "border-accent-gold text-accent-gold bg-accent-gold/5"
                          : "border-white/5 text-secondary hover:border-white/20"
                      }`}
                    >
                      {f.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Countertop Stone */}
              <div className="space-y-3">
                <span className="font-label text-[10px] tracking-[0.2em] text-secondary/60 uppercase block">
                  Monolithic Countertop
                </span>
                <div className="flex gap-2">
                  {kitchenConfiguratorOptions.countertops.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setSelectedCountertop(c.id)}
                      className={`px-4 py-2 border font-label text-[10px] tracking-[0.1em] uppercase cursor-pointer transition-all duration-300 ${
                        selectedCountertop === c.id
                          ? "border-accent-gold text-accent-gold bg-accent-gold/5"
                          : "border-white/5 text-secondary hover:border-white/20"
                      }`}
                    >
                      {c.name.split(" ")[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Handles Metal */}
              <div className="space-y-3">
                <span className="font-label text-[10px] tracking-[0.2em] text-secondary/60 uppercase block">
                  Metal Profiles
                </span>
                <div className="flex gap-2">
                  {kitchenConfiguratorOptions.handles.map((h) => (
                    <button
                      key={h.id}
                      onClick={() => setSelectedHandle(h.id)}
                      className={`px-4 py-2 border font-label text-[10px] tracking-[0.1em] uppercase cursor-pointer transition-all duration-300 ${
                        selectedHandle === h.id
                          ? "border-accent-gold text-accent-gold bg-accent-gold/5"
                          : "border-white/5 text-secondary hover:border-white/20"
                      }`}
                    >
                      {h.name.split(" ")[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Lighting Mood */}
              <div className="space-y-3">
                <span className="font-label text-[10px] tracking-[0.2em] text-secondary/60 uppercase block">
                  Atmospheric Glow
                </span>
                <div className="flex gap-2">
                  {(["warm", "stealth", "daylight"] as const).map((l) => (
                    <button
                      key={l}
                      onClick={() => setSelectedLighting(l)}
                      className={`px-4 py-2 border font-label text-[10px] tracking-[0.1em] uppercase cursor-pointer transition-all duration-300 ${
                        selectedLighting === l
                          ? "border-accent-gold text-accent-gold bg-accent-gold/5"
                          : "border-white/5 text-secondary hover:border-white/20"
                      }`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            <div className="pt-4 border-t border-white/[0.04]">
              <span className="font-label text-[9px] tracking-[0.2em] text-secondary/40 uppercase block">
                Configurations are customizable by invitation.
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

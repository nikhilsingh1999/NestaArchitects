"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, RefreshCw } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionLabel from "@/ui/SectionLabel";
import GoldLine from "@/ui/GoldLine";

// Register ScrollTrigger client-side
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface SectionData {
  number: string;
  tag: string;
  title: string;
  description: string;
  image: string;
}

const sections: SectionData[] = [
  {
    number: "01",
    tag: "Hero Monograph",
    title: "THE NESTA VILLA",
    description: "An architectural masterpiece in Beverly Hills, sculpted from natural stone, raw concrete, and floor-to-ceiling glass.",
    image: "/images/walkthrough/hero_exterior.png"
  },
  {
    number: "02",
    tag: "Approach Facade",
    title: "CRAFTING EXTRAORDINARY SPACES",
    description: "Witness modern structural lines interface with quiet organic details, composing a timeless, clean silhouette.",
    image: "/images/walkthrough/approach_facade.png"
  },
  {
    number: "03",
    tag: "Entrance Pivot",
    title: "THE SPATIAL THRESHOLD",
    description: "The premium walnut wood pivot door opens automatically. Cross into a quiet interior sanctuary of light and volume.",
    image: "/images/walkthrough/entrance_door.png"
  },
  {
    number: "04",
    tag: "Grand Lobby",
    title: "A MONUMENTAL VOLUME",
    description: "Double-height travertine slab walls meet a polished Italian marble floor and a custom floating crystal chandelier.",
    image: "/images/walkthrough/lobby_atrium.png"
  },
  {
    number: "05",
    tag: "Grand Salon",
    title: "THE ART OF LIVING",
    description: "Low-profile charcoal mohair seating interfaces with a custom travertine fireplace projecting ambient heat.",
    image: "/images/walkthrough/living_room.png"
  },
  {
    number: "06",
    tag: "Stealth Kitchen",
    title: "CULINARY CHAMBERS",
    description: "High-performance operational culinary elements concealed behind floor-to-ceiling brushed oak pocket doors.",
    image: "/images/walkthrough/kitchen_island.png"
  },
  {
    number: "07",
    tag: "Nocturnal Suite",
    title: "SENSORY SANCTUARY",
    description: "Plush textured linen panels, low-level platform bed, and backlit fluted glass wardrobe shutters.",
    image: "/images/walkthrough/bedroom_suite.png"
  },
  {
    number: "08",
    tag: "Sunset Belvedere",
    title: "EXPANSION OF HORIZON",
    description: "A glass-bounded balcony framing high-contrast interior warmth and a breathtaking sunset horizon over the infinity pool.",
    image: "/images/walkthrough/balcony_infinity.png"
  }
];

const hotspotInfo: Record<string, { title: string; desc: string; image: string; top: string; left: string }> = {
  kitchen: {
    title: "Stealth Kitchen Island",
    desc: "A monolithic block of volcanic basalt, topped with a 50mm slab of honed Calacatta marble. All fixtures are finished in brushed champagne gold.",
    image: "/images/hotspots/detail_kitchen.png",
    top: "60%",
    left: "30%"
  },
  wardrobes: {
    title: "Backlit Oak Wardrobe",
    desc: "Bespoke floor-to-ceiling closets lined with sandy oak veneer and fitted with fluted glass pivot doors. Integrated smart illumination glows on approach.",
    image: "/images/hotspots/detail_wardrobes.png",
    top: "40%",
    left: "75%"
  },
  ceiling: {
    title: "Acoustic Plaster Ceiling",
    desc: "A double-height architectural ceiling treated with hand-applied acoustic limewash, optimizing reverberation and light dispersion.",
    image: "/images/hotspots/detail_ceiling.png",
    top: "20%",
    left: "50%"
  },
  lighting: {
    title: "Designer Chandelier Grid",
    desc: "A custom modular satin brass pendant light system, casting a warm 2700K ambient wash over the marble threshold.",
    image: "/images/hotspots/detail_lighting.png",
    top: "25%",
    left: "35%"
  },
  furniture: {
    title: "Charcoal Mohair Seating",
    desc: "Curated low-profile seating system upholstered in deep charcoal mohair, standing on solid stone plinth legs.",
    image: "/images/hotspots/detail_furniture.png",
    top: "70%",
    left: "55%"
  },
  flooring: {
    title: "Honed Travertine Slabs",
    desc: "Over-sized 1200x1200mm slabs of unfilled Italian travertine marble. Underfloor heating system provides soft thermal projection.",
    image: "/images/hotspots/detail_flooring.png",
    top: "85%",
    left: "45%"
  },
  bathroom: {
    title: "Monolithic Travertine Tub",
    desc: "Carved from a single continuous block of silver-grey travertine, matching the adjacent wall cladding and vanity layout.",
    image: "/images/hotspots/detail_bathroom.png",
    top: "55%",
    left: "80%"
  }
};

export default function CinematicWalkthrough() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pinPanelRef = useRef<HTMLDivElement>(null);
  
  const imagesRef = useRef<HTMLDivElement[]>([]);
  const textBlocksRef = useRef<HTMLDivElement[]>([]);
  const hotspotsTextRef = useRef<HTMLDivElement>(null);
  const hotspotsOverlayRef = useRef<HTMLDivElement>(null);
  
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);
  const [showHotspotInterface, setShowHotspotInterface] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const pinPanel = pinPanelRef.current;
    if (!container || !pinPanel) return;

    // Create GSAP ScrollTrigger timeline to handle pinning and camera drifts
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
        pin: pinPanel,
        anticipatePin: 1,
        onUpdate: (self) => {
          const prog = self.progress;
          setScrollProgress(prog);
          
          // Toggle interactive UI state
          if (prog >= 0.78 && prog < 0.94) {
            setShowHotspotInterface(true);
          } else {
            setShowHotspotInterface(false);
            setActiveHotspot(null);
          }
        }
      }
    });

    // Initialize CSS/GSAP properties for all layers
    gsap.set(imagesRef.current.slice(1), { opacity: 0 });
    gsap.set(textBlocksRef.current.slice(1), { opacity: 0, y: 30, filter: "blur(5px)" });
    gsap.set(hotspotsTextRef.current, { opacity: 0, y: 30, filter: "blur(5px)" });
    gsap.set(hotspotsOverlayRef.current, { opacity: 0, y: 20 });

    // Section 1 (Hero) initial camera zoom
    tl.to(imagesRef.current[0], { scale: 1.06, x: -15, y: 8, duration: 1 }, 0);

    // Loop to build cross-fades and pans
    for (let i = 1; i < sections.length; i++) {
      const startTime = i;
      
      // Cross-fade images
      tl.to(imagesRef.current[i - 1], { opacity: 0, duration: 0.35 }, startTime - 0.15);
      tl.to(imagesRef.current[i], { opacity: 1, duration: 0.35 }, startTime - 0.15);
      
      // Subtle zoom/pan camera moves for current section
      tl.to(imagesRef.current[i], { scale: 1.06, x: -15, y: 8, duration: 1 }, startTime);

      // Cross-fade editorial texts
      tl.to(textBlocksRef.current[i - 1], { opacity: 0, y: -20, filter: "blur(4px)", duration: 0.35 }, startTime - 0.2);
      tl.to(textBlocksRef.current[i], { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.35 }, startTime - 0.05);
    }

    // Transition to Hotspots Showcase (Balcony Stage)
    const hotspotsStart = sections.length; // 8
    tl.to(textBlocksRef.current[7], { opacity: 0, y: -20, filter: "blur(4px)", duration: 0.35 }, hotspotsStart - 0.2);
    tl.to(hotspotsTextRef.current, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.35 }, hotspotsStart - 0.05);
    
    // Fade in the hotspots dots overlay
    tl.to(hotspotsOverlayRef.current, { opacity: 1, y: 0, duration: 0.4 }, hotspotsStart - 0.1);

    // Hold the screen pinned for exploration space
    tl.to({}, { duration: 1.5 });

    // Fade out pin panel at the very end (reveals projects section below)
    tl.to(pinPanel, { opacity: 0, duration: 0.6 });

    return () => {
      if (tl.scrollTrigger) tl.scrollTrigger.kill();
      tl.kill();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[1000vh] bg-background"
      id="cinematic-walkthrough"
    >
      {/* Pinned Viewport Container managed by GSAP */}
      <div
        ref={pinPanelRef}
        className="w-full h-screen overflow-hidden flex flex-col justify-between z-30 pointer-events-none relative bg-[#0a0a0a]"
      >
        {/* Layered Renders container */}
        <div className="absolute inset-0 w-full h-full z-0 pointer-events-auto bg-[#0a0a0a]">
          {/* Render 8 walkthrough images */}
          {sections.map((sec, idx) => (
            <div
              key={sec.number}
              ref={el => { if (el) imagesRef.current[idx] = el; }}
              className="absolute inset-0 w-full h-full"
            >
              <img
                src={sec.image}
                alt={sec.title}
                className="w-full h-full object-cover"
              />
            </div>
          ))}

          {/* Hotspots Close-Up overlay (Smoothly cross-fades over the active balcony render) */}
          <AnimatePresence mode="wait">
            {activeHotspot && hotspotInfo[activeHotspot] && (
              <motion.div
                initial={{ opacity: 0, filter: "blur(8px)", scale: 1.08 }}
                animate={{ opacity: 1, filter: "blur(0px)", scale: 1.02 }}
                exit={{ opacity: 0, filter: "blur(8px)", scale: 1.08 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full z-[15] pointer-events-auto"
              >
                <img
                  src={hotspotInfo[activeHotspot].image}
                  alt={hotspotInfo[activeHotspot].title}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Golden hour film grain & vignette */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.6))] pointer-events-none z-[16]" />
        </div>

        {/* Ambient Dark Gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#111111]/45 via-transparent to-[#111111]/70 pointer-events-none z-10" />

        {/* Floating particles background overlay (slow wind drift) */}
        <div className="absolute inset-0 pointer-events-none z-[12] opacity-30">
          <svg width="100%" height="100%">
            <circle cx="20%" cy="30%" r="2" fill="#C9A86A" className="animate-pulse" />
            <circle cx="80%" cy="15%" r="1" fill="#C9A86A" />
            <circle cx="45%" cy="80%" r="1.5" fill="#C9A86A" />
            <circle cx="15%" cy="75%" r="2.5" fill="#C9A86A" className="animate-pulse" />
            <circle cx="88%" cy="60%" r="2" fill="#C9A86A" />
          </svg>
        </div>

        {/* Top Header Panel (Glassmorphic Top Bar) */}
        <div className="relative w-full flex justify-between items-center px-6 md:px-16 py-6 z-20 pointer-events-auto">
          <div className="flex flex-col">
            <span className="font-display text-2xl text-white tracking-[0.25em]">NESTA</span>
            <span className="font-label text-[8px] tracking-[0.3em] text-accent-gold uppercase mt-1">ARCHITECTS</span>
          </div>

          {/* Quick Stats / Navigation */}
          <div className="hidden lg:flex gap-8 text-[9px] font-label tracking-[0.2em] text-secondary/60">
            {sections.map((sec) => (
              <span key={sec.number}>
                {sec.tag.toUpperCase()}
              </span>
            ))}
            <span>
              SPECIFICATIONS
            </span>
          </div>
        </div>

        {/* Interactive Floating Hotspot Dots (Only visible at Balcony stage when no detail is selected) */}
        <div className="absolute inset-0 z-[18] pointer-events-none">
          <AnimatePresence>
            {showHotspotInterface && !activeHotspot && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full h-full relative"
              >
                {Object.entries(hotspotInfo).map(([key, info]) => (
                  <motion.button
                    key={key}
                    onClick={() => setActiveHotspot(key)}
                    style={{ top: info.top, left: info.left }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-accent-gold/20 border border-accent-gold flex items-center justify-center pointer-events-auto cursor-pointer group shadow-lg"
                    whileHover={{ scale: 1.2, backgroundColor: "rgba(201, 168, 106, 0.4)" }}
                  >
                    <span className="w-2.5 h-2.5 bg-accent-gold rounded-full group-hover:scale-110 transition-transform" />
                    
                    {/* Floating Label */}
                    <span className="absolute top-10 scale-0 group-hover:scale-100 bg-background/90 text-white font-label text-[9px] tracking-[0.15em] uppercase px-2.5 py-1.5 border border-white/10 rounded backdrop-blur whitespace-nowrap transition-transform duration-300">
                      {info.title}
                    </span>
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Main Content Layout Overlay */}
        <div className="relative w-full flex-grow flex items-end p-6 md:p-16 z-20">
          <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-8">
            
            {/* Left side: Editorial text container */}
            <div className="w-full md:max-w-xl pointer-events-auto relative h-[220px]">
              
              {/* Render 8 section text overlays */}
              {sections.map((sec, idx) => (
                <div
                  key={sec.number}
                  ref={el => { if (el) textBlocksRef.current[idx] = el; }}
                  className="absolute inset-0 flex flex-col justify-end space-y-4"
                >
                  <SectionLabel number={sec.number} title={sec.tag} />
                  
                  <h1 className="font-display text-4xl md:text-6xl text-white uppercase leading-[1.05] tracking-tight">
                    {sec.title}
                  </h1>

                  <p className="font-body text-[14px] md:text-[16px] text-secondary leading-relaxed font-light">
                    {sec.description}
                  </p>
                </div>
              ))}

              {/* Interactive Showcase details panel */}
              <div
                ref={hotspotsTextRef}
                className="absolute inset-0 flex flex-col justify-end space-y-6"
              >
                <SectionLabel number="09" title="INTERIOR SPECIFICATIONS" />
                
                <h2 className="font-display text-4xl md:text-5xl text-white uppercase leading-none">
                  {activeHotspot ? hotspotInfo[activeHotspot].title : "INTERACTIVE ATELIER SHOWCASE"}
                </h2>

                <p className="font-body text-[14px] md:text-[16px] text-secondary leading-relaxed font-light">
                  {activeHotspot
                    ? hotspotInfo[activeHotspot].desc
                    : "The cinematic camera rests at the sunset belvedere. Hover over the pulse hotspots floating in the scene or use the panel to analyze custom finishes."}
                </p>

                {activeHotspot && (
                  <button
                    onClick={() => setActiveHotspot(null)}
                    className="flex items-center gap-2 font-label text-[10px] tracking-[0.2em] text-accent-gold border-b border-accent-gold/20 hover:border-accent-gold pb-1 transition-all duration-300 uppercase cursor-pointer pointer-events-auto"
                  >
                    <RefreshCw size={11} className="animate-spin-slow" />
                    Close Focus / Return to Balcony
                  </button>
                )}
              </div>

            </div>

            {/* Right side: Actions / Hotspots Grid Menu */}
            <div className="w-full md:w-auto flex flex-col justify-end items-end pointer-events-auto">
              <div
                ref={hotspotsOverlayRef}
                className="flex flex-col items-stretch md:items-end gap-3"
              >
                <span className="font-label text-[9px] tracking-[0.2em] text-accent-gold uppercase mb-2 block text-center md:text-right">
                  SELECT MATERIAL SPECIFICATION
                </span>
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 justify-end max-w-md">
                  {Object.keys(hotspotInfo).map((key) => (
                    <button
                      key={key}
                      onClick={() => setActiveHotspot(key)}
                      className={`px-4 py-2.5 rounded-full border text-[10px] font-label tracking-[0.15em] uppercase transition-all duration-300 cursor-pointer ${
                        activeHotspot === key
                          ? "bg-accent-gold border-accent-gold text-background font-medium shadow-md"
                          : "bg-background/40 backdrop-blur-md border-white/10 text-white hover:border-accent-gold/50"
                      }`}
                    >
                      {key}
                    </button>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Panel (Scroll Indicator & Footer notes) */}
        <div className="relative w-full flex justify-between items-center px-6 md:px-16 py-6 z-20 pointer-events-none">
          <div className="font-label text-[8px] tracking-[0.2em] text-secondary/30 uppercase">
            © 2026 NESTA DESIGN STUDIO / ARCHITECTURAL PERMANENCE
          </div>

          {/* Scroll Down indicators */}
          <div className="flex items-center gap-3">
            <span className="font-label text-[8px] tracking-[0.25em] text-accent-gold uppercase animate-pulse">
              {scrollProgress < 0.78 ? "Scroll to walkthrough" : scrollProgress < 0.94 ? "Examine hotspots or scroll" : "Transitioning"}
            </span>
            <ChevronDown size={14} className="text-accent-gold animate-bounce" />
          </div>
        </div>

      </div>
    </div>
  );
}

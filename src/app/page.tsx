"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// Sections
import IntroSequence from "@/sections/IntroSequence";
import HeroSection from "@/sections/HeroSection";
import PhilosophySection from "@/sections/PhilosophySection";
import WalkthroughSection from "@/sections/WalkthroughSection";
import FeaturedProjects from "@/sections/FeaturedProjects";
import KitchenPortfolio from "@/sections/KitchenPortfolio";
import RoomExplorer from "@/sections/RoomExplorer";
import MaterialExperience from "@/sections/MaterialExperience";
import BeforeAfterTransformation from "@/sections/BeforeAfterTransformation";
import ServicesExperience from "@/sections/ServicesExperience";
import ProcessJourney from "@/sections/ProcessJourney";
import AIInteriorStudio from "@/sections/AIInteriorStudio";
import KitchenConfigurator from "@/sections/KitchenConfigurator";
import WardrobeFurnitureSection from "@/sections/WardrobeFurnitureSection";
import TestimonialsSection from "@/sections/TestimonialsSection";
import RecognitionSection from "@/sections/RecognitionSection";
import ConsultationSection from "@/sections/ConsultationSection";

export default function Home() {
  const [introFinished, setIntroFinished] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);

  // Custom cursor movement listener
  useEffect(() => {
    if (!introFinished) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    const handleMouseMove = (e: MouseEvent) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    };

    const handleMouseDown = () => {
      cursor.style.transform = "translate(-50%, -50%) scale(1.6)";
    };

    const handleMouseUp = () => {
      cursor.style.transform = "translate(-50%, -50%) scale(1)";
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [introFinished]);

  return (
    <>
      {/* Cinematic 3D Intro Sequence */}
      {!introFinished && (
        <IntroSequence onComplete={() => setIntroFinished(true)} />
      )}

      {/* Main Website Content */}
      {introFinished && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative min-h-screen bg-background"
        >
          {/* Custom Cursor (Hidden on touch devices) */}
          <div
            ref={cursorRef}
            className="custom-cursor hidden md:block"
          />

          <Navbar />
          
          <main>
            <HeroSection />
            <PhilosophySection />
            <WalkthroughSection />
            <FeaturedProjects />
            <KitchenPortfolio />
            <RoomExplorer />
            <MaterialExperience />
            <BeforeAfterTransformation />
            <ServicesExperience />
            <ProcessJourney />
            <AIInteriorStudio />
            <KitchenConfigurator />
            <WardrobeFurnitureSection />
            <TestimonialsSection />
            <RecognitionSection />
            <ConsultationSection />
          </main>

          <Footer />
        </motion.div>
      )}
    </>
  );
}

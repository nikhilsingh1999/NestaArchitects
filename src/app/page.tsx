"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// Cinematic Walkthrough & Premium Sections
import IntroSequence from "@/sections/IntroSequence";
import CinematicWalkthrough from "@/sections/CinematicWalkthrough";
import ProjectsSection from "@/sections/ProjectsSection";
import WhyChooseUsSection from "@/sections/WhyChooseUsSection";
import ServicesSection from "@/sections/ServicesSection";
import TestimonialsSection from "@/sections/TestimonialsSection";
import ContactSection from "@/sections/ContactSection";

export default function Home() {
  const [introFinished, setIntroFinished] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);

  // Custom cursor movement listener for desktop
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
      {/* Cinematic 3D Intro preloader */}
      {!introFinished && (
        <IntroSequence onComplete={() => setIntroFinished(true)} />
      )}

      {/* Main Premium Website Content */}
      {introFinished && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative min-h-screen bg-background"
        >
          {/* Custom Cursor (Hidden on touch devices) */}
          <div
            ref={cursorRef}
            className="custom-cursor hidden md:block"
          />

          <Navbar />
          
          <main>
            {/* Cinematic Scroll walkthrough */}
            <CinematicWalkthrough />

            {/* Traditional Web Sections */}
            <ProjectsSection />
            <WhyChooseUsSection />
            <ServicesSection />
            <TestimonialsSection />
            <ContactSection />
          </main>

          <Footer />
        </motion.div>
      )}
    </>
  );
}


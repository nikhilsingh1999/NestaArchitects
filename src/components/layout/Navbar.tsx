"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import MagneticButton from "@/ui/MagneticButton";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Atelier", href: "#philosophy" },
    { label: "Walkthrough", href: "#walkthrough" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Kitchens", href: "#kitchens" },
    { label: "Materials", href: "#materials" },
    { label: "Inquiry", href: "#consultation" },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 md:px-20 py-6 bg-background/20 backdrop-blur-md border-b border-white/[0.04]">
        {/* Brand Name */}
        <a
          href="#"
          className="font-display text-[20px] md:text-[24px] tracking-[0.15em] text-white uppercase hover:text-accent-gold transition-colors duration-500"
        >
          Nesta Architects
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-label text-[11px] tracking-[0.2em] text-secondary hover:text-white uppercase transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Menu Actions */}
        <div className="flex gap-4 items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white hover:text-accent-gold transition-colors duration-300 cursor-pointer p-2"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Fullscreen Overlay Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="fixed inset-0 bg-background/95 backdrop-blur-3xl z-40 flex flex-col justify-center items-center"
          >
            <div className="flex flex-col gap-8 text-center">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.label}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.08, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="font-display text-4xl md:text-6xl text-secondary hover:text-accent-gold transition-colors duration-300 block uppercase"
                  >
                    {link.label}
                  </a>
                </motion.div>
              ))}
            </div>
            
            <div className="absolute bottom-12 flex flex-col items-center gap-4">
              <span className="font-label text-[10px] tracking-[0.3em] text-outline uppercase opacity-60">
                Studio Provance
              </span>
              <span className="font-label text-[10px] tracking-[0.2em] text-accent-gold uppercase">
                Como / Milan / Zurich
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

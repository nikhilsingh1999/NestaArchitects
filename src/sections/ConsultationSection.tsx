"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import SectionLabel from "@/ui/SectionLabel";
import GlassPanel from "@/ui/GlassPanel";
import MagneticButton from "@/ui/MagneticButton";

export default function ConsultationSection() {
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    email: "",
    location: "",
    spaceType: "Residence",
    budget: "Premium",
    timeline: "3-6 Months",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="consultation" className="relative bg-background py-32 px-6 md:px-20 overflow-hidden">
      
      {/* Decorative background grid vector lines */}
      <div className="absolute inset-0 opacity-5 pointer-events-none z-0">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#FFFFFF" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto flex flex-col gap-16 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4">
          <SectionLabel number="14" title="Inquiry" className="justify-center" />
          <h2 className="font-display text-4xl md:text-6xl text-white uppercase leading-tight tracking-tighter">
            LET’S CREATE<br />SOMETHING <span className="italic text-accent-gold font-serif">EXTRAORDINARY</span>
          </h2>
          <p className="font-body text-[14px] md:text-[16px] text-secondary max-w-lg mx-auto leading-relaxed font-light">
            Begin a private consultation for your residence, villa, culinary chamber, custom joinery, or luxury interior transformation project.
          </p>
        </div>

        {/* Form Container */}
        <GlassPanel className="p-8 md:p-16">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12 space-y-6"
            >
              <span className="font-display text-3xl text-accent-gold uppercase block">
                Application Received
              </span>
              <p className="font-body text-[14px] text-secondary max-w-md mx-auto leading-relaxed font-light">
                Thank you for your interest in Nesta Architects. A design composer will review your spatial parameters and connect with you shortly.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Name */}
              <div className="flex flex-col gap-2">
                <label className="font-label text-[10px] tracking-[0.2em] text-accent-gold uppercase">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="ALEXANDER VANCE"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full bg-transparent border-b border-white/10 focus:border-accent-gold py-3 px-0 font-body text-[15px] text-white placeholder-secondary/30 outline-none transition-colors"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label className="font-label text-[10px] tracking-[0.2em] text-accent-gold uppercase">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="ALEXANDER@VANCE.COM"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full bg-transparent border-b border-white/10 focus:border-accent-gold py-3 px-0 font-body text-[15px] text-white placeholder-secondary/30 outline-none transition-colors"
                />
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-2">
                <label className="font-label text-[10px] tracking-[0.2em] text-accent-gold uppercase">
                  Contact Number
                </label>
                <input
                  type="tel"
                  placeholder="+41 44 123 45 67"
                  value={formState.phone}
                  onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                  className="w-full bg-transparent border-b border-white/10 focus:border-accent-gold py-3 px-0 font-body text-[15px] text-white placeholder-secondary/30 outline-none transition-colors"
                />
              </div>

              {/* Location */}
              <div className="flex flex-col gap-2">
                <label className="font-label text-[10px] tracking-[0.2em] text-accent-gold uppercase">
                  Project Location
                </label>
                <input
                  type="text"
                  placeholder="ZURICH, SWITZERLAND"
                  value={formState.location}
                  onChange={(e) => setFormState({ ...formState, location: e.target.value })}
                  className="w-full bg-transparent border-b border-white/10 focus:border-accent-gold py-3 px-0 font-body text-[15px] text-white placeholder-secondary/30 outline-none transition-colors"
                />
              </div>

              {/* Type of Space Select */}
              <div className="flex flex-col gap-2">
                <label className="font-label text-[10px] tracking-[0.2em] text-accent-gold uppercase">
                  Chamber Archetype
                </label>
                <select
                  value={formState.spaceType}
                  onChange={(e) => setFormState({ ...formState, spaceType: e.target.value })}
                  className="w-full bg-transparent border-b border-white/10 focus:border-accent-gold py-3 px-0 font-body text-[15px] text-white outline-none transition-colors"
                >
                  <option value="Residence" className="bg-surface text-white">Full Residence</option>
                  <option value="Villa" className="bg-surface text-white">Luxury Villa</option>
                  <option value="Kitchen" className="bg-surface text-white">Culinary Chamber</option>
                  <option value="Wardrobe" className="bg-surface text-white">Wardrobe System</option>
                </select>
              </div>

              {/* Estimated Budget Select */}
              <div className="flex flex-col gap-2">
                <label className="font-label text-[10px] tracking-[0.2em] text-accent-gold uppercase">
                  Investment Scope
                </label>
                <select
                  value={formState.budget}
                  onChange={(e) => setFormState({ ...formState, budget: e.target.value })}
                  className="w-full bg-transparent border-b border-white/10 focus:border-accent-gold py-3 px-0 font-body text-[15px] text-white outline-none transition-colors"
                >
                  <option value="Premium" className="bg-surface text-white">€150k - €300k</option>
                  <option value="Luxury" className="bg-surface text-white">€300k - €600k</option>
                  <option value="Monolith" className="bg-surface text-white">€600k+</option>
                </select>
              </div>

              {/* Message */}
              <div className="md:col-span-2 flex flex-col gap-2 pt-4">
                <label className="font-label text-[10px] tracking-[0.2em] text-accent-gold uppercase">
                  Spatial Vision Details
                </label>
                <textarea
                  rows={4}
                  placeholder="DESCRIBE THE EMOTION AND PROPORTION OF THE CHAMBER..."
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full bg-transparent border-b border-white/10 focus:border-accent-gold py-3 px-0 font-body text-[15px] text-white placeholder-secondary/30 outline-none transition-colors resize-none"
                />
              </div>

              {/* Submit CTA */}
              <div className="md:col-span-2 text-center pt-8">
                <MagneticButton className="px-16" onClick={() => {}} accent>
                  Request Private Invitation
                </MagneticButton>
              </div>

            </form>
          )}
        </GlassPanel>

      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Phone, MessageCircle, MapPin, Mail, Send } from "lucide-react";
import SectionLabel from "@/ui/SectionLabel";
import GlassPanel from "@/ui/GlassPanel";
import MagneticButton from "@/ui/MagneticButton";

export default function ContactSection() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    vision: "",
    spaceType: "villa",
    budget: "luxury"
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative bg-background py-32 px-6 md:px-20 overflow-hidden border-t border-white/[0.03]">
      
      {/* Decorative Blueprint/Grid Vector lines */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="contact-grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#FFFFFF" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#contact-grid)" />
        </svg>
      </div>

      {/* Atmospheric light glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-accent-gold/5 blur-[120px] rounded-full pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10">
        
        {/* Left Side: Detail & Contact Info (5 columns) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-12">
          <div className="space-y-6">
            <SectionLabel number="05" title="Atelier Connection" />
            <h2 className="font-display text-4xl md:text-6xl text-white uppercase leading-none tracking-tighter">
              COMMISSION A <br />
              <span className="italic text-accent-gold font-serif">PERMANENT SPACE</span>
            </h2>
            <p className="font-body text-[14px] md:text-[16px] text-secondary leading-relaxed font-light max-w-sm">
              We accept a limited number of residential commissions annually to ensure our rigorous standards of tactile craftsmanship are sustained.
            </p>
          </div>

          <div className="space-y-8 my-8 lg:my-0">
            {/* Address */}
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-accent-gold shrink-0 bg-surface">
                <MapPin size={16} />
              </div>
              <div>
                <span className="font-label text-[9px] tracking-[0.2em] text-secondary/40 uppercase block">Atelier Location</span>
                <span className="font-body text-[14px] text-white mt-1 block">
                  Seestrasse 84, 8002 Zurich, Switzerland
                </span>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-accent-gold shrink-0 bg-surface">
                <Mail size={16} />
              </div>
              <div>
                <span className="font-label text-[9px] tracking-[0.2em] text-secondary/40 uppercase block">Digital Mail</span>
                <span className="font-body text-[14px] text-white mt-1 block">
                  commissions@nesta-architects.com
                </span>
              </div>
            </div>

            {/* Telephone */}
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-accent-gold shrink-0 bg-surface">
                <Phone size={16} />
              </div>
              <div>
                <span className="font-label text-[9px] tracking-[0.2em] text-secondary/40 uppercase block">Direct Atelier Call</span>
                <span className="font-body text-[14px] text-white mt-1 block">
                  +41 44 123 45 67
                </span>
              </div>
            </div>
          </div>

          {/* Quick CTAs (WhatsApp & Call) */}
          <div className="flex flex-wrap gap-4">
            <a
              href="https://wa.me/41441234567"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-4 bg-emerald-950/30 border border-emerald-500/20 text-emerald-400 font-label text-[10px] tracking-[0.2em] uppercase rounded-full hover:bg-emerald-900/30 transition-all duration-300 cursor-pointer"
            >
              <MessageCircle size={14} />
              WhatsApp Studio
            </a>

            <a
              href="tel:+41441234567"
              className="flex items-center gap-3 px-6 py-4 bg-accent-gold/10 border border-accent-gold/20 text-accent-gold font-label text-[10px] tracking-[0.2em] uppercase rounded-full hover:bg-accent-gold/20 transition-all duration-300 cursor-pointer"
            >
              <Phone size={14} />
              Call Reception
            </a>
          </div>
        </div>

        {/* Right Side: Contact Form & Maps Grid (7 columns) */}
        <div className="lg:col-span-7 flex flex-col gap-10">
          
          <GlassPanel className="p-8 md:p-12 relative overflow-hidden bg-surface/30">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16 space-y-6"
              >
                <span className="font-display text-3xl text-accent-gold uppercase block">
                  APPLICATION RECEIVED
                </span>
                <p className="font-body text-[14px] text-secondary max-w-sm mx-auto leading-relaxed font-light">
                  Thank you for your spatial request. A designer composer will review your parameters and contact your office in 48 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="flex flex-col gap-2">
                    <label className="font-label text-[9px] tracking-[0.2em] text-accent-gold uppercase">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="ALEXANDER STERLING"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full bg-transparent border-b border-white/10 focus:border-accent-gold py-3 px-0 font-body text-[14px] text-white placeholder-secondary/35 outline-none transition-colors"
                    />
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-2">
                    <label className="font-label text-[9px] tracking-[0.2em] text-accent-gold uppercase">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="STERLING@VILLA.COM"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full bg-transparent border-b border-white/10 focus:border-accent-gold py-3 px-0 font-body text-[14px] text-white placeholder-secondary/35 outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Phone */}
                  <div className="flex flex-col gap-2">
                    <label className="font-label text-[9px] tracking-[0.2em] text-accent-gold uppercase">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+41 44 123 45 67"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      className="w-full bg-transparent border-b border-white/10 focus:border-accent-gold py-3 px-0 font-body text-[14px] text-white placeholder-secondary/35 outline-none transition-colors"
                    />
                  </div>

                  {/* Archetype */}
                  <div className="flex flex-col gap-2">
                    <label className="font-label text-[9px] tracking-[0.2em] text-accent-gold uppercase">Chamber Archetype</label>
                    <select
                      value={formState.spaceType}
                      onChange={(e) => setFormState({ ...formState, spaceType: e.target.value })}
                      className="w-full bg-transparent border-b border-white/10 focus:border-accent-gold py-3 px-0 font-body text-[14px] text-white outline-none transition-colors cursor-pointer"
                    >
                      <option value="villa" className="bg-[#121212] text-white">Full Residential Villa</option>
                      <option value="kitchen" className="bg-[#121212] text-white">Stealth Culinary Chamber</option>
                      <option value="wardrobe" className="bg-[#121212] text-white">Wardrobe Closet System</option>
                      <option value="commercial" className="bg-[#121212] text-white">Commercial Monograph</option>
                    </select>
                  </div>
                </div>

                {/* Spatial Vision */}
                <div className="flex flex-col gap-2">
                  <label className="font-label text-[9px] tracking-[0.2em] text-accent-gold uppercase">Spatial Vision</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="DESCRIBE THE EMOTIONAL AND STRUCTURAL PARAMETERS OF YOUR RESIDENCE..."
                    value={formState.vision}
                    onChange={(e) => setFormState({ ...formState, vision: e.target.value })}
                    className="w-full bg-transparent border-b border-white/10 focus:border-accent-gold py-3 px-0 font-body text-[14px] text-white placeholder-secondary/35 outline-none transition-colors resize-none"
                  />
                </div>

                <div className="text-center pt-4">
                  <MagneticButton className="px-12 w-full" onClick={() => {}} accent>
                    Submit Spatial Request
                  </MagneticButton>
                </div>
              </form>
            )}
          </GlassPanel>

          {/* Minimal styled Google Map Panel */}
          <div className="h-[30vh] w-full border border-white/[0.04] bg-[#0c0c0c] relative overflow-hidden">
            <div className="absolute top-4 left-6 z-10 pointer-events-none">
              <span className="font-label text-[9px] tracking-[0.2em] text-secondary/40 uppercase">Atelier Map Grid</span>
            </div>
            {/* Custom high-contrast Dark Mode Map embed */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2702.404283838035!2d8.530349476901844!3d47.365022871168434!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47900a006ec1c1f5%3A0xe54e6dd5612e3e57!2sSeestrasse%2084%2C%208002%20Z%C3%BCrich!5e0!3m2!1sen!2sch!4v1700000000000!5m2!1sen!2sch"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "grayscale(1) invert(0.92) contrast(1.1) brightness(0.85)" }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Atelier Map"
            />
          </div>

        </div>

      </div>
    </section>
  );
}

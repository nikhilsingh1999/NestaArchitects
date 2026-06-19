"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  accent?: boolean;
}

export default function MagneticButton({
  children,
  className = "",
  onClick,
  accent = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    const distanceX = clientX - centerX;
    const distanceY = clientY - centerY;

    // Limit translation distance to 20px
    x.set(distanceX * 0.35);
    y.set(distanceY * 0.35);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{ x: springX, y: springY }}
      className={`relative px-8 py-4 border font-label text-[12px] tracking-[0.2em] uppercase transition-colors duration-500 overflow-hidden group cursor-pointer ${
        accent
          ? "border-accent-gold/20 bg-accent-gold/10 text-accent-gold hover:bg-accent-gold/20"
          : "border-white/10 bg-transparent text-white hover:border-accent-gold/40 hover:bg-white/5"
      } ${className}`}
    >
      <span className="relative z-10 transition-transform duration-500 group-hover:scale-105 inline-block">
        {children}
      </span>
      {/* Glare effect inside button */}
      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-0" />
    </motion.button>
  );
}

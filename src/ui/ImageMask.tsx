"use client";

import React from "react";
import { motion } from "framer-motion";

interface ImageMaskProps {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: string;
}

export default function ImageMask({
  src,
  alt,
  className = "",
  aspectRatio = "aspect-[16/9]",
}: ImageMaskProps) {
  return (
    <div className={`relative overflow-hidden w-full ${aspectRatio} bg-surface ${className}`}>
      <motion.div
        initial={{ clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)" }}
        whileInView={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-full h-full relative"
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 2.5, ease: [0.25, 1, 0.5, 1] }}
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url(${src})` }}
          aria-label={alt}
        />
        {/* Soft elegant shadow overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent pointer-events-none" />
      </motion.div>
    </div>
  );
}

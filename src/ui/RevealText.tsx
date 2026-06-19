"use client";

import React from "react";
import { motion } from "framer-motion";
import { TEXT_REVEAL, STAGGER_CONTAINER } from "@/lib/animation";

interface RevealTextProps {
  text: string;
  tag?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  className?: string;
  delay?: number;
}

export default function RevealText({
  text,
  tag: Tag = "h2",
  className = "",
  delay = 0,
}: RevealTextProps) {
  // Split the text by lines (using <br /> or \n as indicators)
  const lines = text.split("\n");

  return (
    <Tag className={`${className} overflow-hidden`}>
      <motion.span
        variants={STAGGER_CONTAINER}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        transition={{ delayChildren: delay }}
        className="block"
      >
        {lines.map((line, idx) => (
          <span key={idx} className="block overflow-hidden pb-1 -mb-1">
            <motion.span
              variants={TEXT_REVEAL}
              className="inline-block origin-left"
            >
              {line}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

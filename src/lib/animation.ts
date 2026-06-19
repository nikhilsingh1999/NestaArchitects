import { Variants } from "framer-motion";

export const FADE_IN: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.2,
      ease: [0.25, 1, 0.5, 1], // easeOutQuint
    },
  },
};

export const STAGGER_CONTAINER: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

export const GLASS_ENTRANCE: Variants = {
  hidden: { opacity: 0, scale: 0.95, backdropFilter: "blur(0px)" },
  visible: {
    opacity: 1,
    scale: 1,
    backdropFilter: "blur(24px)",
    transition: {
      duration: 1.5,
      ease: [0.16, 1, 0.3, 1], // easeOutExpo
    },
  },
};

export const TEXT_REVEAL: Variants = {
  hidden: { y: "100%" },
  visible: {
    y: 0,
    transition: {
      duration: 1,
      ease: [0.215, 0.61, 0.355, 1], // easeOutCubic
    },
  },
};

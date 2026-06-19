"use client";

import React, { useEffect, useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";

interface SceneCanvasProps {
  children: React.ReactNode;
  className?: string;
  camera?: any;
}

function Loader() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-background/50 backdrop-blur-md z-50">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border-t-2 border-accent-gold rounded-full animate-spin" />
        <span className="font-label text-[10px] tracking-[0.2em] uppercase text-accent-gold">
          Calibrating Scene
        </span>
      </div>
    </div>
  );
}

export default function SceneCanvas({
  children,
  className = "",
  camera = { position: [0, 0, 5], fov: 75 },
}: SceneCanvasProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <div className={`w-full h-full relative ${className}`}>
      <Suspense fallback={<Loader />}>
        <Canvas
          dpr={[1, 1.5]} // Performance optimized DPR
          camera={camera}
          gl={{ antialias: true, alpha: true }}
        >
          {children}
        </Canvas>
      </Suspense>
    </div>
  );
}

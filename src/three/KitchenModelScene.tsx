"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface KitchenModelSceneProps {
  finishColor?: string;
  countertopColor?: string;
  handleColor?: string;
  lightingMood?: "warm" | "stealth" | "daylight";
}

export default function KitchenModelScene({
  finishColor = "#4e3629", // default dark walnut
  countertopColor = "#e5e2e1", // default calacatta
  handleColor = "#C9A86A", // default brass
  lightingMood = "warm",
}: KitchenModelSceneProps) {
  const modelRef = useRef<THREE.Group>(null);
  const islandRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();

    // Slow auto-rotation for display
    if (modelRef.current) {
      modelRef.current.rotation.y = elapsed * 0.12;
      modelRef.current.rotation.x = 0.1 + Math.sin(elapsed * 0.05) * 0.05;
    }
  });

  // Lighting parameters based on mood
  const getLightColor = () => {
    if (lightingMood === "warm") return "#C9A86A";
    if (lightingMood === "stealth") return "#a4b3b6";
    return "#ffffff";
  };

  return (
    <group ref={modelRef}>
      <ambientLight intensity={0.25} />
      <directionalLight position={[3, 5, 2]} intensity={1} />

      {/* Main Island Group */}
      <group position={[0, -0.4, 0]}>
        {/* Island Base (Cabinets) */}
        <mesh ref={islandRef} position={[0, 0.35, 0]}>
          <boxGeometry args={[2.4, 0.7, 1.2]} />
          <meshStandardMaterial color={finishColor} roughness={0.6} metalness={0.1} />
        </mesh>

        {/* Countertop Slab */}
        <mesh position={[0, 0.725, 0]}>
          <boxGeometry args={[2.46, 0.06, 1.26]} />
          <meshStandardMaterial color={countertopColor} roughness={0.15} metalness={0.1} />
        </mesh>

        {/* Dynamic Handle Bar Strips */}
        {handleColor !== "transparent" && (
          <group position={[0, 0.65, 0.61]}>
            {/* Top drawer line */}
            <mesh>
              <boxGeometry args={[2.3, 0.02, 0.015]} />
              <meshStandardMaterial color={handleColor} metalness={0.9} roughness={0.2} />
            </mesh>
            {/* Vertical divisions */}
            <mesh position={[-0.78, -0.25, 0]}>
              <boxGeometry args={[0.015, 0.4, 0.015]} />
              <meshStandardMaterial color={handleColor} metalness={0.9} roughness={0.2} />
            </mesh>
            <mesh position={[0.78, -0.25, 0]}>
              <boxGeometry args={[0.015, 0.4, 0.015]} />
              <meshStandardMaterial color={handleColor} metalness={0.9} roughness={0.2} />
            </mesh>
          </group>
        )}

        {/* Plinth Base */}
        <mesh position={[0, 0.05, 0]}>
          <boxGeometry args={[2.2, 0.1, 1.0]} />
          <meshStandardMaterial color="#0b0b0b" roughness={0.9} />
        </mesh>
      </group>

      {/* Back Wall Cabinets (Reference backdrop) */}
      <group position={[0, 0.5, -1.8]}>
        {/* Main Cabinet body */}
        <mesh>
          <boxGeometry args={[3.2, 2.2, 0.6]} />
          <meshStandardMaterial color="#111111" roughness={0.8} />
        </mesh>
        {/* Recessed shelf/backsplash */}
        <mesh position={[0, 0.2, 0.26]}>
          <boxGeometry args={[2.0, 0.6, 0.1]} />
          <meshStandardMaterial color={countertopColor} roughness={0.2} />
        </mesh>
        {/* Integrated light inside recess */}
        <pointLight
          position={[0, 0.45, 0.28]}
          intensity={1.8}
          distance={2}
          color={getLightColor()}
        />
      </group>

      {/* Pendant Lights above the island */}
      <group position={[0, 1.5, 0]}>
        {/* Left Pendant */}
        <group position={[-0.6, 0, 0]}>
          <mesh>
            <cylinderGeometry args={[0.01, 0.01, 0.8, 8]} />
            <meshStandardMaterial color="#1a1a1a" />
          </mesh>
          <mesh position={[0, -0.4, 0]}>
            <coneGeometry args={[0.08, 0.15, 16]} />
            <meshStandardMaterial color={handleColor !== "transparent" ? handleColor : "#555"} metalness={0.8} />
          </mesh>
          <pointLight position={[0, -0.5, 0]} intensity={1.5} distance={3} color={getLightColor()} />
        </group>

        {/* Right Pendant */}
        <group position={[0.6, 0, 0]}>
          <mesh>
            <cylinderGeometry args={[0.01, 0.01, 0.8, 8]} />
            <meshStandardMaterial color="#1a1a1a" />
          </mesh>
          <mesh position={[0, -0.4, 0]}>
            <coneGeometry args={[0.08, 0.15, 16]} />
            <meshStandardMaterial color={handleColor !== "transparent" ? handleColor : "#555"} metalness={0.8} />
          </mesh>
          <pointLight position={[0, -0.5, 0]} intensity={1.5} distance={3} color={getLightColor()} />
        </group>
      </group>
    </group>
  );
}

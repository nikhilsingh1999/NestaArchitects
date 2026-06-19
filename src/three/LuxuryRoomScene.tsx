"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function LuxuryRoomScene() {
  const roomRef = useRef<THREE.Group>(null);
  const fireLightRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Soft camera-pan rotation relative to mouse
    if (roomRef.current) {
      roomRef.current.rotation.y = THREE.MathUtils.lerp(
        roomRef.current.rotation.y,
        state.pointer.x * 0.15,
        0.05
      );
      roomRef.current.rotation.x = THREE.MathUtils.lerp(
        roomRef.current.rotation.x,
        0.1 + state.pointer.y * 0.05,
        0.05
      );
    }

    // Flicker fireplace light
    if (fireLightRef.current) {
      fireLightRef.current.intensity = 1.5 + Math.sin(time * 8) * 0.3 + Math.cos(time * 15) * 0.1;
    }
  });

  return (
    <group ref={roomRef}>
      {/* Fog for cinematic atmosphere */}
      <fog attach="fog" args={["#0A0A0A", 3, 10]} />

      {/* Ambient and directional lights */}
      <ambientLight intensity={0.15} />
      <directionalLight position={[5, 10, 3]} intensity={0.8} color="#ffffff" />
      <directionalLight position={[-5, 5, -5]} intensity={0.2} color="#C9A86A" />

      {/* FLOOR */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#141414" roughness={0.2} metalness={0.1} />
      </mesh>

      {/* BACK WALL */}
      <mesh position={[0, 1.5, -4]}>
        <planeGeometry args={[10, 5]} />
        <meshStandardMaterial color="#0e0e0e" roughness={0.9} />
      </mesh>

      {/* LEFT WALL */}
      <mesh position={[-4, 1.5, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[10, 5]} />
        <meshStandardMaterial color="#0d0d0d" roughness={0.8} />
      </mesh>

      {/* FIREPLACE BLOCK */}
      <group position={[0, -0.6, -3.8]}>
        <mesh>
          <boxGeometry args={[3, 0.8, 0.4]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.6} />
        </mesh>
        {/* Fireplace Hearth glowing box */}
        <mesh position={[0, 0, 0.21]}>
          <boxGeometry args={[1.5, 0.3, 0.05]} />
          <meshBasicMaterial color="#e65c00" />
        </mesh>
        {/* Fire light glow */}
        <pointLight
          ref={fireLightRef}
          position={[0, 0.2, 0.3]}
          distance={4}
          color="#ff7700"
          intensity={1.5}
        />
      </group>

      {/* SCULPTURAL ACCENT LINES (Gold rods) */}
      <mesh position={[2, 1.5, -3.9]}>
        <cylinderGeometry args={[0.015, 0.015, 4, 8]} />
        <meshStandardMaterial color="#C9A86A" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[2.2, 1.5, -3.9]}>
        <cylinderGeometry args={[0.015, 0.015, 4, 8]} />
        <meshStandardMaterial color="#C9A86A" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[-2, 1.5, -3.9]}>
        <cylinderGeometry args={[0.015, 0.015, 4, 8]} />
        <meshStandardMaterial color="#C9A86A" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* MINIMALIST SOFA SECTION */}
      <group position={[0, -0.7, -1]}>
        {/* Base */}
        <mesh position={[0, 0.1, 0]}>
          <boxGeometry args={[3.2, 0.2, 1.2]} />
          <meshStandardMaterial color="#161616" roughness={0.5} />
        </mesh>
        {/* Seat Cushions */}
        <mesh position={[-0.75, 0.25, 0.05]}>
          <boxGeometry args={[1.4, 0.25, 1]} />
          <meshStandardMaterial color="#222222" roughness={0.7} />
        </mesh>
        <mesh position={[0.75, 0.25, 0.05]}>
          <boxGeometry args={[1.4, 0.25, 1]} />
          <meshStandardMaterial color="#222222" roughness={0.7} />
        </mesh>
        {/* Backrest */}
        <mesh position={[0, 0.55, -0.45]}>
          <boxGeometry args={[3.2, 0.6, 0.3]} />
          <meshStandardMaterial color="#1d1d1d" roughness={0.7} />
        </mesh>
      </group>

      {/* COFFEE TABLE */}
      <group position={[0, -0.85, 0.6]}>
        {/* Table Top (Glass) */}
        <mesh position={[0, 0.2, 0]}>
          <boxGeometry args={[1.4, 0.05, 0.8]} />
          <meshPhysicalMaterial
            transparent
            opacity={0.3}
            roughness={0.1}
            metalness={0.1}
            transmission={0.9}
            ior={1.5}
            color="#C9A86A"
          />
        </mesh>
        {/* Stone block leg */}
        <mesh position={[-0.4, 0.08, 0]}>
          <boxGeometry args={[0.3, 0.16, 0.6]} />
          <meshStandardMaterial color="#d8c3a5" roughness={0.9} />
        </mesh>
        <mesh position={[0.4, 0.08, 0]}>
          <boxGeometry args={[0.3, 0.16, 0.6]} />
          <meshStandardMaterial color="#d8c3a5" roughness={0.9} />
        </mesh>
      </group>
    </group>
  );
}

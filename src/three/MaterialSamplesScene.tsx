"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface MaterialSamplesSceneProps {
  color: string;
  roughness: number;
  metalness: number;
}

export default function MaterialSamplesScene({
  color,
  roughness,
  metalness,
}: MaterialSamplesSceneProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();

    if (meshRef.current) {
      // Float up and down slowly
      meshRef.current.position.y = Math.sin(elapsed * 1.5) * 0.12;

      // Slow orbital rotate
      meshRef.current.rotation.y = elapsed * 0.25;
      meshRef.current.rotation.x = Math.cos(elapsed * 0.2) * 0.15;
    }
  });

  return (
    <group>
      <ambientLight intensity={0.2} />
      <pointLight position={[3, 4, 3]} intensity={2.5} color="#ffffff" />
      <pointLight position={[-3, -2, -2]} intensity={0.5} color="#C9A86A" />

      {/* Floating 3D Material Slab */}
      <mesh ref={meshRef} castShadow receiveShadow>
        <boxGeometry args={[1.5, 2.2, 0.15]} />
        <meshPhysicalMaterial
          color={color}
          roughness={roughness}
          metalness={metalness}
          clearcoat={roughness < 0.3 ? 1.0 : 0.0} // add clearcoat to reflective marble
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Thin Gold accent frame wire outline around the slab */}
      <group>
        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(1.6, 2.3, 0.18)]} />
          <lineBasicMaterial color="#C9A86A" transparent opacity={0.35} />
        </lineSegments>
      </group>
    </group>
  );
}

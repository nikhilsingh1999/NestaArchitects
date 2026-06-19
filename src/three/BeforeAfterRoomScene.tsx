"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface BeforeAfterRoomSceneProps {
  progress: number; // 0 to 1 slider
}

export default function BeforeAfterRoomScene({ progress }: BeforeAfterRoomSceneProps) {
  const sceneRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (sceneRef.current) {
      // Slow rotation on mouse move
      sceneRef.current.rotation.y = THREE.MathUtils.lerp(
        sceneRef.current.rotation.y,
        state.pointer.x * 0.25,
        0.05
      );
      sceneRef.current.rotation.x = THREE.MathUtils.lerp(
        sceneRef.current.rotation.x,
        0.1 + state.pointer.y * 0.1,
        0.05
      );
    }
  });

  // Interpolating factors
  const wireOpacity = Math.max(0, 1 - progress * 1.5);
  const finishedOpacity = Math.min(1, progress * 1.5);

  const goldColor = new THREE.Color("#C9A86A");

  return (
    <group ref={sceneRef}>
      <ambientLight intensity={0.15 + finishedOpacity * 0.3} />
      <directionalLight position={[5, 8, 3]} intensity={finishedOpacity * 1.2} color="#ffffff" />
      {/* Golden spotlight that increases with progress */}
      <spotLight
        position={[0, 4, 0]}
        intensity={0.2 + finishedOpacity * 1.8}
        color="#C9A86A"
        angle={0.8}
        penumbra={0.5}
      />

      {/* RAW STRUCTURE (BEFORE) - Wireframe Elements */}
      {wireOpacity > 0.01 && (
        <group>
          {/* Floor grid */}
          <gridHelper args={[6, 12, "#555555", "#C9A86A"]} position={[0, -0.79, 0]} />

          {/* Wall Outline */}
          <lineSegments position={[0, 0.2, -1.8]}>
            <edgesGeometry args={[new THREE.BoxGeometry(4.2, 2.0, 0.1)]} />
            <lineBasicMaterial color={goldColor} transparent opacity={wireOpacity * 0.6} />
          </lineSegments>

          {/* Island outline */}
          <lineSegments position={[0, -0.35, 0.4]}>
            <edgesGeometry args={[new THREE.BoxGeometry(2.0, 0.9, 0.9)]} />
            <lineBasicMaterial color={goldColor} transparent opacity={wireOpacity * 0.8} />
          </lineSegments>
        </group>
      )}

      {/* FINISHED SPACE (AFTER) - Solid Luxury Meshes */}
      {finishedOpacity > 0.01 && (
        <group>
          {/* Refined Floor */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.8, 0]}>
            <planeGeometry args={[6, 6]} />
            <meshStandardMaterial
              color="#161616"
              roughness={0.1}
              transparent
              opacity={finishedOpacity}
            />
          </mesh>

          {/* Luxury Limewash Wall */}
          <mesh position={[0, 0.2, -1.8]}>
            <planeGeometry args={[4.2, 2.0]} />
            <meshStandardMaterial
              color="#1a1917"
              roughness={0.8}
              transparent
              opacity={finishedOpacity}
            />
          </mesh>

          {/* Finished Marble Kitchen Island */}
          <group position={[0, -0.35, 0.4]}>
            {/* Base */}
            <mesh>
              <boxGeometry args={[2.0, 0.8, 0.8]} />
              <meshStandardMaterial
                color="#0f0f0f"
                roughness={0.7}
                transparent
                opacity={finishedOpacity}
              />
            </mesh>
            {/* Marble Top */}
            <mesh position={[0, 0.435, 0]}>
              <boxGeometry args={[2.04, 0.07, 0.84]} />
              <meshStandardMaterial
                color="#e5e2e1"
                roughness={0.15}
                transparent
                opacity={finishedOpacity}
              />
            </mesh>
          </group>

          {/* Warm fireplace glowing block */}
          <mesh position={[0, -0.6, -1.75]}>
            <boxGeometry args={[1.4, 0.4, 0.1]} />
            <meshStandardMaterial
              color="#C9A86A"
              emissive="#C9A86A"
              emissiveIntensity={finishedOpacity * 0.8}
              transparent
              opacity={finishedOpacity}
            />
          </mesh>
        </group>
      )}
    </group>
  );
}

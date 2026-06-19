"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function BlueprintResidenceScene() {
  const groupRef = useRef<THREE.Group>(null);
  const wallGroupRef = useRef<THREE.Group>(null);
  const furnitureGroupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();

    // Rotate scene slightly for depth
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(elapsed * 0.1) * 0.15;
      groupRef.current.rotation.x = 0.2 + Math.cos(elapsed * 0.08) * 0.05;
    }

    // Rise walls from zero height
    if (wallGroupRef.current) {
      const targetScaleY = Math.min(elapsed * 0.35, 1.2);
      wallGroupRef.current.scale.y = THREE.MathUtils.lerp(
        wallGroupRef.current.scale.y,
        targetScaleY,
        0.05
      );
      // Adjust position so they rise from the floor
      wallGroupRef.current.position.y = (wallGroupRef.current.scale.y - 1.2) / 2;
    }

    // Float furniture blocks in after walls rise
    if (furnitureGroupRef.current && elapsed > 2.5) {
      const targetY = 0;
      furnitureGroupRef.current.position.y = THREE.MathUtils.lerp(
        furnitureGroupRef.current.position.y,
        targetY,
        0.05
      );
      const targetScale = Math.min((elapsed - 2.5) * 0.5, 1);
      furnitureGroupRef.current.scale.setScalar(targetScale);
    }
  });

  // Materials
  const blueprintLineMaterial = new THREE.LineBasicMaterial({
    color: new THREE.Color("#C9A86A"),
    transparent: true,
    opacity: 0.6,
  });

  const solidWireframeMaterial = new THREE.MeshBasicMaterial({
    color: new THREE.Color("#121212"),
    transparent: true,
    opacity: 0.8,
  });

  // Room outline builder
  const renderRoomOutline = (
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number
  ) => {
    const geom = new THREE.BoxGeometry(w, h, d);
    const edges = new THREE.EdgesGeometry(geom);
    return (
      <group position={[x, y, z]}>
        {/* Solid backing so lines don't completely clip into background */}
        <mesh material={solidWireframeMaterial}>
          <boxGeometry args={[w, h, d]} />
        </mesh>
        <lineSegments geometry={edges} material={blueprintLineMaterial} />
      </group>
    );
  };

  return (
    <group ref={groupRef} position={[0, -0.5, 0]}>
      {/* Ambient environment lights */}
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 8, 5]} intensity={1.5} color="#C9A86A" />
      <spotLight
        position={[-5, 10, -5]}
        intensity={1}
        angle={0.6}
        penumbra={1}
        color="#FFFFFF"
      />

      {/* Grid Floor */}
      <gridHelper args={[20, 20, "#C9A86A", "#1c1b1b"]} position={[0, -0.6, 0]} />

      {/* RISING WALL STRUCTURES */}
      <group ref={wallGroupRef} scale={[1, 0, 1]}>
        {/* Main boundary walls */}
        {renderRoomOutline(6, 1.2, 0.08, 0, 0, -3)}
        {renderRoomOutline(0.08, 1.2, 6, -3, 0, 0)}
        {renderRoomOutline(0.08, 1.2, 6, 3, 0, 0)}
        {/* Interior partitions */}
        {renderRoomOutline(3, 1.2, 0.08, -1.5, 0, 0)}
        {renderRoomOutline(0.08, 1.2, 3, 0, 0, 1.5)}
      </group>

      {/* FLOATING FURNITURE BLOCK SILHOUETTES */}
      <group ref={furnitureGroupRef} position={[0, -2, 0]} scale={[0, 0, 0]}>
        {/* Sofa block */}
        {renderRoomOutline(2, 0.4, 0.8, -1.2, -0.3, -1.5)}
        {/* Coffee Table */}
        {renderRoomOutline(1, 0.25, 0.6, -1.2, -0.4, -0.5)}
        {/* Kitchen Island */}
        {renderRoomOutline(0.8, 0.75, 2.2, 1.5, -0.15, 0.5)}
        {/* Bed platform */}
        {renderRoomOutline(1.6, 0.3, 1.8, -1.2, -0.35, 1.5)}
        {/* Wardrobe cabinets */}
        {renderRoomOutline(0.6, 1.1, 2.4, 2.5, 0.05, -1.5)}
      </group>
    </group>
  );
}

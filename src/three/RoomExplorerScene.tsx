"use client";

import React, { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface RoomExplorerSceneProps {
  selectedRoomId: string;
}

export default function RoomExplorerScene({ selectedRoomId }: RoomExplorerSceneProps) {
  const groupRef = useRef<THREE.Group>(null);

  // Define position lookups for different rooms
  const roomCoordinates: Record<string, { pos: [number, number, number]; rot: number }> = {
    entrance: { pos: [2, 0, 1], rot: -0.4 },
    living: { pos: [0, 0, 0], rot: 0 },
    dining: { pos: [-2, 0, 1.5], rot: 0.3 },
    kitchen: { pos: [-3.5, 0, -1], rot: 0.7 },
    bedroom: { pos: [3, 0.5, -2], rot: -0.8 },
    office: { pos: [1, 0.5, -3], rot: -1.2 },
    wardrobe: { pos: [4, 0.2, 0], rot: -0.2 },
    bathroom: { pos: [-1, 0.2, -3.5], rot: 0.9 },
  };

  const currentCoords = roomCoordinates[selectedRoomId] || { pos: [0, 0, 0], rot: 0 };

  useFrame((state) => {
    if (groupRef.current) {
      // Smoothly interpolate group position (simulating camera pan by moving the scene in reverse)
      const [tx, ty, tz] = currentCoords.pos;
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, -tx, 0.05);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, -ty, 0.05);
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, -tz, 0.05);

      // Smoothly rotate the scene to match selected view angle
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        currentCoords.rot,
        0.05
      );
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 5, 0]} intensity={1.5} color="#C9A86A" />

      {/* LIVING ROOM BLOCK */}
      <group position={[0, 0, 0]}>
        <mesh>
          <boxGeometry args={[1.8, 0.1, 1.8]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.2, 0]}>
          <boxGeometry args={[1.2, 0.3, 0.6]} />
          <meshStandardMaterial
            color={selectedRoomId === "living" ? "#C9A86A" : "#2a2a2a"}
            roughness={0.4}
          />
        </mesh>
        <pointLight
          position={[0, 1, 0]}
          intensity={selectedRoomId === "living" ? 1.5 : 0.2}
          color="#ffbb88"
        />
      </group>

      {/* KITCHEN BLOCK */}
      <group position={[-3.5, 0, -1]}>
        <mesh>
          <boxGeometry args={[1.5, 0.1, 2]} />
          <meshStandardMaterial color="#121212" roughness={0.8} />
        </mesh>
        {/* Tall wall units */}
        <mesh position={[-0.6, 0.8, 0]}>
          <boxGeometry args={[0.3, 1.6, 1.8]} />
          <meshStandardMaterial color="#1f1f1f" roughness={0.7} />
        </mesh>
        {/* Island Counter */}
        <mesh position={[0.4, 0.45, 0]}>
          <boxGeometry args={[0.6, 0.9, 1.4]} />
          <meshStandardMaterial
            color={selectedRoomId === "kitchen" ? "#C9A86A" : "#222"}
            roughness={0.2}
            metalness={0.5}
          />
        </mesh>
        <pointLight
          position={[0.4, 1.5, 0]}
          intensity={selectedRoomId === "kitchen" ? 2 : 0.1}
          color="#ffffff"
        />
      </group>

      {/* DINING BLOCK */}
      <group position={[-2, 0, 1.5]}>
        <mesh>
          <boxGeometry args={[1.6, 0.1, 1.6]} />
          <meshStandardMaterial color="#181818" />
        </mesh>
        {/* Table */}
        <mesh position={[0, 0.4, 0]}>
          <boxGeometry args={[1.2, 0.05, 0.7]} />
          <meshStandardMaterial
            color={selectedRoomId === "dining" ? "#C9A86A" : "#333333"}
            roughness={0.5}
          />
        </mesh>
        {/* Chairs */}
        <mesh position={[0, 0.2, -0.45]}>
          <boxGeometry args={[0.3, 0.4, 0.3]} />
          <meshStandardMaterial color="#151515" />
        </mesh>
        <mesh position={[0, 0.2, 0.45]}>
          <boxGeometry args={[0.3, 0.4, 0.3]} />
          <meshStandardMaterial color="#151515" />
        </mesh>
        <pointLight
          position={[0, 1.2, 0]}
          intensity={selectedRoomId === "dining" ? 1.5 : 0.1}
          color="#ffdcb0"
        />
      </group>

      {/* ENTRANCE BLOCK */}
      <group position={[2, 0, 1]}>
        <mesh>
          <boxGeometry args={[1.4, 0.1, 1.4]} />
          <meshStandardMaterial color="#161616" />
        </mesh>
        {/* Console & sculpture */}
        <mesh position={[0, 0.4, -0.5]}>
          <boxGeometry args={[0.9, 0.8, 0.2]} />
          <meshStandardMaterial
            color={selectedRoomId === "entrance" ? "#C9A86A" : "#2a2a2a"}
            roughness={0.8}
          />
        </mesh>
        <pointLight
          position={[0, 1.5, 0]}
          intensity={selectedRoomId === "entrance" ? 1.5 : 0.2}
          color="#ffffff"
        />
      </group>

      {/* SUITE (BEDROOM) BLOCK */}
      <group position={[3, 0.5, -2]}>
        <mesh>
          <boxGeometry args={[2, 0.1, 2]} />
          <meshStandardMaterial color="#131313" />
        </mesh>
        {/* Bed headboard */}
        <mesh position={[0, 0.5, -0.9]}>
          <boxGeometry args={[1.8, 1, 0.2]} />
          <meshStandardMaterial color="#1f1f1f" roughness={0.9} />
        </mesh>
        {/* Mattress */}
        <mesh position={[0, 0.25, 0.1]}>
          <boxGeometry args={[1.5, 0.4, 1.6]} />
          <meshStandardMaterial
            color={selectedRoomId === "bedroom" ? "#C9A86A" : "#262626"}
            roughness={0.8}
          />
        </mesh>
        <pointLight
          position={[0, 1.5, 0]}
          intensity={selectedRoomId === "bedroom" ? 2 : 0.1}
          color="#ffbba8"
        />
      </group>
    </group>
  );
}

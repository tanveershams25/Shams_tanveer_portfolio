"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

const LAYERS: { label: string; color: string; y: number; opacity: number }[] = [
  { label: "Substrate", color: "#4B5768", y: -1.0, opacity: 0.9 },
  { label: "Poly", color: "#A78BFA", y: -0.6, opacity: 0.55 },
  { label: "Metal 1", color: "#22D3EE", y: -0.2, opacity: 0.5 },
  { label: "Metal 2", color: "#22D3EE", y: 0.2, opacity: 0.4 },
  { label: "Metal 3", color: "#A78BFA", y: 0.6, opacity: 0.35 },
  { label: "Passivation", color: "#FBBF24", y: 1.0, opacity: 0.25 },
];

function Stack() {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.15;
  });

  return (
    <group ref={group} rotation={[0.35, 0.6, 0]}>
      {LAYERS.map((layer, i) => (
        <mesh key={layer.label} position={[0, layer.y, 0]}>
          <boxGeometry args={[1.8, 0.06, 1.8]} />
          <meshBasicMaterial color={layer.color} transparent opacity={layer.opacity} />
          {/* thin edge outline for a PCB-schematic feel */}
          <lineSegments>
            <edgesGeometry args={[new THREE.BoxGeometry(1.8, 0.06, 1.8)]} />
            <lineBasicMaterial color={layer.color} transparent opacity={0.6} />
          </lineSegments>
        </mesh>
      ))}
    </group>
  );
}

// Small interactive die-stack — visualizes the RTL→GDSII physical layer sandwich.
export default function ChipStack3D() {
  return (
    <div className="relative h-[220px] w-full cursor-grab touch-none active:cursor-grabbing md:h-[260px]">
      <Canvas camera={{ position: [0, 0, 4.6], fov: 40 }} dpr={[1, 2]}>
        <ambientLight intensity={0.7} />
        <pointLight position={[3, 3, 3]} intensity={20} color="#22D3EE" />
        <Stack />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
          rotateSpeed={0.4}
          minPolarAngle={Math.PI / 3.2}
          maxPolarAngle={Math.PI / 1.7}
        />
      </Canvas>
    </div>
  );
}

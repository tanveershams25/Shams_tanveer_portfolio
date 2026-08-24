"use client";

import { useRef, useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sparkles, Text, Line } from "@react-three/drei";
import * as THREE from "three";
import { skillCategories, type SkillCategory } from "@/data/skills";

const PALETTE = ["#22D3EE", "#A78BFA", "#FBBF24"];

function fibonacciSphere(count: number, radius: number) {
  const pts: [number, number, number][] = [];
  for (let i = 0; i < count; i++) {
    const phi = Math.acos(-1 + (2 * i) / Math.max(count - 1, 1));
    const theta = Math.sqrt(count * Math.PI) * phi;
    pts.push([
      radius * Math.cos(theta) * Math.sin(phi),
      radius * Math.sin(theta) * Math.sin(phi) * 0.75,
      radius * Math.cos(phi),
    ]);
  }
  return pts;
}

function Node({
  category,
  position,
  color,
  active,
  onSelect,
}: {
  category: SkillCategory;
  position: [number, number, number];
  color: string;
  active: boolean;
  onSelect: (id: string) => void;
}) {
  const mesh = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!mesh.current) return;
    const pulse = active
      ? 0.11 + Math.sin(state.clock.getElapsedTime() * 2.4) * 0.02
      : hovered
      ? 0.09
      : 0.065;
    mesh.current.scale.setScalar(pulse * 10);
    const mat = mesh.current.material as THREE.MeshBasicMaterial;
    mat.opacity = active ? 1 : hovered ? 0.85 : 0.55;
  });

  return (
    <group position={position}>
      <mesh
        ref={mesh}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(category.id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "auto";
        }}
      >
        <sphereGeometry args={[0.065, 20, 20]} />
        <meshBasicMaterial color={color} transparent opacity={0.6} />
      </mesh>

      {active && (
        <mesh>
          <ringGeometry args={[0.13, 0.15, 32]} />
          <meshBasicMaterial color={color} transparent opacity={0.7} side={THREE.DoubleSide} />
        </mesh>
      )}

      <Text
        position={[0, 0.22, 0]}
        fontSize={0.1}
        color={active ? "#E2E8F0" : "#8B98AC"}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.02}
      >
        {category.label}
      </Text>
    </group>
  );
}

function Rig({
  activeId,
  onSelect,
}: {
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const positions = useMemo(() => fibonacciSphere(skillCategories.length, 1.9), []);
  const activeIndex = skillCategories.findIndex((c) => c.id === activeId);

  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.06;
  });

  return (
    <group ref={group}>
      {/* Central core */}
      <mesh>
        <icosahedronGeometry args={[0.5, 1]} />
        <meshBasicMaterial color="#22D3EE" wireframe transparent opacity={0.35} />
      </mesh>
      <pointLight color="#22D3EE" intensity={8} distance={5} />

      {/* Spokes from core to each active/selected node */}
      {activeIndex >= 0 && (
        <Line
          points={[[0, 0, 0], positions[activeIndex]]}
          color={PALETTE[activeIndex % PALETTE.length]}
          transparent
          opacity={0.5}
          lineWidth={1}
        />
      )}

      {skillCategories.map((cat, i) => (
        <Node
          key={cat.id}
          category={cat}
          position={positions[i]}
          color={PALETTE[i % PALETTE.length]}
          active={cat.id === activeId}
          onSelect={onSelect}
        />
      ))}
    </group>
  );
}

// Interactive 3D "component map" — drag to orbit, click a node to select a skill category.
export default function SkillsOrbit({
  activeId,
  onSelect,
}: {
  activeId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="relative h-[260px] w-full sm:h-[300px] md:h-[360px]">
      <Canvas camera={{ position: [0, 0, 5], fov: 42 }} dpr={[1, 2]}>
        <ambientLight intensity={0.5} />
        <Rig activeId={activeId} onSelect={onSelect} />
        <Sparkles count={30} scale={4} size={1.4} speed={0.2} color="#22D3EE" opacity={0.4} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
          rotateSpeed={0.4}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={(2 * Math.PI) / 3}
        />
      </Canvas>
      <span className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 font-mono text-[9px] tracking-[0.2em] text-ink-faint">
        DRAG TO ORBIT · CLICK A NODE
      </span>
    </div>
  );
}

"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text } from "@react-three/drei";
import * as THREE from "three";

const PURPLE = "#A78BFA";
const CYAN = "#22D3EE";

function pinPositions(count: number, span: number) {
  const arr: number[] = [];
  const step = span / (count - 1);
  for (let i = 0; i < count; i++) arr.push(-span / 2 + i * step);
  return arr;
}

function Pins({ side }: { side: "top" | "bottom" | "left" | "right" }) {
  const positions = pinPositions(8, 1.5);
  return (
    <>
      {positions.map((p, i) => {
        const isVert = side === "top" || side === "bottom";
        const x = isVert ? p : side === "left" ? -1.05 : 1.05;
        const z = isVert ? (side === "top" ? -1.05 : 1.05) : p;
        return (
          <mesh key={i} position={[x, -0.06, z]}>
            <boxGeometry args={[isVert ? 0.05 : 0.14, 0.04, isVert ? 0.14 : 0.05]} />
            <meshBasicMaterial color={CYAN} transparent opacity={0.7} />
          </mesh>
        );
      })}
    </>
  );
}

function Chip() {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.15;
  });

  return (
    <group ref={group} rotation={[0.35, 0.6, 0]}>
      {/* Package body */}
      <mesh>
        <boxGeometry args={[1.7, 0.14, 1.7]} />
        <meshBasicMaterial color="#0B0E14" transparent opacity={0.9} />
      </mesh>
      {/* Wireframe overlay */}
      <mesh>
        <boxGeometry args={[1.7, 0.14, 1.7]} />
        <meshBasicMaterial color={PURPLE} wireframe transparent opacity={0.55} />
      </mesh>

      {/* Die outline on top */}
      <mesh position={[0, 0.075, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.55, 0.58, 4]} />
        <meshBasicMaterial color={CYAN} transparent opacity={0.6} side={THREE.DoubleSide} />
      </mesh>

      <Text
        position={[0, 0.08, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.14}
        color="#E2E8F0"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.02}
      >
        PicoRV32
      </Text>

      <Pins side="top" />
      <Pins side="bottom" />
      <Pins side="left" />
      <Pins side="right" />
    </group>
  );
}

// Standalone 3D chip-package visualization for the VLSI flow section.
export default function VLSIChip3D() {
  return (
    <div className="relative h-[220px] w-full sm:h-[260px]">
      <Canvas camera={{ position: [0, 1.6, 3.2], fov: 42 }} dpr={[1, 2]}>
        <ambientLight intensity={0.6} />
        <pointLight color={PURPLE} intensity={6} distance={5} position={[2, 2, 2]} />
        <Chip />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.6}
          rotateSpeed={0.4}
          minPolarAngle={Math.PI / 3.2}
          maxPolarAngle={Math.PI / 2.1}
        />
      </Canvas>
      <span className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 font-mono text-[9px] tracking-[0.2em] text-ink-faint">
        DRAG TO ROTATE — PicoRV32 PACKAGE
      </span>
    </div>
  );
}

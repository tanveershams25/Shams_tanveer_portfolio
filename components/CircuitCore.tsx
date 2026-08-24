"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sparkles, Float, Text } from "@react-three/drei";
import * as THREE from "three";

const CYAN = "#22D3EE";
const PURPLE = "#A78BFA";
const AMBER = "#FBBF24";

function Ring({
  radius,
  tube,
  color,
  rotation,
  spinAxis,
  spinSpeed,
}: {
  radius: number;
  tube: number;
  color: string;
  rotation: [number, number, number];
  spinAxis: "x" | "y" | "z";
  spinSpeed: number;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation[spinAxis] += delta * spinSpeed;
  });

  return (
    <mesh ref={ref} rotation={rotation}>
      <torusGeometry args={[radius, tube, 16, 96]} />
      <meshBasicMaterial color={color} transparent opacity={0.55} />
    </mesh>
  );
}

function PinNode({ position, color, delay }: { position: [number, number, number]; color: string; delay: number }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const mat = ref.current.material as THREE.MeshBasicMaterial;
    mat.opacity = 0.5 + Math.sin(state.clock.getElapsedTime() * 2 + delay) * 0.4;
  });

  return (
    <Float speed={2} rotationIntensity={0} floatIntensity={0.6}>
      <mesh ref={ref} position={position}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshBasicMaterial color={color} transparent opacity={0.8} />
      </mesh>
    </Float>
  );
}

function Core() {
  const wireRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.PointLight>(null);

  const nodes = useMemo(() => {
    const colors = [CYAN, PURPLE, AMBER];
    return new Array(9).fill(0).map((_, i) => {
      const phi = Math.acos(-1 + (2 * i) / 9);
      const theta = Math.sqrt(9 * Math.PI) * phi;
      const r = 1.5;
      return {
        position: [
          r * Math.cos(theta) * Math.sin(phi),
          r * Math.sin(theta) * Math.sin(phi),
          r * Math.cos(phi),
        ] as [number, number, number],
        color: colors[i % colors.length],
        delay: i * 0.6,
      };
    });
  }, []);

  useFrame((state, delta) => {
    if (wireRef.current) {
      wireRef.current.rotation.y += delta * 0.08;
      wireRef.current.rotation.x += delta * 0.02;
    }
    if (glowRef.current) {
      glowRef.current.intensity = 12 + Math.sin(state.clock.getElapsedTime() * 1.4) * 4;
    }
  });

  return (
    <group>
      <pointLight ref={glowRef} color={CYAN} intensity={12} distance={6} />

      {/* Outer wireframe shell — the "die" */}
      <mesh ref={wireRef}>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshBasicMaterial color={CYAN} wireframe transparent opacity={0.3} />
      </mesh>

      {/* Inner glowing core */}
      <mesh>
        <sphereGeometry args={[0.42, 32, 32]} />
        <meshBasicMaterial color={CYAN} transparent opacity={0.18} />
      </mesh>

      {/* Wordmark floating inside */}
      <Text
        fontSize={0.42}
        color="#E2E8F0"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.02}
      >
        ST
      </Text>

      {/* Orbiting signal rings */}
      <Ring radius={1.8} tube={0.012} color={CYAN} rotation={[Math.PI / 2.3, 0, 0]} spinAxis="z" spinSpeed={0.15} />
      <Ring radius={2.05} tube={0.01} color={PURPLE} rotation={[Math.PI / 2.7, 0.5, 0]} spinAxis="x" spinSpeed={-0.11} />
      <Ring radius={1.55} tube={0.008} color={AMBER} rotation={[0.3, 0, Math.PI / 3]} spinAxis="y" spinSpeed={0.2} />

      {/* Pin nodes on the outer shell */}
      {nodes.map((n, i) => (
        <PinNode key={i} position={n.position} color={n.color} delay={n.delay} />
      ))}
    </group>
  );
}

// Interactive 3D centerpiece for the hero — drag to rotate, auto-spins when idle.
export default function CircuitCore() {
  return (
    <div className="relative h-[220px] w-full cursor-grab touch-none active:cursor-grabbing sm:h-[260px] md:h-[300px]">
      <Canvas camera={{ position: [0, 0, 7.5], fov: 42 }} dpr={[1, 2]}>
        <ambientLight intensity={0.4} />
        <Core />
        <Sparkles count={40} scale={4.5} size={1.6} speed={0.25} color={CYAN} opacity={0.5} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.7}
          rotateSpeed={0.35}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={(2 * Math.PI) / 3}
        />
      </Canvas>
    </div>
  );
}

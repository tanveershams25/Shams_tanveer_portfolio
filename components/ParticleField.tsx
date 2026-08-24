"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const COUNT = 180;
const BOUNDS = { x: 9, y: 5.5, z: 4 };
const LINK_DISTANCE = 1.9;

function generatePositions() {
  const arr = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) {
    arr[i * 3] = (Math.random() - 0.5) * BOUNDS.x * 2;
    arr[i * 3 + 1] = (Math.random() - 0.5) * BOUNDS.y * 2;
    arr[i * 3 + 2] = (Math.random() - 0.5) * BOUNDS.z * 2;
  }
  return arr;
}

// Precompute short-range links once — cheap constellation lines between nearby nodes.
function buildLinks(positions: Float32Array) {
  const segments: number[] = [];
  for (let i = 0; i < COUNT; i++) {
    const ax = positions[i * 3];
    const ay = positions[i * 3 + 1];
    const az = positions[i * 3 + 2];
    for (let j = i + 1; j < COUNT; j++) {
      const bx = positions[j * 3];
      const by = positions[j * 3 + 1];
      const bz = positions[j * 3 + 2];
      const d = Math.hypot(ax - bx, ay - by, az - bz);
      if (d < LINK_DISTANCE) {
        segments.push(ax, ay, az, bx, by, bz);
      }
    }
  }
  return new Float32Array(segments);
}

function Network() {
  const group = useRef<THREE.Group>(null);
  const positions = useMemo(() => generatePositions(), []);
  const linkPositions = useMemo(() => buildLinks(positions), [positions]);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.getElapsedTime();
    group.current.rotation.y = t * 0.012;
    group.current.rotation.x = Math.sin(t * 0.04) * 0.04;
  });

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={COUNT}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.045} color="#22D3EE" transparent opacity={0.55} sizeAttenuation />
      </points>

      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={linkPositions.length / 3}
            array={linkPositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#22D3EE" transparent opacity={0.08} />
      </lineSegments>
    </group>
  );
}

// Ambient WebGL depth layer — a quiet constellation network drifting behind the hero.
export default function ParticleField() {
  return (
    <div className="pointer-events-none absolute inset-0 opacity-70">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 1.5]}>
        <Network />
      </Canvas>
    </div>
  );
}

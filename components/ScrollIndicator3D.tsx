"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";

const CYAN = "#22D3EE";

function ArrowHead({ offset }: { offset: number }) {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.position.y = Math.sin(t * 1.6 + offset) * 0.12 - offset * 0.55;
  });

  return (
    <group ref={ref}>
      <mesh rotation={[0, 0, Math.PI]}>
        <coneGeometry args={[0.22, 0.32, 3]} />
        <meshBasicMaterial color={CYAN} transparent opacity={0.9 - offset * 0.3} wireframe />
      </mesh>
    </group>
  );
}

function ArrowScene() {
  return (
    <group rotation={[0, 0, 0]}>
      <ArrowHead offset={0} />
      <ArrowHead offset={0.8} />
    </group>
  );
}

// 3D chevron/arrow that nudges the visitor to scroll — fades and disappears once they do.
export default function ScrollIndicator3D() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 60) setScrolled(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {!scrolled && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.4 }}
          className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1"
        >
          <span className="font-mono text-[10px] tracking-[0.2em] text-ink-faint">SCROLL</span>
          <div className="h-12 w-8">
            <Canvas camera={{ position: [0, 0, 2.6], fov: 40 }} dpr={[1, 2]}>
              <ambientLight intensity={0.6} />
              <ArrowScene />
            </Canvas>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

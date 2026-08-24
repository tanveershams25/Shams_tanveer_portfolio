"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";

// Three.js canvas must load client-only
const CircuitCore = dynamic(() => import("./CircuitCore"), { ssr: false });

// Pin labels drawn straight from the headline's three domains, two pins per side.
const topPins = ["HARDWARE", "RTL"];
const bottomPins = ["SOFTWARE", "WEB"];
const leftPins = ["SIGNAL", "SENSORS"];
const rightPins = ["INTELLIGENT SYS", "ML"];

function Pin({
  label,
  side,
  delay,
}: {
  label: string;
  side: "top" | "bottom" | "left" | "right";
  delay: number;
}) {
  const isVertical = side === "top" || side === "bottom";
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay, duration: 0.6 }}
      className={`flex items-center gap-2 ${isVertical ? "flex-col" : ""} ${
        side === "right" ? "flex-row-reverse" : ""
      } ${side === "bottom" ? "flex-col-reverse" : ""}`}
    >
      <span className="h-[2px] w-6 bg-signal-cyan/50 md:w-10" />
      <span className="whitespace-nowrap font-mono text-[9px] tracking-[0.15em] text-ink-muted md:text-[10px]">
        {label}
      </span>
    </motion.div>
  );
}

export default function HeroChip() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
      className="relative mx-auto flex w-full max-w-md flex-col items-center gap-3 md:max-w-lg"
    >
      {/* Top pins */}
      <div className="flex w-full justify-center gap-10 pl-16 pr-16 md:gap-16">
        {topPins.map((p, i) => (
          <Pin key={p} label={p} side="top" delay={0.4 + i * 0.1} />
        ))}
      </div>

      <div className="flex w-full items-center justify-center gap-4">
        {/* Left pins */}
        <div className="flex flex-col gap-8">
          {leftPins.map((p, i) => (
            <Pin key={p} label={p} side="left" delay={0.5 + i * 0.1} />
          ))}
        </div>

        {/* The die — now a live, drag-to-rotate 3D core */}
        <div className="relative w-full max-w-[200px] shrink-0 sm:max-w-[260px]">
          <CircuitCore />
          <span className="absolute bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-signal-amber animate-blink" />
        </div>

        {/* Right pins */}
        <div className="flex flex-col gap-8">
          {rightPins.map((p, i) => (
            <Pin key={p} label={p} side="right" delay={0.6 + i * 0.1} />
          ))}
        </div>
      </div>

      {/* Bottom pins */}
      <div className="flex w-full justify-center gap-10 pl-16 pr-16 md:gap-16">
        {bottomPins.map((p, i) => (
          <Pin key={p} label={p} side="bottom" delay={0.7 + i * 0.1} />
        ))}
      </div>
    </motion.div>
  );
}

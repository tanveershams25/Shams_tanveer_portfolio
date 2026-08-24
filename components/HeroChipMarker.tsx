"use client";

import { motion } from "framer-motion";

const PIN_POSITIONS = [55, 73, 91, 109, 127, 145];

// One faint trace running from a pin on each side into the die, with a
// small glowing pulse travelling along it — the "flow of electrons".
const TRACES = [
  { id: "top", d: "M91 26 L91 84", color: "#22D3EE", dur: "1.9s", begin: "0s" },
  { id: "right", d: "M174 91 L118 91", color: "#FBBF24", dur: "2.1s", begin: "0.5s" },
  { id: "bottom", d: "M109 174 L109 118", color: "#A78BFA", dur: "2s", begin: "1s" },
  { id: "left", d: "M26 109 L82 109", color: "#22D3EE", dur: "2.3s", begin: "1.4s" },
];

// A small chip marker that sits above the name — a die with a
// gradient-bordered core, pins on all four sides, and signal pulses
// running in from the pins toward the center. Drifts gently up / down /
// left / right on a loop. Pure SVG + CSS, so it renders reliably at any
// size without a WebGL context.
export default function HeroChipMarker() {
  return (
    <motion.div
      className="h-24 w-24 sm:h-28 sm:w-28"
      animate={{ x: [0, 7, 0, -7, 0], y: [0, -6, 0, 6, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg viewBox="0 0 200 200" className="h-full w-full" role="img" aria-label="ST-01 chip marker">
        <defs>
          <linearGradient id="pinGradV" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#AEB9CC" />
            <stop offset="100%" stopColor="#4B5768" />
          </linearGradient>
          <linearGradient id="pinGradH" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#AEB9CC" />
            <stop offset="100%" stopColor="#4B5768" />
          </linearGradient>
          <linearGradient id="dieGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A78BFA" />
            <stop offset="50%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#FBBF24" />
          </linearGradient>
          <radialGradient id="dotGlow">
            <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#A78BFA" stopOpacity="0" />
          </radialGradient>
          <filter id="softGlow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* pins — top / bottom (vertical) */}
        {PIN_POSITIONS.map((x) => (
          <rect key={`t-${x}`} x={x - 3.5} y={26} width={7} height={16} rx={1.5} fill="url(#pinGradV)" />
        ))}
        {PIN_POSITIONS.map((x) => (
          <rect key={`b-${x}`} x={x - 3.5} y={158} width={7} height={16} rx={1.5} fill="url(#pinGradV)" />
        ))}
        {/* pins — left / right (horizontal) */}
        {PIN_POSITIONS.map((y) => (
          <rect key={`l-${y}`} x={26} y={y - 3.5} width={16} height={7} rx={1.5} fill="url(#pinGradH)" />
        ))}
        {PIN_POSITIONS.map((y) => (
          <rect key={`r-${y}`} x={158} y={y - 3.5} width={16} height={7} rx={1.5} fill="url(#pinGradH)" />
        ))}

        {/* package body */}
        <rect x={40} y={40} width={120} height={120} rx={16} fill="#12161F" stroke="#1E293B" strokeWidth={1.5} />

        {/* alignment grid */}
        <g stroke="#1E293B" strokeWidth={0.75}>
          <line x1={90} y1={70} x2={90} y2={130} />
          <line x1={110} y1={70} x2={110} y2={130} />
          <line x1={70} y1={90} x2={130} y2={90} />
          <line x1={70} y1={110} x2={130} y2={110} />
        </g>

        {/* faint traces from pins to die */}
        {TRACES.map((t) => (
          <path key={t.id} d={t.d} stroke="#1E293B" strokeWidth={1} strokeDasharray="2 3" fill="none" />
        ))}

        {/* the die — gradient-bordered core */}
        <rect
          x={82}
          y={82}
          width={36}
          height={36}
          rx={4}
          fill="#05070C"
          stroke="url(#dieGrad)"
          strokeWidth={1.6}
          filter="url(#softGlow)"
        />
        <text
          x={100}
          y={101}
          textAnchor="middle"
          fontSize={10.5}
          fill="#E2E8F0"
          letterSpacing={0.5}
          style={{ fontFamily: "var(--font-mono), monospace" }}
        >
          ST-01
        </text>

        {/* corner indicator light */}
        <circle cx={54} cy={54} r={9} fill="url(#dotGlow)" />
        <circle cx={54} cy={54} r={4} fill="#A78BFA" className="animate-blink" />

        {/* electron-flow pulses, one per trace */}
        {TRACES.map((t) => (
          <circle key={`p-${t.id}`} r={2.2} fill={t.color}>
            <animateMotion dur={t.dur} begin={t.begin} repeatCount="indefinite" path={t.d} />
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              keyTimes="0;0.15;0.85;1"
              dur={t.dur}
              begin={t.begin}
              repeatCount="indefinite"
            />
          </circle>
        ))}
      </svg>
    </motion.div>
  );
}

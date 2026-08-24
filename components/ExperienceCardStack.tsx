"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Cpu, LineChart, Code2, type LucideIcon } from "lucide-react";
import { experience } from "@/data/experience";

const ICONS: LucideIcon[] = [Cpu, LineChart, Code2];

// Dark-theme takes on the reference's saturated cards — same idea (a solid,
// confident fill per card) translated into the portfolio's signal palette.
const ACCENTS = [
  { bg: "#0A2E30", ink: "#5EEAD4", ring: "#22D3EE" },
  { bg: "#241B47", ink: "#C4B5FD", ring: "#A78BFA" },
  { bg: "#3A2A05", ink: "#FCD34D", ring: "#FBBF24" },
];

const CARD_HEIGHT = 420;
const STEP = 130; // vertical distance between stacked slots
const CYCLE_MS = 3400;

// Shortest signed distance from `active` to `idx` around a circle of size n
// — e.g. for n=3, idx one ahead of active is +1, idx one behind is -1.
function circularOffset(idx: number, active: number, n: number) {
  let raw = ((idx - active) % n + n) % n;
  if (raw > n / 2) raw -= n;
  return raw;
}

export default function ExperienceCardStack() {
  const n = experience.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (paused || reducedMotion.current || n <= 1) return;
    const id = setInterval(() => setActive((a) => (a + 1) % n), CYCLE_MS);
    return () => clearInterval(id);
  }, [paused, n]);

  return (
    <div
      className="relative mx-auto"
      style={{ height: CARD_HEIGHT + STEP * 2 + 40, maxWidth: 760 }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {experience.map((entry, idx) => {
        const offset = circularOffset(idx, active, n);
        const isCenter = offset === 0;
        const abs = Math.abs(offset);
        const visible = abs <= 1 || n <= 3;
        const accent = ACCENTS[idx % ACCENTS.length];
        const Icon = ICONS[idx % ICONS.length];

        return (
          <motion.button
            key={entry.org}
            type="button"
            onClick={() => setActive(idx)}
            aria-label={`Show ${entry.org}`}
            aria-current={isCenter}
            animate={{
              y: offset * STEP + STEP,
              scale: isCenter ? 1 : 0.9,
              opacity: visible ? (isCenter ? 1 : 0.45) : 0,
              zIndex: isCenter ? 20 : 10 - abs,
              pointerEvents: visible ? "auto" : "none",
            }}
            transition={{ type: "spring", stiffness: 220, damping: 30 }}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              height: CARD_HEIGHT,
              backgroundColor: accent.bg,
              borderColor: isCenter ? accent.ring : "transparent",
            }}
            className="cursor-pointer overflow-y-auto overflow-x-hidden rounded-2xl border-2 p-6 text-left shadow-2xl sm:p-8"
          >
            {/* big faded icon in the top-right corner, standing in for
                the reference's photo — fully inside the card, no clipping */}
            <Icon
              size={140}
              strokeWidth={1}
              className="pointer-events-none absolute right-6 top-6 opacity-[0.12]"
              style={{ color: accent.ink }}
            />

            <div className="relative flex items-center gap-2">
              <span
                className="flex h-7 w-7 items-center justify-center rounded-md text-xs font-bold"
                style={{ backgroundColor: accent.ink, color: accent.bg }}
              >
                {entry.org.charAt(0)}
              </span>
              <h3
                className="font-display text-lg font-bold uppercase tracking-wide sm:text-xl"
                style={{ color: accent.ink }}
              >
                {entry.org}
              </h3>
            </div>

            <p className="relative mt-1 font-mono text-[11px] uppercase tracking-[0.15em] text-ink-muted">
              {entry.role} · {entry.period}
            </p>

            {isCenter && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15, duration: 0.3 }}
                className="relative mt-4"
              >
                <p className="max-w-2xl text-justify text-sm leading-relaxed text-ink/90">{entry.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border px-2 py-0.5 font-mono text-[10px]"
                      style={{ borderColor: `${accent.ink}55`, color: accent.ink }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}

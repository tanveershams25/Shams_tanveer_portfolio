"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { skillCategories } from "@/data/skills";
import { cn } from "@/lib/utils";

// Three.js canvas must load client-only
const SkillsOrbit = dynamic(() => import("./SkillsOrbit"), { ssr: false });

export default function Skills() {
  const [active, setActive] = useState(skillCategories[0].id);
  const current = skillCategories.find((c) => c.id === active)!;

  return (
    <section id="skills" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="// SKILLS.CONFIG"
          title="Skills"
          description="Grouped the way a schematic groups components — by function, not by fashion."
        />

        {/* Interactive 3D component map */}
        <div className="panel mb-8 overflow-hidden">
          <SkillsOrbit activeId={active} onSelect={setActive} />
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-[220px_1fr]">
          {/* Category selector */}
          <div className="flex gap-2 overflow-x-auto md:flex-col md:overflow-visible">
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={cn(
                  "flex shrink-0 items-center gap-3 rounded-lg border px-4 py-3 text-left transition-colors md:shrink",
                  active === cat.id
                    ? "border-signal-cyan/50 bg-board-surface text-ink"
                    : "border-board-line text-ink-muted hover:border-board-line hover:text-ink"
                )}
              >
                <span
                  className={cn(
                    "font-mono text-xs",
                    active === cat.id ? "text-signal-cyan" : "text-ink-faint"
                  )}
                >
                  {cat.label}
                </span>
                <span className="whitespace-nowrap text-sm font-medium">{cat.title}</span>
              </button>
            ))}
          </div>

          {/* Active category panel */}
          <div className="panel min-h-[220px] p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <span className="eyebrow">
                  {current.label} — {current.title}
                </span>
                <div className="mt-6 flex flex-wrap gap-3">
                  {current.skills.map((skill) => (
                    <span
                      key={skill}
                      className="panel panel-hover px-4 py-2 font-mono text-sm text-ink"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

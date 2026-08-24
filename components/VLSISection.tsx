"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { flowStages, signoffMetrics, pdkNode } from "@/data/vlsi";

// Three.js canvas must load client-only
const VLSIChip3D = dynamic(() => import("./VLSIChip3D"), { ssr: false });

export default function VLSISection() {
  return (
    <section id="vlsi" className="relative overflow-hidden py-28">
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="// VLSI.FLOW"
          title="RTL → GDSII"
          description={`Full physical design flow for the PicoRV32 core, taken through OpenLane on the open-source ${pdkNode} PDK.`}
        />

        {/* Flow diagram */}
        <div className="panel overflow-x-auto p-6 md:p-8">
          <div className="flex min-w-[720px] items-center">
            {flowStages.map((stage, i) => (
              <div key={stage.code} className="flex flex-1 items-center">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="group relative flex flex-1 flex-col items-center gap-2 text-center"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg border border-signal-purple/40 bg-board-surface font-mono text-xs font-bold text-signal-purple transition-colors group-hover:border-signal-purple group-hover:bg-board-raised">
                    {stage.code}
                  </div>
                  <span className="text-xs font-medium text-ink">{stage.name}</span>
                  <span className="hidden max-w-[110px] text-[11px] leading-snug text-ink-faint md:block">
                    {stage.description}
                  </span>
                </motion.div>

                {i < flowStages.length - 1 && (
                  <svg
                    width="40"
                    height="8"
                    viewBox="0 0 40 8"
                    className="mx-1 shrink-0 md:mx-2"
                  >
                    <line
                      x1="0"
                      y1="4"
                      x2="40"
                      y2="4"
                      stroke="#A78BFA"
                      strokeWidth="1.5"
                      strokeDasharray="4 3"
                      className="animate-trace-pulse"
                    />
                  </svg>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Signoff metrics */}
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {signoffMetrics.map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
              className="panel p-4"
            >
              <p className="font-mono text-xl font-bold text-signal-purple">
                {metric.value}
                {metric.unit && (
                  <span className="ml-1 text-xs font-normal text-ink-faint">{metric.unit}</span>
                )}
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-wide text-ink-muted">
                {metric.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* 3D chip package visualization */}
        <div className="panel mt-8 overflow-hidden">
          <VLSIChip3D />
        </div>
      </div>
    </section>
  );
}

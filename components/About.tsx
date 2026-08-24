"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { aboutParagraph, careerObjective, timeline } from "@/data/about";

export default function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="// ABOUT.MD" title="About Me" />

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="text-justify text-ink-muted leading-relaxed">{aboutParagraph}</p>
            <div className="panel mt-8 p-5">
              <span className="eyebrow">Objective</span>
              <p className="mt-2 text-justify text-sm leading-relaxed text-ink">{careerObjective}</p>
            </div>
            <dl className="mt-8 grid grid-cols-2 gap-4 font-mono text-xs">
              <div>
                <dt className="text-ink-faint">Degree</dt>
                <dd className="mt-1 text-ink">B.Tech, EIE</dd>
              </div>
              <div>
                <dt className="text-ink-faint">Focus</dt>
                <dd className="mt-1 text-ink">Hardware × Software × AI</dd>
              </div>
            </dl>
          </div>

          {/* Timeline */}
          <div className="relative lg:col-span-3">
            <div className="absolute bottom-0 left-[7px] top-2 w-px bg-board-line md:left-[7px]" />
            <ol className="space-y-10">
              {timeline.map((entry, i) => (
                <motion.li
                  key={entry.period + entry.title}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="relative pl-8"
                >
                  <span className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-signal-cyan bg-board" />
                  <span className="font-mono text-xs tracking-wider text-signal-cyan">
                    {entry.period}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-semibold text-ink">
                    {entry.title}
                  </h3>
                  <p className="mt-1 text-justify text-sm text-ink-muted">{entry.description}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

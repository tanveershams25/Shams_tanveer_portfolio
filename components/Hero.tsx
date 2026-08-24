"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Github, Linkedin, Download, ArrowRight } from "lucide-react";
import MagneticButton from "./MagneticButton";
import HeroChip from "./HeroChip";
import HeroChipMarker from "./HeroChipMarker";
import { site } from "@/data/site";

// Three.js canvases must load client-only
const ParticleField = dynamic(() => import("./ParticleField"), { ssr: false });
const ScrollIndicator3D = dynamic(() => import("./ScrollIndicator3D"), { ssr: false });

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-28">
      <ParticleField />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 px-6 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <HeroChipMarker />
          <span className="eyebrow mt-3 block">{"// PROFILE.INIT"}</span>
          <h1 className="mt-4 font-display text-4xl font-bold leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
            {site.name}
          </h1>
          <p className="mt-6 max-w-xl text-justify text-lg leading-relaxed text-ink-muted">
            {site.headline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton href="#projects" variant="primary">
              View Projects <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton href={site.resumeUrl} variant="ghost">
              <Download size={16} /> Download Resume
            </MagneticButton>
          </div>

          <div className="mt-8 flex items-center gap-5">
            <a
              href={`https://github.com/${site.githubUsername}`}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="text-ink-muted transition-colors hover:text-signal-cyan"
            >
              <Github size={20} />
            </a>
            <a
              href={site.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="text-ink-muted transition-colors hover:text-signal-cyan"
            >
              <Linkedin size={20} />
            </a>
          </div>
        </motion.div>

        <HeroChip />
      </div>

      <ScrollIndicator3D />
    </section>
  );
}

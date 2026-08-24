"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { nav, site } from "@/data/site";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled ? "border-b border-board-line bg-board/80 backdrop-blur-md" : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="font-display text-sm font-semibold tracking-wide text-ink">
          {site.name
            .split(" ")
            .map((w) => w[0])
            .join("")}
          <span className="neon-cyan text-signal-cyan">.</span>
        </a>
        <ul className="hidden items-center gap-8 font-mono text-xs uppercase tracking-wider text-ink-muted md:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="transition-colors hover:text-signal-cyan">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="rounded-lg border border-board-line px-4 py-2 font-mono text-xs uppercase tracking-wider text-ink transition-colors hover:border-signal-cyan/50 hover:text-signal-cyan hover:shadow-[0_0_18px_-6px_rgba(34,211,238,0.6)]"
        >
          Let&apos;s Talk
        </a>
      </nav>
    </motion.header>
  );
}

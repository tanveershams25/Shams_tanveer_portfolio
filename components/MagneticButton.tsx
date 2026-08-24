"use client";

import { useRef, useState, MouseEvent, ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function MagneticButton({
  children,
  href,
  variant = "primary",
  className,
  onClick,
}: {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "ghost";
  className?: string;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  function handleMouseMove(e: MouseEvent<HTMLAnchorElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPos({ x: x * 0.25, y: y * 0.25 });
  }

  function handleMouseLeave() {
    setPos({ x: 0, y: 0 });
  }

  const base =
    "inline-flex items-center gap-2 rounded-lg px-6 py-3 font-medium text-sm transition-colors duration-200";
  const styles =
    variant === "primary"
      ? "bg-signal-cyan text-board shadow-[0_0_20px_-4px_rgba(34,211,238,0.7)] hover:bg-signal-cyan/90 hover:shadow-[0_0_28px_-4px_rgba(34,211,238,0.9)]"
      : "border border-board-line text-ink hover:border-signal-cyan/50 hover:text-signal-cyan hover:shadow-[0_0_20px_-8px_rgba(34,211,238,0.5)]";

  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 150, damping: 12, mass: 0.3 }}
      className={cn(base, styles, className)}
    >
      {children}
    </motion.a>
  );
}

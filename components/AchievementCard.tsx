"use client";

import { motion } from "framer-motion";
import { Award, Link as LinkIcon } from "lucide-react";
import type { Achievement } from "@/data/achievements";

export function AchievementCardHeader({ item }: { item: Achievement }) {
  return (
    <div className="flex items-start gap-2.5">
      <Award
        size={16}
        className="mt-0.5 shrink-0 text-signal-amber drop-shadow-[0_0_6px_rgba(251,191,36,0.55)]"
      />
      <div className="min-w-0">
        <h3 className="text-sm font-medium leading-snug text-ink">{item.title}</h3>
        <p className="mt-1 text-xs text-ink-muted">{item.issuer}</p>
      </div>
    </div>
  );
}

export function AchievementCardExpanded({ item }: { item: Achievement }) {
  const hasLink = Boolean(item.certificateUrl);

  return (
    <div>
      <p className="font-mono text-[11px] text-ink-faint">{item.date}</p>
      {hasLink && (
        // Its own settle-in step, staged just after the cover clears —
        // slides down into place rather than arriving with everything else.
        <motion.a
          href={item.certificateUrl}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.34, ease: "easeOut" }}
          className="mt-3 flex items-center gap-1.5 text-xs text-signal-cyan transition-colors hover:text-signal-cyan/80"
        >
          <LinkIcon size={12} /> View certificate
        </motion.a>
      )}
    </div>
  );
}

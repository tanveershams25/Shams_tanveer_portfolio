"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

function Card<T>({
  item,
  index,
  openIndex,
  onToggle,
  renderHeader,
  renderExpanded,
  cardWidth,
  expandedWidth,
  shot,
  revealVariant,
}: {
  item: T;
  index: number;
  openIndex: number | null;
  onToggle: (i: number, el: HTMLElement | null) => void;
  renderHeader: (item: T, index: number, expanded: boolean) => ReactNode;
  renderExpanded: (item: T, index: number) => ReactNode;
  cardWidth: number;
  expandedWidth: number;
  shot?: string;
  revealVariant: "default" | "wave" | "cover";
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Fires once, when the card actually scrolls into the viewport — this is
  // the "page-down starts the transition" trigger from the reference.
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const expanded = openIndex === index;
  const anyExpanded = openIndex !== null;
  const dimmed = anyExpanded && !expanded;
  const isWave = revealVariant === "wave";
  const isCover = revealVariant === "cover";

  return (
    <motion.div
      layout
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={{
        opacity: !isInView ? 0 : dimmed ? 0.45 : 1,
        y: isInView ? 0 : 28,
        scale: expanded ? 1.06 : dimmed ? 0.94 : 1,
        zIndex: expanded ? 30 : 1,
      }}
      transition={{
        layout: { type: "spring", stiffness: 260, damping: 30 },
        opacity: { duration: isInView ? 0.5 : 0.3, delay: isInView ? (index % 6) * 0.08 : 0 },
        y: { duration: 0.5, delay: isInView ? (index % 6) * 0.08 : 0, ease: "easeOut" },
        scale: { type: "spring", stiffness: 300, damping: 24 },
      }}
      style={{
        width: expanded ? expandedWidth : cardWidth,
        marginLeft: expanded ? -16 : 0,
        marginRight: expanded ? -16 : 0,
        boxShadow: expanded
          ? "0 24px 60px -18px rgba(0,0,0,0.65), 0 0 0 1px rgba(34,211,238,0.25)"
          : "none",
      }}
      className={cn(
        "panel relative shrink-0 snap-start overflow-hidden",
        expanded ? "border-signal-cyan/40 bg-board-raised/90" : "panel-hover",
      )}
    >
      <button
        type="button"
        onClick={(e) => onToggle(index, e.currentTarget)}
        className="flex w-full flex-col text-left"
        aria-expanded={expanded}
      >
        {shot && (
          <div className="relative h-36 w-full shrink-0 overflow-hidden bg-board-raised">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={shot} alt="" className="h-full w-full object-cover opacity-80" />
          </div>
        )}
        <div className="flex w-full items-start justify-between gap-3 p-5">
          <div className="min-w-0 flex-1">{renderHeader(item, index, expanded)}</div>
          <span
            className={cn(
              "flex h-7 w-7 shrink-0 items-center justify-center rounded-md border transition-colors",
              expanded ? "border-signal-cyan/50 text-signal-cyan" : "border-board-line text-ink-muted",
            )}
          >
            {expanded ? <Minus size={14} /> : <Plus size={14} />}
          </span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {expanded &&
          (isWave ? (
            <motion.div
              key="expanded"
              initial={{ y: 36, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative -mt-2"
            >
              {/* wavy top edge, like a sheet of paper sliding up over the header */}
              <svg
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                className="block h-3 w-full text-board-raised"
                aria-hidden="true"
              >
                <path
                  d="M0,12 C25,0 45,12 70,6 C95,0 115,12 140,6 C165,0 180,10 200,4 L200,12 L0,12 Z"
                  fill="currentColor"
                />
              </svg>
              <div className="bg-board-raised px-5 pb-5 pt-3">{renderExpanded(item, index)}</div>
            </motion.div>
          ) : isCover ? (
            <motion.div
              key="expanded"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="relative border-t border-board-line px-5 pb-5 pt-4">
                {/* Cover-dissolve: a gradient "lid" fades and lifts away to
                    reveal the detail content sitting beneath it — matching
                    the reference clip's cover-to-content dissolve, rather
                    than an accordion unfurl. */}
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 1, scale: 1 }}
                  animate={{ opacity: 0, scale: 1.08 }}
                  exit={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute inset-0 rounded-b-lg bg-gradient-to-br from-signal-cyan/25 via-board-raised to-signal-amber/20"
                />
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.4, delay: 0.18, ease: "easeOut" }}
                >
                  {renderExpanded(item, index)}
                </motion.div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="expanded"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="border-t border-board-line px-5 pb-5 pt-4">
                {renderExpanded(item, index)}
              </div>
            </motion.div>
          ))}
      </AnimatePresence>
    </motion.div>
  );
}

// Static row of cards. Nothing auto-scrolls or auto-bobs. Clicking a card
// expands it in place — width grows, a details panel unfolds below the
// header, a +/- icon flips — while the row scrolls it into view. Manual
// prev/next arrows + a progress dash strip sit top-right, matching the
// reference: the user drives all motion, the UI never moves on its own.
export default function ExpandCardRow<T>({
  items,
  keyFn,
  renderHeader,
  renderExpanded,
  cardWidth = 300,
  expandedWidth = 460,
  screenshotUrl,
  revealVariant = "default",
}: {
  items: T[];
  keyFn: (item: T, index: number) => string;
  renderHeader: (item: T, index: number, expanded: boolean) => ReactNode;
  renderExpanded: (item: T, index: number) => ReactNode;
  cardWidth?: number;
  expandedWidth?: number;
  screenshotUrl?: (item: T) => string | undefined;
  revealVariant?: "default" | "wave" | "cover";
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  function scrollByAmount(dir: 1 | -1) {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (cardWidth + 20), behavior: "smooth" });
  }

  function handleToggle(i: number, cardEl: HTMLElement | null) {
    setOpenIndex((prev) => (prev === i ? null : i));
    // Bring the (about to be) expanded card to the center of the row —
    // whichever card is clicked, left, middle, or right, it slides into
    // the same visually centered spot before/while it expands.
    requestAnimationFrame(() => {
      cardEl?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    });
  }

  if (items.length === 0) return null;

  return (
    <div className="relative">
      <div className="mb-4 flex items-center justify-end gap-3 px-6">
        <div className="flex items-center gap-1.5">
          {items.map((item, i) => (
            <span
              key={keyFn(item, i)}
              className={cn(
                "h-1 rounded-full transition-all duration-300",
                openIndex === i ? "w-5 bg-signal-cyan" : "w-2.5 bg-board-line",
              )}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => scrollByAmount(-1)}
          aria-label="Scroll left"
          className="flex h-8 w-8 items-center justify-center rounded-md border border-board-line text-ink-muted transition-colors hover:border-signal-cyan/40 hover:text-signal-cyan"
        >
          <ChevronLeft size={16} />
        </button>
        <button
          type="button"
          onClick={() => scrollByAmount(1)}
          aria-label="Scroll right"
          className="flex h-8 w-8 items-center justify-center rounded-md border border-board-line text-ink-muted transition-colors hover:border-signal-cyan/40 hover:text-signal-cyan"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      <div
        ref={trackRef}
        className="scrollbar-none flex snap-x snap-proximity gap-5 overflow-x-auto px-6 pb-8 pt-2"
      >
        {items.map((item, i) => (
          <Card
            key={keyFn(item, i)}
            item={item}
            index={i}
            openIndex={openIndex}
            onToggle={handleToggle}
            renderHeader={renderHeader}
            renderExpanded={renderExpanded}
            cardWidth={cardWidth}
            expandedWidth={expandedWidth}
            shot={screenshotUrl?.(item)}
            revealVariant={revealVariant}
          />
        ))}
      </div>
    </div>
  );
}

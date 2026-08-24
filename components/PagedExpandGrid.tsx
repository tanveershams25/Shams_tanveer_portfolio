"use client";

import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

// Paginated grid, `perPage` cards per slide (default 3), text-only cards —
// no screenshot, heading centered. Top-right nav = prev/next chevrons + one
// progress dash per PAGE (not per card), matching the reference clip.
//
// Expand behaviour: clicking a card's "+" grows *that card only* into an
// absolutely-positioned overlay sitting over its own grid slot (shared
// `layoutId` FLIP from Framer Motion). The other cards on the page are
// never touched — no dimming, no resizing, no shifting — they just sit
// underneath, exactly as the reference shows.
export default function PagedExpandGrid<T>({
  items,
  keyFn,
  perPage = 3,
  renderCollapsed,
  renderExpanded,
}: {
  items: T[];
  keyFn: (item: T, index: number) => string;
  perPage?: number;
  renderCollapsed: (item: T, index: number) => ReactNode;
  renderExpanded: (item: T, index: number) => ReactNode;
}) {
  const pageCount = Math.max(1, Math.ceil(items.length / perPage));
  const [page, setPage] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const start = page * perPage;
  const pageItems = items.slice(start, start + perPage);
  const openItem = openIndex !== null ? items[openIndex] : null;

  function goPage(dir: 1 | -1) {
    setOpenIndex(null);
    setPage((p) => Math.min(pageCount - 1, Math.max(0, p + dir)));
  }

  if (items.length === 0) return null;

  return (
    <div className="relative">
      <div className="mb-4 flex items-center justify-end gap-3 px-6">
        <div className="flex items-center gap-1.5">
          {Array.from({ length: pageCount }).map((_, i) => (
            <span
              key={i}
              className={cn(
                "h-1 rounded-full transition-all duration-300",
                page === i ? "w-5 bg-signal-cyan" : "w-2.5 bg-board-line",
              )}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => goPage(-1)}
          disabled={page === 0}
          aria-label="Previous slide"
          className="flex h-8 w-8 items-center justify-center rounded-md border border-board-line text-ink-muted transition-colors hover:border-signal-cyan/40 hover:text-signal-cyan disabled:pointer-events-none disabled:opacity-30"
        >
          <ChevronLeft size={16} />
        </button>
        <button
          type="button"
          onClick={() => goPage(1)}
          disabled={page === pageCount - 1}
          aria-label="Next slide"
          className="flex h-8 w-8 items-center justify-center rounded-md border border-board-line text-ink-muted transition-colors hover:border-signal-cyan/40 hover:text-signal-cyan disabled:pointer-events-none disabled:opacity-30"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      <div className="relative px-6 pb-8 pt-2">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={page}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="grid grid-cols-1 gap-5 sm:grid-cols-3"
          >
            {pageItems.map((item, i) => {
              const idx = start + i;
              const key = keyFn(item, idx);

              // The opened card's slot is held open (same footprint, no
              // content) while its content flies out into the overlay below
              // — this is what keeps the other two cards from ever moving.
              if (openIndex === idx) {
                return <div key={key} className="h-56" aria-hidden="true" />;
              }

              return (
                <motion.button
                  key={key}
                  layout
                  layoutId={`proj-card-${key}`}
                  type="button"
                  onClick={() => setOpenIndex(idx)}
                  className="panel panel-hover group relative flex h-56 flex-col items-center justify-center gap-1.5 p-6 text-center"
                >
                  <span className="absolute right-3 top-3 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-board-line text-ink-muted transition-colors group-hover:border-signal-cyan/50 group-hover:text-signal-cyan">
                    <Plus size={14} />
                  </span>
                  {renderCollapsed(item, idx)}
                </motion.button>
              );
            })}
          </motion.div>
        </AnimatePresence>

        <AnimatePresence>
          {openItem && openIndex !== null && (
            <div className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center">
              <motion.div
                layout
                layoutId={`proj-card-${keyFn(openItem, openIndex)}`}
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
                className="panel pointer-events-auto max-h-[75vh] w-full max-w-xl overflow-y-auto border-signal-cyan/40 bg-board-raised/95 p-6 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.65),0_0_0_1px_rgba(34,211,238,0.25)] sm:p-8"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(null)}
                  aria-label="Collapse"
                  className="absolute right-4 top-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-signal-cyan/50 text-signal-cyan"
                >
                  <Minus size={14} />
                </button>
                {renderExpanded(openItem, openIndex)}
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

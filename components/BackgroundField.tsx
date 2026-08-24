// Persistent, page-wide backdrop. Fixed to the viewport (not the page), so
// it stays a constant, full-bleed layer behind every section no matter how
// long the page scrolls — the schematic-grid + glow look that used to be
// confined to the Hero now carries the whole way down.
export default function BackgroundField() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-board">
      <div className="field-grid absolute inset-0" />

      <div
        className="field-glow bg-signal-cyan"
        style={{ top: "-8%", left: "-10%", width: 440, height: 440 }}
      />
      <div
        className="field-glow bg-signal-purple"
        style={{ top: "32%", right: "-12%", width: 480, height: 480, animationDelay: "-7s" }}
      />
      <div
        className="field-glow bg-signal-amber"
        style={{ bottom: "-10%", left: "18%", width: 380, height: 380, animationDelay: "-14s" }}
      />
    </div>
  );
}

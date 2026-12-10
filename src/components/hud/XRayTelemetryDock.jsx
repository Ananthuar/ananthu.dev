import { useEffect, useState } from "react";

const DECK_KEYS = [":", "t", "x", "j", "k"];

export default function XRayTelemetryDock({
  xrayMode,
  telemetry,
  activeArchetype,
  theme,
  onOpenCommand,
  onToggleXray,
  onCycleTheme,
}) {
  const [pressedKey, setPressedKey] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      const k = e.key.toLowerCase();
      if (DECK_KEYS.includes(k)) {
        setPressedKey(k);
        setTimeout(() => setPressedKey((prev) => (prev === k ? null : prev)), 260);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      {/* Subtle architectural scanline veil when X-Ray is enabled */}
      {xrayMode && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-20 pointer-events-none xray-scanlines opacity-65"
        />
      )}

      {/* Bottom Floating Telemetry & Keycap Bar */}
      <div className="fixed bottom-4 left-4 right-4 z-40 pointer-events-none flex flex-wrap items-end justify-between gap-3">
        {/* Left: Live 3D WebGL X-Ray Inspector Panel */}
        {xrayMode ? (
          <div className="pointer-events-auto panel-elevated rounded-lg px-3.5 py-2.5 font-mono text-[10px] tracking-wider border-[var(--accent)]/60 shadow-xl max-w-full">
            <div className="flex items-center gap-2 text-[var(--accent)] mb-1.5 uppercase">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
              <span>3D X-RAY INSPECTOR // ACTIVE</span>
              <button
                type="button"
                onClick={onToggleXray}
                className="ml-2 underline text-[var(--muted)] hover:text-[var(--ink)]"
              >
                [exit]
              </button>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-x-4 gap-y-1 text-[var(--muted)]">
              <div>
                <span className="text-[var(--dim)] block">FPS</span>
                <span className="text-[var(--ink)]">{telemetry?.fps ?? 60}</span>
              </div>
              <div>
                <span className="text-[var(--dim)] block">VERTS</span>
                <span className="text-[var(--ink)]">{telemetry?.vertices ?? "—"}</span>
              </div>
              <div>
                <span className="text-[var(--dim)] block">CALLS</span>
                <span className="text-[var(--ink)]">{telemetry?.drawCalls ?? "—"}</span>
              </div>
              <div className="hidden sm:block">
                <span className="text-[var(--dim)] block">CAM XYZ</span>
                <span className="text-[var(--ink)]">
                  {telemetry?.cam ? `${telemetry.cam.x},${telemetry.cam.y},${telemetry.cam.z}` : "0,0,8.8"}
                </span>
              </div>
              <div className="hidden sm:block">
                <span className="text-[var(--dim)] block">MORPH</span>
                <span className="text-[var(--accent)]">{activeArchetype}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-md panel-elevated font-mono text-[10px] tracking-[0.16em] text-[var(--muted)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
            <span>3D MORPH: {activeArchetype.toUpperCase()}</span>
            <span className="text-[var(--dim)]">·</span>
            <span>{telemetry?.scrollPct ?? 0}%</span>
          </div>
        )}

        {/* Right: Reactive Wireframe Keycap Deck */}
        <div className="pointer-events-auto ml-auto hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg panel-elevated font-mono text-[10px]">
          <button
            type="button"
            onClick={onOpenCommand}
            className={`px-2 py-1 rounded border transition-all ${
              pressedKey === ":"
                ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--bg)]"
                : "border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--accent)]"
            }`}
          >
            : cmd
          </button>
          <button
            type="button"
            onClick={onCycleTheme}
            className={`px-2 py-1 rounded border transition-all ${
              pressedKey === "t"
                ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--bg)]"
                : "border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--accent)]"
            }`}
          >
            t {theme.slug}
          </button>
          <button
            type="button"
            onClick={onToggleXray}
            className={`px-2 py-1 rounded border transition-all ${
              xrayMode || pressedKey === "x"
                ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--bg)]"
                : "border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--accent)]"
            }`}
          >
            x xray
          </button>
          <span
            className={`px-1.5 py-1 rounded border text-[var(--dim)] ${
              pressedKey === "j" || pressedKey === "k"
                ? "border-[var(--accent)] text-[var(--accent)]"
                : "border-[var(--line)]"
            }`}
          >
            j/k
          </span>
        </div>
      </div>
    </>
  );
}

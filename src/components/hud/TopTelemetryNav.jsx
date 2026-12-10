import { RefreshCw, ScanLine, Terminal, Palette } from "lucide-react";
import { PERSONAL_DATA } from "../../constants/data";

const NAV_ITEMS = [
  { id: "projects", code: "01", label: "Work" },
  { id: "stack", code: "02", label: "Stack" },
  { id: "about", code: "03", label: "Story" },
  { id: "contact", code: "04", label: "Contact" },
];

export default function TopTelemetryNav({
  theme,
  xrayMode,
  onToggleXray,
  onOpenCommand,
  onOpenThemes,
  syncState,
  projectCount,
  onForceSync,
  scrollPct = 0,
}) {
  const isSyncing = syncState === "syncing" || syncState === "booting";

  return (
    <header className="fixed top-0 left-0 right-0 z-40">
      {/* Hairline scroll progress track */}
      <div className="h-[2px] w-full bg-[var(--line)]">
        <div
          className="h-full bg-[var(--accent)] transition-[width] duration-150"
          style={{ width: `${Math.min(100, Math.max(0, scrollPct))}%` }}
        />
      </div>

      <div className="backdrop-blur-xl bg-[var(--bg)]/78 border-b border-[var(--line)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-14 flex items-center justify-between gap-3">
          {/* Brand Monogram */}
          <a
            href="#top"
            className="group flex items-center gap-2.5 font-mono text-xs tracking-wider text-[var(--ink)] shrink-0"
          >
            <span className="inline-flex items-center justify-center w-7 h-7 border border-[var(--line-strong)] group-hover:border-[var(--accent)] bg-[var(--surface)] font-display font-bold text-[11px] text-[var(--accent)] transition-colors">
              {PERSONAL_DATA.monogram}
            </span>
            <span className="font-medium hidden sm:inline">{PERSONAL_DATA.handle}</span>
          </a>

          {/* Editorial Numbered Navigation */}
          <nav className="hidden md:flex items-center gap-6 font-mono text-[11px] uppercase tracking-[0.16em]">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="group flex items-center gap-1.5 text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
              >
                <span className="text-[var(--accent)]/80 group-hover:text-[var(--accent)]">
                  {item.code}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          {/* Interactive Lab Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 font-mono text-[11px]">
            {/* Live GitHub Sync Pill */}
            <button
              type="button"
              onClick={onForceSync}
              title="Force live sync from github.com/Ananthuar"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--accent)] text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
            >
              <RefreshCw
                size={12}
                className={`${isSyncing ? "animate-spin text-[var(--accent)]" : "text-[var(--accent-2)]"}`}
              />
              <span className="hidden sm:inline uppercase tracking-wider text-[10px]">
                {syncState === "live"
                  ? `LIVE · ${projectCount}`
                  : syncState === "cached"
                  ? `SYNCED · ${projectCount}`
                  : isSyncing
                  ? "SYNCING"
                  : `SNAP · ${projectCount}`}
              </span>
            </button>

            {/* X-Ray 3D Wireframe Inspector Toggle */}
            <button
              type="button"
              onClick={onToggleXray}
              title="Toggle 3D X-Ray Wireframe Inspector (x)"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border transition-colors ${
                xrayMode
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--bg)] font-semibold"
                  : "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--accent)]"
              }`}
            >
              <ScanLine size={12} />
              <span className="hidden lg:inline uppercase tracking-wider text-[10px]">
                {xrayMode ? "X-Ray On" : "X-Ray"}
              </span>
            </button>

            {/* Theme Picker */}
            <button
              type="button"
              onClick={onOpenThemes}
              title="Switch Theme (:theme or t)"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--accent)] text-[var(--ink)] transition-colors"
            >
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: theme.accent }}
              />
              <Palette size={12} className="sm:hidden text-[var(--muted)]" />
              <span className="hidden sm:inline text-[10px] uppercase tracking-wider">
                {theme.slug}
              </span>
            </button>

            {/* Neovim Command Bar Trigger */}
            <button
              type="button"
              onClick={onOpenCommand}
              title="Open Command Bar (press :)"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-[var(--line-strong)] bg-[var(--surface-strong)] hover:border-[var(--accent)] text-[var(--accent)] transition-colors"
            >
              <Terminal size={12} />
              <span className="text-[10px] tracking-wider">:cmd</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

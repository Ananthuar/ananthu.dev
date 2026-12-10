import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  GitBranch,
  Maximize2,
  RefreshCw,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { GITHUB_USERNAME } from "../constants/data";
import { formatRelativeDate } from "../services/githubSync";

const FILTERS = [
  { id: "ALL", label: "All Works" },
  { id: "AI", label: "AI & ML" },
  { id: "SYSTEMS", label: "Media & Systems" },
  { id: "APPS", label: "Web & Mobile" },
];

function matchesFilter(project, filter, languageFilter) {
  if (languageFilter) {
    const langLower = languageFilter.toLowerCase();
    const inPrimary = (project.primaryLanguage || "").toLowerCase() === langLower;
    const inStack = (project.techStack || []).some(
      (t) => t.toLowerCase() === langLower || t.toLowerCase().includes(langLower)
    );
    if (!inPrimary && !inStack) return false;
  }

  if (filter === "ALL") return true;
  const cat = (project.category || "").toUpperCase();
  if (filter === "AI") {
    return cat.includes("AI") || cat.includes("ML") || cat.includes("RESEARCH");
  }
  if (filter === "SYSTEMS") {
    return cat.includes("MEDIA") || cat.includes("SYSTEMS") || cat.includes("REAL-TIME");
  }
  if (filter === "APPS") {
    return cat.includes("WEB") || cat.includes("MOBILE") || cat.includes("OPEN SOURCE");
  }
  return true;
}

export default function Projects({
  projects = [],
  syncState,
  lastSyncedAt,
  autoDiscoveredCount = 0,
  onForceSync,
  onFocusArchetype,
  languageFilter,
  onClearLanguageFilter,
}) {
  const [filter, setFilter] = useState("ALL");
  const [lightboxProject, setLightboxProject] = useState(null);

  useEffect(() => {
    if (!lightboxProject) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setLightboxProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxProject]);

  const filteredProjects = useMemo(
    () => projects.filter((p) => matchesFilter(p, filter, languageFilter)),
    [projects, filter, languageFilter]
  );

  const isSyncing = syncState === "syncing" || syncState === "booting";

  return (
    <section
      id="projects"
      className="relative py-24 md:py-32 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto"
    >
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-[var(--line)] pb-10 mb-14">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--accent)] mb-4">
            01 // SELECTED WORKS & LIVE GITHUB ARCHIVE
          </p>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-[-0.03em] text-[var(--ink)] leading-[0.95]">
            Engineered{" "}
            <span className="font-editorial italic font-normal text-5xl sm:text-6xl md:text-7xl text-[var(--accent)]">
              Artifacts
            </span>
          </h2>
          <p className="mt-4 max-w-xl font-mono text-xs sm:text-sm leading-6 text-[var(--muted)]">
            Hover any project to morph the 3D spatial construct. New public repositories pushed to{" "}
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--ink)] underline decoration-[var(--accent)]/60 underline-offset-4 hover:text-[var(--accent)]"
            >
              @{GITHUB_USERNAME}
            </a>{" "}
            appear here automatically.
          </p>
        </div>

        {/* Live Sync Status Card */}
        <div className="panel-elevated rounded-xl p-4 font-mono text-[11px] min-w-[260px]">
          <div className="flex items-center justify-between gap-4 mb-2">
            <span className="inline-flex items-center gap-2 text-[var(--accent-2)] uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-2)]" />
              {syncState === "live"
                ? "GITHUB LIVE API"
                : syncState === "cached"
                ? "GITHUB SYNCED"
                : "SNAPSHOT ACTIVE"}
            </span>
            <button
              type="button"
              onClick={onForceSync}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[var(--line-strong)] hover:border-[var(--accent)] text-[var(--ink)] transition-colors"
            >
              <RefreshCw size={11} className={isSyncing ? "animate-spin text-[var(--accent)]" : ""} />
              <span>Sync</span>
            </button>
          </div>
          <div className="text-[var(--muted)] flex items-center justify-between text-[10px]">
            <span>{projects.length} indexed works</span>
            <span>
              {lastSyncedAt
                ? `Updated ${new Date(lastSyncedAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}`
                : "Auto-discovery on"}
            </span>
          </div>
          {autoDiscoveredCount > 0 && (
            <div className="mt-2 pt-2 border-t border-[var(--line)] text-[10px] text-[var(--accent)] flex items-center gap-1.5">
              <Sparkles size={11} />
              <span>
                {autoDiscoveredCount} new repo{autoDiscoveredCount > 1 ? "s" : ""} auto-discovered
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-3.5 py-2 rounded border text-[11px] uppercase tracking-[0.14em] transition-all ${
                  active
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--bg)] font-semibold"
                    : "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--line-strong)]"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {languageFilter && (
          <button
            type="button"
            onClick={onClearLanguageFilter}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-[var(--accent)] bg-[var(--surface-strong)] font-mono text-[11px] text-[var(--accent)]"
          >
            <span>3D Filter: {languageFilter}</span>
            <X size={12} />
          </button>
        )}
      </div>

      {/* Exhibition Cards */}
      <div className="flex flex-col gap-12 md:gap-16">
        {filteredProjects.map((project, index) => (
          <ProjectPlate
            key={project.id}
            project={project}
            index={index}
            total={filteredProjects.length}
            onHover={() => onFocusArchetype?.(project.threeArchetype || "neuralCore")}
            onInspect={() => setLightboxProject(project)}
          />
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="panel-surface rounded-xl p-12 text-center font-mono text-sm text-[var(--muted)]">
          No repositories match the current filter.{" "}
          <button
            type="button"
            onClick={() => {
              setFilter("ALL");
              onClearLanguageFilter?.();
            }}
            className="text-[var(--accent)] underline ml-2"
          >
            Reset filters
          </button>
        </div>
      )}

      {/* Auto-Sync Protocol Note */}
      <div className="mt-14 pt-6 border-t border-[var(--line)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-[11px] text-[var(--dim)]">
        <span>
          // AUTO-SYNC PROTOCOL: Push any public repo to github.com/{GITHUB_USERNAME} → indexed live + daily Actions snapshot.
        </span>
        <span>Add topic &ldquo;portfolio-hide&rdquo; to exclude drafts.</span>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-lg flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${lightboxProject.title} project details`}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[var(--line-strong)] bg-[var(--bg-elevated)] text-[var(--ink)] shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--line)] font-mono text-xs">
                <div className="flex items-center gap-3">
                  <span className="text-[var(--accent)]">{lightboxProject.category}</span>
                  <span className="text-[var(--dim)]">/</span>
                  <span>{lightboxProject.title}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxProject(null)}
                  className="p-1.5 rounded border border-[var(--line)] hover:border-[var(--accent)] text-[var(--muted)] hover:text-[var(--ink)]"
                  aria-label="Close project preview"
                >
                  <X size={15} />
                </button>
              </div>

              <div className="p-5 sm:p-7">
                {lightboxProject.image && (
                  <div className="rounded-xl overflow-hidden border border-[var(--line)] bg-[var(--bg)] mb-6 flex items-center justify-center max-h-[460px]">
                    <img
                      src={lightboxProject.image}
                      alt={lightboxProject.title}
                      className={
                        lightboxProject.type === "mobile"
                          ? "max-h-[430px] w-auto object-contain py-4"
                          : "w-full h-full max-h-[460px] object-cover"
                      }
                    />
                  </div>
                )}

                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[var(--ink)]">
                  {lightboxProject.title}
                </h3>
                <p className="mt-3 font-mono text-xs sm:text-sm leading-7 text-[var(--muted)]">
                  {lightboxProject.summary}
                </p>

                {lightboxProject.highlights?.length > 0 && (
                  <ul className="mt-5 space-y-2 border-t border-[var(--line)] pt-5 font-mono text-xs text-[var(--ink)]/90">
                    {lightboxProject.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="text-[var(--accent)] shrink-0">→</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {lightboxProject.github && (
                    <a
                      href={lightboxProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[var(--accent)] text-[var(--bg)] font-mono font-semibold text-xs uppercase tracking-wider"
                    >
                      <GitBranch size={13} />
                      <span>Open on GitHub</span>
                      <ArrowUpRight size={13} />
                    </a>
                  )}
                  {lightboxProject.liveUrl && (
                    <a
                      href={lightboxProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[var(--line-strong)] hover:border-[var(--accent)] font-mono text-xs uppercase tracking-wider text-[var(--ink)]"
                    >
                      <span>{lightboxProject.liveLabel || "Live Site"}</span>
                      <ArrowUpRight size={13} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ProjectPlate({ project, index, total, onHover, onInspect }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [imgFailed, setImgFailed] = useState(false);

  const isReversed = index % 2 === 1;
  const numStr = String(index + 1).padStart(2, "0");
  const totalStr = String(total).padStart(2, "0");

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 8, ry: px * 10 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={onHover}
      className="group relative rounded-2xl panel-elevated border border-[var(--line)] hover:border-[var(--line-strong)] transition-colors duration-500 overflow-hidden"
    >
      {/* Top Plate Telemetry Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-3 border-b border-[var(--line)] font-mono text-[10px] uppercase tracking-[0.18em]">
        <div className="flex items-center gap-3">
          <span className="text-[var(--accent)] font-semibold">
            {numStr} / {totalStr}
          </span>
          <span className="text-[var(--dim)]">·</span>
          <span className="text-[var(--muted)]">{project.category}</span>
        </div>

        <div className="flex items-center gap-3 text-[var(--dim)]">
          {project.isAutoDiscovered && (
            <span className="px-2 py-0.5 rounded bg-[var(--accent-2)]/15 border border-[var(--accent-2)]/40 text-[var(--accent-2)]">
              AUTO-SYNCED
            </span>
          )}
          {project.status && !project.isAutoDiscovered && (
            <span className="px-2 py-0.5 rounded bg-[var(--surface-strong)] border border-[var(--line-strong)] text-[var(--accent)]">
              {project.status}
            </span>
          )}
          <span>{formatRelativeDate(project.pushedAt)}</span>
          {project.stars > 0 && (
            <span className="inline-flex items-center gap-1 text-[var(--accent)]">
              <Star size={10} />
              {project.stars}
            </span>
          )}
        </div>
      </div>

      {/* Main Split Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 p-5 sm:p-7 lg:p-9 items-center">
        {/* Copy Column */}
        <div
          className={`lg:col-span-6 flex flex-col ${
            isReversed ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <h3 className="font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.02em] text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors duration-300">
            {project.title}
          </h3>

          <p className="mt-3 font-editorial italic text-xl sm:text-2xl text-[var(--ink)]/90 leading-snug">
            {project.tagline}
          </p>

          <p className="mt-4 font-mono text-xs leading-6 text-[var(--muted)]">
            {project.summary}
          </p>

          {project.highlights?.length > 0 && (
            <ul className="mt-5 space-y-1.5 font-mono text-[11px] text-[var(--ink)]/85">
              {project.highlights.slice(0, 3).map((point, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[var(--accent)] shrink-0">›</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Tech Stack Chips */}
          <div className="mt-6 flex flex-wrap gap-2 font-mono text-[10px]">
            {(project.techStack || []).map((tech, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] group-hover:border-[var(--line-strong)] group-hover:text-[var(--ink)] transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Row */}
          <div className="mt-7 flex flex-wrap items-center gap-3 font-mono text-xs">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[var(--ink)] text-[var(--bg)] font-semibold text-[11px] uppercase tracking-[0.14em] hover:bg-[var(--accent)] transition-colors"
              >
                <GitBranch size={13} />
                <span>GitHub Source</span>
                <ArrowUpRight size={13} />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[var(--line-strong)] hover:border-[var(--accent)] text-[var(--ink)] text-[11px] uppercase tracking-[0.14em] transition-colors"
              >
                <span>{project.liveLabel || "Live Site"}</span>
                <ArrowUpRight size={13} className="text-[var(--accent)]" />
              </a>
            )}
            <button
              type="button"
              onClick={onInspect}
              className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-md border border-[var(--line)] hover:border-[var(--accent)] text-[var(--muted)] hover:text-[var(--ink)] text-[11px] uppercase tracking-wider transition-colors"
            >
              <Maximize2 size={12} />
              <span>Inspect</span>
            </button>
          </div>
        </div>

        {/* Interactive 3D Perspective Visual Frame */}
        <div
          className={`lg:col-span-6 ${isReversed ? "lg:order-1" : "lg:order-2"}`}
          style={{ perspective: "1100px" }}
        >
          <div
            onPointerMove={handlePointerMove}
            onPointerLeave={resetTilt}
            onClick={onInspect}
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="relative cursor-pointer rounded-xl border border-[var(--line)] group-hover:border-[var(--line-strong)] bg-[var(--bg)]/90 overflow-hidden aspect-[16/10] flex items-center justify-center shadow-2xl"
          >
            {/* CAD Corner Brackets */}
            <span className="pointer-events-none absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-[var(--accent)]/60 z-20" />
            <span className="pointer-events-none absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-[var(--accent)]/60 z-20" />
            <span className="pointer-events-none absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-[var(--accent)]/60 z-20" />
            <span className="pointer-events-none absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-[var(--accent)]/60 z-20" />

            {project.type === "mobile" && project.image && !imgFailed ? (
              <div className="relative z-10 flex items-end justify-center gap-4 h-full pt-6 pb-3 px-4 hairline-grid-bg w-full">
                <div className="relative h-[88%] aspect-[9/19] rounded-[1.6rem] border-2 border-[var(--line-strong)] bg-black shadow-2xl overflow-hidden group-hover:scale-[1.03] transition-transform duration-500">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="hidden sm:block relative h-[74%] aspect-[9/19] rounded-[1.4rem] border border-[var(--line)] bg-black/80 shadow-xl overflow-hidden opacity-55 -translate-y-2">
                  <img
                    src={project.image}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="w-full h-full object-cover object-center scale-110 blur-[1px]"
                  />
                </div>
              </div>
            ) : project.image && !imgFailed ? (
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover object-center opacity-90 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-700"
              />
            ) : (
              /* Procedural Blueprint Cover for newly auto-discovered GitHub repos when offline */
              <div className="w-full h-full hairline-grid-bg flex flex-col items-center justify-center p-6 text-center font-mono">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[var(--accent)] mb-2">
                  {project.primaryLanguage || "REPOSITORY"} // BLUEPRINT
                </span>
                <span className="font-display font-extrabold text-3xl sm:text-4xl text-[var(--ink)] tracking-tight">
                  {project.title}
                </span>
                <span className="mt-2 text-[11px] text-[var(--dim)]">
                  github.com/{GITHUB_USERNAME}/{project.repoName}
                </span>
              </div>
            )}

            {/* Hover overlay caption */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/75 via-black/25 to-transparent flex items-center justify-between font-mono text-[10px] text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span>ARCHETYPE // {(project.threeArchetype || "neuralCore").toUpperCase()}</span>
              <span>CLICK TO EXPAND ↗</span>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

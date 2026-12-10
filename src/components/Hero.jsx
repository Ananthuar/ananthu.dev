import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, FileText, Sparkles } from "lucide-react";
import { PERSONAL_DATA } from "../constants/data";

export default function Hero({
  projectCount = 8,
  totalPublicRepos = 9,
  syncState = "live",
  onOpenCommand,
  onFocusArchetype,
}) {
  return (
    <section
      id="top"
      onMouseEnter={() => onFocusArchetype?.("neuralCore")}
      className="relative min-h-screen flex flex-col justify-between pt-24 pb-24 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto"
    >
      {/* Top Architectural Telemetry Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-5 font-mono text-[11px] tracking-[0.14em]"
      >
        <div className="inline-flex items-center gap-2.5 text-[var(--ink)]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-2)] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent-2)]" />
          </span>
          <span className="uppercase">{PERSONAL_DATA.availability}</span>
        </div>

        <div className="flex items-center gap-4 text-[var(--muted)]">
          <span>{PERSONAL_DATA.location}</span>
          <span className="hidden sm:inline text-[var(--dim)]">/</span>
          <span className="hidden sm:inline text-[var(--dim)]">{PERSONAL_DATA.coordinates}</span>
        </div>
      </motion.div>

      {/* Main Asymmetric Editorial Lockup (Right side stays open for the Three.js 3D sculptural core!) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end my-auto py-12 lg:py-16">
        <div className="lg:col-span-8 flex flex-col items-start">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-mono text-xs uppercase tracking-[0.26em] text-[var(--accent)] mb-5"
          >
            00 // {PERSONAL_DATA.role}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-full font-display font-extrabold text-[clamp(2.05rem,7.6vw,6.9rem)] leading-[0.9] tracking-[-0.04em] text-[var(--ink)] uppercase"
          >
            Ananthu
            <span className="flex flex-wrap items-baseline gap-x-4 sm:gap-x-5 mt-2">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--ink)] via-[var(--accent)] to-[var(--accent-2)]">
                A R
              </span>
              <span className="font-editorial italic font-normal normal-case tracking-normal text-[clamp(1.75rem,5vw,4.5rem)] text-[var(--accent)] leading-none">
                builds intelligent
              </span>
            </span>
            <span className="block font-editorial italic font-normal normal-case tracking-normal text-[clamp(1.95rem,5.6vw,4.9rem)] text-[var(--ink)]/90 leading-[1.02] mt-1">
              autonomous systems.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32 }}
            className="mt-7 max-w-xl font-mono text-xs sm:text-sm leading-7 text-[var(--muted)]"
          >
            {PERSONAL_DATA.tagline}
          </motion.p>

          {/* Editorial Action Row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.44 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-[var(--accent)] text-[var(--bg)] font-mono font-semibold text-xs uppercase tracking-[0.18em] hover:brightness-110 active:scale-[0.98] transition-all shadow-lg"
            >
              <span>Inspect Works</span>
              <ArrowDownRight
                size={15}
                className="group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform"
              />
            </a>

            <a
              href={PERSONAL_DATA.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-5 py-3.5 rounded-md border border-[var(--line-strong)] bg-[var(--surface)] hover:border-[var(--accent)] text-[var(--ink)] font-mono text-xs uppercase tracking-[0.16em] transition-all"
            >
              <FileText size={14} className="text-[var(--accent)]" />
              <span>Resume</span>
              <ArrowUpRight size={13} className="text-[var(--muted)] group-hover:text-[var(--accent)]" />
            </a>

            <button
              type="button"
              onClick={onOpenCommand}
              className="inline-flex items-center gap-2 px-4 py-3.5 rounded-md border border-[var(--line)] hover:border-[var(--accent)] text-[var(--muted)] hover:text-[var(--ink)] font-mono text-xs tracking-wider transition-all"
            >
              <Sparkles size={13} className="text-[var(--accent-2)]" />
              <span>:theme / :xray</span>
            </button>
          </motion.div>
        </div>

        {/* Right: Compact Framing Dossier Card (keeps space around it open for Three.js sculpture) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 lg:justify-self-end w-full max-w-sm"
        >
          <div className="panel-elevated rounded-xl p-4 border border-[var(--line-strong)] shadow-2xl">
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 rounded-lg overflow-hidden border border-[var(--line-strong)] shrink-0 bg-[var(--bg)]">
                <img
                  src={PERSONAL_DATA.profilePhoto}
                  alt={PERSONAL_DATA.name}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="min-w-0 font-mono">
                <div className="text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
                  OPERATOR // @ANANTHUAR
                </div>
                <div className="font-display font-bold text-lg text-[var(--ink)] truncate">
                  {PERSONAL_DATA.name}
                </div>
                <div className="text-[11px] text-[var(--muted)] truncate">
                  B.Tech CSE · AI / ML / Systems
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3.5 border-t border-[var(--line)] grid grid-cols-3 gap-2 font-mono">
              <div>
                <div className="text-[10px] text-[var(--dim)] uppercase">SHOWCASE</div>
                <div className="text-base font-semibold text-[var(--ink)]">
                  0{projectCount}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-[var(--dim)] uppercase">GH REPOS</div>
                <div className="text-base font-semibold text-[var(--accent)]">
                  {totalPublicRepos}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-[var(--dim)] uppercase">SYNC</div>
                <div className="text-xs font-semibold text-[var(--accent-2)] uppercase mt-1">
                  {syncState === "live" ? "LIVE" : syncState === "cached" ? "AUTO" : "READY"}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Choreography Strip */}
      <div className="flex items-center justify-between gap-4 border-t border-[var(--line)] pt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--dim)]">
        <span>SCROLL TO MORPH 3D FIELD ↓</span>
        <span className="hidden sm:inline">
          PRESS [:] FOR COMMANDS · [T] CYCLE PALETTE · [X] X-RAY INSPECTOR
        </span>
      </div>
    </section>
  );
}

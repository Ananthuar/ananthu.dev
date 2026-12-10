import { motion } from "framer-motion";
import { PERSONAL_DATA } from "../constants/data";
import LanguageConstellation3D from "./three/LanguageConstellation3D";

function formatKB(bytes) {
  if (!bytes) return "—";
  if (bytes >= 1000000) return `${(bytes / 1000000).toFixed(2)} MB`;
  return `${Math.round(bytes / 1000)} KB`;
}

export default function Skills({
  languages = [],
  theme,
  xrayMode,
  selectedLang,
  onSelectLang,
  onFocusArchetype,
}) {
  const maxShare = Math.max(1, ...languages.map((l) => l.share || 1));

  return (
    <section
      id="stack"
      onMouseEnter={() => onFocusArchetype?.("opticalFrustum")}
      className="relative py-24 md:py-32 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto"
    >
      {/* Header */}
      <div className="border-b border-[var(--line)] pb-10 mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--accent)] mb-4">
            02 // 3D GITHUB CONSTELLATION & CORE STACK
          </p>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-[-0.03em] text-[var(--ink)] leading-[0.95]">
            Technical{" "}
            <span className="font-editorial italic font-normal text-5xl sm:text-6xl md:text-7xl text-[var(--accent)]">
              Topology
            </span>
          </h2>
        </div>
        <p className="max-w-md font-mono text-xs leading-6 text-[var(--muted)]">
          Live language distribution aggregated from GitHub repositories—drag the 3D orbital sphere or click any node to cross-filter works.
        </p>
      </div>

      {/* Top Row: Interactive 3D Constellation + Terminal Language Histogram */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-14">
        <div className="lg:col-span-7">
          <LanguageConstellation3D
            languages={languages}
            theme={theme}
            xrayMode={xrayMode}
            selectedLang={selectedLang}
            onSelectLang={(lang) => {
              onSelectLang?.(lang === selectedLang ? null : lang);
            }}
          />
        </div>

        {/* Neovim-inspired Live Terminal Language Histogram */}
        <div className="lg:col-span-5 panel-elevated rounded-xl p-5 sm:p-6 flex flex-col justify-between font-mono">
          <div>
            <div className="flex items-center justify-between text-[11px] border-b border-[var(--line)] pb-3 mb-4">
              <span className="text-[var(--accent)]">
                ananthu@dev ~ &gt; stack --languages
              </span>
              <span className="text-[var(--dim)]">LIVE BYTES</span>
            </div>

            <div className="space-y-3">
              {languages.slice(0, 7).map((lang) => {
                const pct = Math.max(8, Math.round((lang.share / maxShare) * 100));
                const active = selectedLang === lang.name;
                return (
                  <button
                    key={lang.name}
                    type="button"
                    onClick={() => onSelectLang?.(active ? null : lang.name)}
                    className={`w-full text-left group p-1.5 -mx-1.5 rounded transition-colors ${
                      active ? "bg-[var(--surface-strong)]" : "hover:bg-[var(--surface)]"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span
                        className={
                          active
                            ? "text-[var(--accent)] font-semibold"
                            : "text-[var(--ink)] group-hover:text-[var(--accent)]"
                        }
                      >
                        {lang.name}
                      </span>
                      <span className="text-[11px] text-[var(--muted)]">
                        {lang.share}% · {formatKB(lang.bytes)}
                      </span>
                    </div>
                    <div className="h-2 w-full bg-[var(--surface-strong)] rounded-sm overflow-hidden">
                      <div
                        className="h-full transition-all duration-700"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: active ? "var(--accent)" : "var(--accent-2)",
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 pt-3 border-t border-[var(--line)] flex items-center justify-between text-[10px] text-[var(--dim)]">
            <span>CLICK ANY LANGUAGE TO FILTER PROJECTS</span>
            {selectedLang && (
              <a href="#projects" className="text-[var(--accent)] underline">
                View {selectedLang} ↗
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Row: 4-Column Architectural Proficiency Matrix */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[var(--line)]">
        {PERSONAL_DATA.skillGroups.map((group, idx) => (
          <motion.div
            key={group.domain}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: idx * 0.06 }}
            className="p-6 border-r border-b border-[var(--line)] bg-[var(--surface)] backdrop-blur-md"
          >
            <div className="flex items-center justify-between font-mono text-[10px] text-[var(--accent)] mb-4">
              <span>{group.code}</span>
              <span className="text-[var(--dim)]">DOMAIN</span>
            </div>
            <h3 className="font-display font-bold text-base tracking-wide text-[var(--ink)] mb-4">
              {group.domain}
            </h3>
            <ul className="space-y-2 font-mono text-xs text-[var(--muted)]">
              {group.items.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-[var(--accent)]" />
                  <span className="hover:text-[var(--ink)] transition-colors">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

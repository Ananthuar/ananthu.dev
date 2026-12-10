import { motion } from "framer-motion";
import { PERSONAL_DATA } from "../constants/data";

export default function About({ onFocusArchetype }) {
  return (
    <section
      id="about"
      onMouseEnter={() => onFocusArchetype?.("orbitalRibbon")}
      className="relative py-24 md:py-32 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto"
    >
      <div className="border-b border-[var(--line)] pb-10 mb-14">
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--accent)] mb-4">
          03 // THE NARRATIVE
        </p>
        <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-[-0.03em] text-[var(--ink)] leading-[0.95]">
          Operator{" "}
          <span className="font-editorial italic font-normal text-5xl sm:text-6xl md:text-7xl text-[var(--accent)]">
            Dossier
          </span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left: Framed Portrait Plate */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75 }}
          className="lg:col-span-4"
        >
          <div className="panel-elevated rounded-xl p-3 border border-[var(--line-strong)]">
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden bg-[var(--bg)]">
              <img
                src={PERSONAL_DATA.profilePhoto}
                alt={PERSONAL_DATA.name}
                className="w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 to-transparent font-mono text-[10px] text-white/85 flex items-center justify-between">
                <span>{PERSONAL_DATA.location.toUpperCase()}</span>
                <span className="text-[var(--accent)]">EN / ML</span>
              </div>
            </div>
            <div className="mt-3 px-1 flex items-center justify-between font-mono text-[10px] text-[var(--muted)]">
              <span>REF // ANANTHU_AR</span>
              <span>{PERSONAL_DATA.coordinates}</span>
            </div>
          </div>
        </motion.div>

        {/* Right: Narrative Prose + Terminal Whoami */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.08 }}
          className="lg:col-span-8 flex flex-col gap-8"
        >
          <p className="font-editorial text-2xl sm:text-4xl leading-[1.28] text-[var(--ink)]">
            {PERSONAL_DATA.about}
          </p>

          <div className="panel-elevated rounded-xl p-5 sm:p-6 font-mono text-xs leading-6 border border-[var(--line)]">
            <div className="text-[var(--accent)] mb-2">
              ananthu@dev ~ &gt; whoami --verbose
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-8 text-[var(--muted)]">
              <div>
                <span className="text-[var(--dim)]">FOCUS: </span>
                <span className="text-[var(--ink)]">AI / ML / DL / Multi-Agent NLP</span>
              </div>
              <div>
                <span className="text-[var(--dim)]">ENVIRONMENT: </span>
                <span className="text-[var(--ink)]">Arch Linux · Android · WebGL</span>
              </div>
              <div>
                <span className="text-[var(--dim)]">LANGUAGES: </span>
                <span className="text-[var(--ink)]">English (Fluent) · Malayalam (Native)</span>
              </div>
              <div>
                <span className="text-[var(--dim)]">BEYOND CODE: </span>
                <span className="text-[var(--ink)]">Music Composition · Songwriting</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

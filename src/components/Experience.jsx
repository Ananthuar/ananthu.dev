import { motion } from "framer-motion";
import { PERSONAL_DATA } from "../constants/data";

export default function Experience({ onFocusArchetype }) {
  return (
    <section
      id="experience"
      onMouseEnter={() => onFocusArchetype?.("kernelRing")}
      className="relative py-20 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto"
    >
      <div className="flex items-center gap-4 mb-10 font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
        <span className="w-8 h-px bg-[var(--accent)]" />
        <span>EXPERIENCE</span>
      </div>

      <div className="space-y-6">
        {PERSONAL_DATA.experience.map((exp, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="panel-elevated rounded-xl p-6 sm:p-8 border border-[var(--line)] hover:border-[var(--line-strong)] transition-colors"
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 border-b border-[var(--line)] pb-5 mb-5">
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--accent)] uppercase block mb-2">
                  {exp.index}
                </span>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[var(--ink)]">
                  {exp.role}
                </h3>
                <p className="font-editorial italic text-xl text-[var(--muted)] mt-0.5">
                  {exp.company} · {exp.location}
                </p>
              </div>
              <span className="font-mono text-xs px-3 py-1.5 rounded border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--accent)] h-fit whitespace-nowrap">
                {exp.duration}
              </span>
            </div>

            <p className="font-mono text-xs sm:text-sm leading-7 text-[var(--muted)] max-w-3xl">
              {exp.description}
            </p>

            {exp.tags?.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2 font-mono text-[10px]">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)]/85"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

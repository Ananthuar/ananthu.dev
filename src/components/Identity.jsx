import { motion } from "framer-motion";
import { PERSONAL_DATA } from "../constants/data";

export default function Identity({ onFocusArchetype }) {
  return (
    <section
      onMouseEnter={() => onFocusArchetype?.("knowledgeLattice")}
      className="relative py-24 md:py-36 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-5xl"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--accent)] mb-6">
          // ENGINEERING THESIS
        </p>

        <h2 className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl leading-[1.06] tracking-[-0.03em] text-[var(--ink)]">
          Where{" "}
          <span className="font-editorial italic font-normal text-4xl sm:text-6xl lg:text-7xl text-[var(--accent)]">
            machine intelligence
          </span>{" "}
          meets low-latency hardware, tactile interfaces, and real-world resilience.
        </h2>
      </motion.div>

      {/* Architectural 3-Column Principles */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 border-t border-l border-[var(--line)]">
        {PERSONAL_DATA.philosophy.map((item, idx) => (
          <motion.div
            key={item.index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: idx * 0.08 }}
            className="p-6 md:p-8 border-r border-b border-[var(--line)] bg-[var(--surface)] backdrop-blur-md hover:bg-[var(--surface-strong)] transition-colors"
          >
            <div className="flex items-center justify-between font-mono text-[11px] text-[var(--accent)] mb-4">
              <span>{item.index}</span>
              <span className="text-[var(--dim)]">PRINCIPLE</span>
            </div>
            <h3 className="font-display font-bold text-base tracking-wide text-[var(--ink)] mb-3">
              {item.label}
            </h3>
            <p className="font-mono text-xs leading-6 text-[var(--muted)]">
              {item.detail}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

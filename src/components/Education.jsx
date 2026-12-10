import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import { PERSONAL_DATA } from "../constants/data";

export default function Education() {
  return (
    <section
      id="education"
      className="relative py-20 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto"
    >
      <div className="flex items-center gap-4 mb-10 font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
        <span className="w-8 h-px bg-[var(--accent)]" />
        <span>EDUCATION</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {PERSONAL_DATA.education.map((edu, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: i * 0.08 }}
            className="panel-elevated rounded-xl p-6 sm:p-7 border border-[var(--line)] hover:border-[var(--line-strong)] transition-colors flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-5 font-mono text-[10px]">
                <span className="inline-flex items-center gap-2 text-[var(--accent)] uppercase tracking-[0.18em]">
                  <GraduationCap size={14} />
                  <span>{edu.badge}</span>
                </span>
                <span className="px-2.5 py-1 rounded border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]">
                  {edu.duration}
                </span>
              </div>

              <h3 className="font-display font-bold text-xl sm:text-2xl text-[var(--ink)] leading-snug">
                {edu.degree}
              </h3>
              <p className="mt-1.5 font-editorial italic text-xl text-[var(--muted)]">
                {edu.institution}
              </p>
              <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--dim)]">
                <MapPin size={12} />
                <span>{edu.location}</span>
              </p>

              <p className="mt-4 pt-4 border-t border-[var(--line)] font-mono text-xs leading-6 text-[var(--muted)]">
                {edu.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

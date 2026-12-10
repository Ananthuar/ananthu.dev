import { motion } from "framer-motion";
import { Trophy, ArrowUpRight } from "lucide-react";
import { PERSONAL_DATA } from "../constants/data";

export default function Recognition() {
  if (!PERSONAL_DATA.recognition?.length) return null;

  return (
    <section className="relative py-16 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto">
      <div className="flex items-center gap-4 mb-10 font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
        <span className="w-8 h-px bg-[var(--accent)]" />
        <span>RECOGNITION & SHOWCASES</span>
      </div>

      <div className="space-y-4">
        {PERSONAL_DATA.recognition.map((item, i) => (
          <motion.a
            key={i}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group panel-elevated rounded-xl p-6 border border-[var(--line)] hover:border-[var(--accent)] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-lg border border-[var(--line-strong)] bg-[var(--surface-strong)] flex items-center justify-center shrink-0 text-[var(--accent)]">
                <Trophy size={18} />
              </div>
              <div>
                <div className="font-mono text-[10px] tracking-[0.2em] text-[var(--accent)] uppercase mb-1">
                  HONOR // {item.year}
                </div>
                <h3 className="font-display font-bold text-lg sm:text-xl text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[var(--muted)] leading-6">
                  {item.subtitle}
                </p>
              </div>
            </div>
            <ArrowUpRight
              size={18}
              className="text-[var(--dim)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 self-end sm:self-center"
            />
          </motion.a>
        ))}
      </div>
    </section>
  );
}

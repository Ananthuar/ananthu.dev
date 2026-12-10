import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Mail, Briefcase, MessageCircle } from "lucide-react";
import { PERSONAL_DATA } from "../constants/data";
import { THEMES } from "../constants/themes";

const CHANNELS = [
  {
    code: "01",
    label: "EMAIL",
    icon: Mail,
    description: "Direct technical & hiring enquiries",
    href: `mailto:${PERSONAL_DATA.contact.email}`,
    value: PERSONAL_DATA.contact.email,
  },
  {
    code: "02",
    label: "GITHUB",
    icon: Code2,
    description: "Open-source repos & live commits",
    href: PERSONAL_DATA.contact.github,
    value: "github.com/Ananthuar",
  },
  {
    code: "03",
    label: "LINKEDIN",
    icon: Briefcase,
    description: "Career trajectory & collaborations",
    href: PERSONAL_DATA.contact.linkedin,
    value: "linkedin.com/in/ananthuar03",
  },
  {
    code: "04",
    label: "WHATSAPP",
    icon: MessageCircle,
    description: "Fastest response channel",
    href: PERSONAL_DATA.contact.whatsapp,
    value: "Message directly",
  },
];

export default function Contact({ theme, onSelectTheme, onReplayIntro, onFocusArchetype }) {
  return (
    <footer
      id="contact"
      onMouseEnter={() => onFocusArchetype?.("neuralCore")}
      className="relative pt-24 pb-24 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto border-t border-[var(--line)] mt-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.75 }}
        className="mb-14"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--accent)] mb-4">
          04 // INITIATE HANDSHAKE
        </p>
        <h2 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-[-0.03em] text-[var(--ink)] leading-[0.95]">
          Let&apos;s build something{" "}
          <span className="font-editorial italic font-normal text-5xl sm:text-7xl lg:text-8xl text-[var(--accent)]">
            unforgettable.
          </span>
        </h2>
        <p className="mt-5 max-w-xl font-mono text-xs sm:text-sm leading-7 text-[var(--muted)]">
          Available for AI/ML engineering roles, internships, research collaborations, and ambitious systems architecture.
        </p>
      </motion.div>

      {/* Architectural 4-Cell Contact Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[var(--line)] mb-16">
        {CHANNELS.map((ch, idx) => {
          const Icon = ch.icon;
          return (
            <motion.a
              key={ch.label}
              href={ch.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              className="group p-6 sm:p-8 border-r border-b border-[var(--line)] bg-[var(--surface)] hover:bg-[var(--surface-strong)] backdrop-blur-md transition-all flex flex-col justify-between gap-6"
            >
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em]">
                <span className="inline-flex items-center gap-2 text-[var(--accent)]">
                  <Icon size={14} />
                  <span>
                    {ch.code} // {ch.label}
                  </span>
                </span>
                <ArrowUpRight
                  size={15}
                  className="text-[var(--dim)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </div>
              <div>
                <div className="font-display font-bold text-lg sm:text-xl text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors truncate">
                  {ch.value}
                </div>
                <div className="mt-1 font-mono text-xs text-[var(--muted)]">
                  {ch.description}
                </div>
              </div>
            </motion.a>
          );
        })}
      </div>

      {/* Inline Theme Switcher + Colophon */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pt-8 border-t border-[var(--line)] font-mono text-[11px] text-[var(--dim)]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="uppercase tracking-[0.18em] mr-2">PALETTE:</span>
          {THEMES.map((t) => (
            <button
              key={t.slug}
              type="button"
              onClick={() => onSelectTheme?.(t.slug)}
              title={t.name}
              className={`inline-flex items-center gap-1.5 px-2 py-1 rounded border transition-all ${
                t.slug === theme.slug
                  ? "border-[var(--accent)] text-[var(--accent)] bg-[var(--surface-strong)]"
                  : "border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: t.accent }}
              />
              <span>{t.slug}</span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onReplayIntro}
            className="text-[var(--muted)] hover:text-[var(--accent)] underline underline-offset-4 transition-colors"
          >
            replay :intro
          </button>
          <span>
            © {new Date().getFullYear()} {PERSONAL_DATA.name} · THREE.JS + LIVE GITHUB
          </span>
        </div>
      </div>
    </footer>
  );
}

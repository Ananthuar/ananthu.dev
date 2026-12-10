import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Check, Terminal } from "lucide-react";
import { THEMES } from "../../constants/themes";

const COMMAND_LIST = [
  { cmd: ":theme", desc: "Browse & switch between 8 live UI + Three.js palettes" },
  { cmd: ":xray", desc: "Toggle 3D X-Ray wireframe inspector & WebGL telemetry HUD" },
  { cmd: ":sync", desc: "Force live project & language fetch from github.com/Ananthuar" },
  { cmd: ":projects", desc: "Jump to Selected Works & Auto-Synced GitHub Archive" },
  { cmd: ":stack", desc: "Jump to 3D GitHub Language Constellation & Skills" },
  { cmd: ":about", desc: "Jump to Narrative, Experience & Education" },
  { cmd: ":contact", desc: "Jump to Contact channels" },
  { cmd: ":resume", desc: "Open Ananthu A R's Resume" },
  { cmd: ":intro", desc: "Replay the Animated Code-Wall Boot Intro" },
];

export default function CommandPalette(props) {
  return (
    <AnimatePresence>
      {props.open && (
        <CommandPaletteDialog key={props.initialMode} {...props} />
      )}
    </AnimatePresence>
  );
}

function CommandPaletteDialog({
  initialMode = "cmd",
  onClose,
  theme,
  onSelectTheme,
  xrayMode,
  onToggleXray,
  onForceSync,
  onReplayIntro,
  resumeUrl,
}) {
  const [input, setInput] = useState(initialMode === "theme" ? ":theme " : ":");
  const [feedback, setFeedback] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 20);
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  const trimmed = input.trim().toLowerCase();
  const showThemes = trimmed.startsWith(":theme") || initialMode === "theme";

  const filteredCommands = useMemo(() => {
    if (!trimmed || trimmed === ":") return COMMAND_LIST;
    return COMMAND_LIST.filter(
      (item) =>
        item.cmd.includes(trimmed) ||
        item.desc.toLowerCase().includes(trimmed.replace(/^:/, ""))
    );
  }, [trimmed]);

  const executeCommand = async (raw) => {
    const clean = raw.trim().toLowerCase().replace(/^:/, "");
    if (!clean) return;

    const [verb, arg] = clean.split(/\s+/);

    if (verb === "theme" || verb === "t") {
      if (arg) {
        const found = THEMES.find(
          (t) => t.slug === arg || t.name.toLowerCase() === arg
        );
        if (found) {
          onSelectTheme(found.slug);
          setFeedback(`Switched palette + Three.js lighting to "${found.name}"`);
          setTimeout(onClose, 380);
          return;
        }
        setFeedback(`Unknown theme "${arg}". Pick one below.`);
        return;
      }
      setInput(":theme ");
      return;
    }

    if (verb === "xray" || verb === "x") {
      onToggleXray();
      setFeedback(`3D X-Ray Inspector ${!xrayMode ? "ENABLED" : "DISABLED"}`);
      setTimeout(onClose, 380);
      return;
    }

    if (verb === "sync") {
      setFeedback("Fetching live repos from api.github.com/users/Ananthuar...");
      const res = await onForceSync();
      setFeedback(
        res?.ok
          ? `Synced ${res.count} repositories (${res.source})`
          : `Fallback snapshot active (${res?.error || "rate limit"})`
      );
      setTimeout(onClose, 900);
      return;
    }

    if (verb === "intro") {
      onClose();
      onReplayIntro();
      return;
    }

    if (verb === "resume") {
      window.open(resumeUrl, "_blank", "noopener,noreferrer");
      onClose();
      return;
    }

    const sectionMap = {
      top: "top",
      hero: "top",
      projects: "projects",
      work: "projects",
      stack: "stack",
      skills: "stack",
      about: "about",
      story: "about",
      experience: "experience",
      education: "education",
      contact: "contact",
    };

    if (sectionMap[verb]) {
      const el = document.getElementById(sectionMap[verb]);
      if (el) el.scrollIntoView({ behavior: "smooth" });
      onClose();
      return;
    }

    if (verb === "help" || verb === "?") {
      setInput(":");
      setFeedback("Shortcuts: [:] cmd · [t] cycle theme · [x] x-ray · [j/k] scroll");
      return;
    }

    const directTheme = THEMES.find((t) => t.slug === verb);
    if (directTheme) {
      onSelectTheme(directTheme.slug);
      setFeedback(`Applied theme "${directTheme.name}"`);
      setTimeout(onClose, 380);
      return;
    }

    setFeedback(`Unknown command ":${clean}". Try :theme, :xray, :sync, or :projects`);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-md flex items-start justify-center pt-[10vh] px-4"
    >
      <motion.div
        initial={{ opacity: 0, y: -16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -10, scale: 0.98 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-xl border border-[var(--line-strong)] bg-[var(--bg-elevated)] text-[var(--ink)] shadow-2xl overflow-hidden font-mono"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            executeCommand(input);
          }}
          className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--line)] bg-[var(--bg)]"
        >
          <Terminal size={15} className="text-[var(--accent)] shrink-0" />
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder=":theme sora · :xray · :sync · :projects"
            className="flex-1 bg-transparent outline-none text-sm text-[var(--ink)] placeholder:text-[var(--dim)]"
            aria-label="Command palette input"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-[var(--muted)] hover:text-[var(--ink)]"
            aria-label="Close command palette"
          >
            <X size={15} />
          </button>
        </form>

        {feedback && (
          <div className="px-4 py-2 text-xs bg-[var(--surface-strong)] text-[var(--accent)] border-b border-[var(--line)]">
            › {feedback}
          </div>
        )}

        <div className="p-4 border-b border-[var(--line)]">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
              Live Palettes — UI + Three.js 3D Shaders ({THEMES.length})
            </span>
            <span className="text-[10px] text-[var(--dim)]">active: {theme.name}</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {THEMES.map((t) => {
              const active = t.slug === theme.slug;
              return (
                <button
                  key={t.slug}
                  type="button"
                  onClick={() => {
                    onSelectTheme(t.slug);
                    setFeedback(`Applied "${t.name}" palette`);
                  }}
                  className={`group text-left p-2.5 rounded-lg border transition-all ${
                    active
                      ? "border-[var(--accent)] bg-[var(--surface-strong)]"
                      : "border-[var(--line)] bg-[var(--surface)] hover:border-[var(--line-strong)]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1">
                      <span
                        className="w-3 h-3 rounded-full border border-white/20"
                        style={{ backgroundColor: t.bg }}
                      />
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: t.accent }}
                      />
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: t.accentSecondary }}
                      />
                    </div>
                    {active && <Check size={12} className="text-[var(--accent)]" />}
                  </div>
                  <div className="text-xs font-medium text-[var(--ink)]">{t.name}</div>
                  <div className="text-[10px] text-[var(--dim)] truncate">
                    {t.isLight ? "light" : "dark"}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {!showThemes || trimmed === ":theme" ? (
          <div className="max-h-60 overflow-y-auto divide-y divide-[var(--line)]">
            {filteredCommands.map((item) => (
              <button
                key={item.cmd}
                type="button"
                onClick={() => executeCommand(item.cmd)}
                className="w-full flex items-center justify-between gap-4 px-4 py-2.5 text-left hover:bg-[var(--surface-strong)] transition-colors"
              >
                <span className="text-xs text-[var(--accent)] font-medium shrink-0">
                  {item.cmd}
                </span>
                <span className="text-[11px] text-[var(--muted)] truncate">
                  {item.desc}
                </span>
              </button>
            ))}
          </div>
        ) : null}

        <div className="px-4 py-2.5 bg-[var(--bg)] border-t border-[var(--line)] flex items-center justify-between text-[10px] text-[var(--dim)]">
          <span>Enter to run · Esc to dismiss</span>
          <span>Global keys: [:] cmd · [t] theme · [x] x-ray · [j/k] scroll</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

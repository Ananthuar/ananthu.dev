import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CODE_WALL_SNIPPETS, PERSONAL_DATA } from "../constants/data";

function tokenizeLine(line) {
  if (!line.trim()) return [{ text: " ", kind: "plain" }];
  if (/^\s*(#|\/\/)/.test(line)) {
    return [{ text: line, kind: "comment" }];
  }

  const tokens = [];
  const regex =
    /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b(?:from|import|class|def|return|const|val|fun|package|private|self|in|as|for|if|else)\b|\b(?:EzraBrain|EzraMemory|EzraToolRegistry|PermissionLevel|SurfaceTextureHelper|TextureBufferImpl|RandomForestClassifier|Preview)\b|\b\d+(?:\.\d+)?\b)/g;

  let last = 0;
  let match;
  while ((match = regex.exec(line)) !== null) {
    if (match.index > last) {
      tokens.push({ text: line.slice(last, match.index), kind: "plain" });
    }
    const val = match[0];
    let kind = "fn";
    if (/^["']/.test(val)) kind = "str";
    else if (/^\d/.test(val)) kind = "num";
    else if (/^(from|import|class|def|return|const|val|fun|package|private|self|in|as|for|if|else)$/.test(val)) kind = "kw";
    else kind = "type";
    tokens.push({ text: val, kind });
    last = regex.lastIndex;
  }
  if (last < line.length) {
    tokens.push({ text: line.slice(last), kind: "plain" });
  }
  return tokens;
}

const KIND_COLOR = {
  kw: "text-[var(--kw)]",
  str: "text-[var(--str)]",
  num: "text-[var(--num)]",
  fn: "text-[var(--fn)]",
  type: "text-[var(--type)]",
  comment: "text-[var(--dim)] italic",
  plain: "text-[var(--ink)]/85",
};

export default function BootCodeWallIntro({
  visible,
  onEnter,
  theme,
  onCycleTheme,
  repoCount = 8,
}) {
  const [snippetIndex, setSnippetIndex] = useState(0);
  const [visibleLines, setVisibleLines] = useState(1);

  const snippet = CODE_WALL_SNIPPETS[snippetIndex] || CODE_WALL_SNIPPETS[0];

  const selectSnippet = (idx) => {
    setSnippetIndex(idx);
    setVisibleLines(1);
  };

  useEffect(() => {
    if (!visible) return;
    const interval = setInterval(() => {
      setVisibleLines((prev) => {
        if (prev < snippet.lines.length) return prev + 1;
        return prev;
      });
    }, 85);
    return () => clearInterval(interval);
  }, [visible, snippetIndex, snippet.lines.length]);

  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (e) => {
      if (e.key === "Enter" || e.key === "Escape" || e.key === " ") {
        e.preventDefault();
        onEnter();
      } else if (e.key.toLowerCase() === "t") {
        e.preventDefault();
        onCycleTheme();
      } else if (e.key === "Tab") {
        e.preventDefault();
        setSnippetIndex((i) => (i + 1) % CODE_WALL_SNIPPETS.length);
        setVisibleLines(1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [visible, onEnter, onCycleTheme]);

  const tokenizedLines = useMemo(
    () => snippet.lines.map((line) => tokenizeLine(line)),
    [snippet]
  );

  const mode = visibleLines < snippet.lines.length ? "INSERT" : "NORMAL";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="boot-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -18, filter: "blur(6px)" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--bg)]/95 backdrop-blur-xl text-[var(--ink)] px-5 py-6 md:px-12 md:py-9"
        >
          {/* Top bar */}
          <div className="max-w-6xl w-full mx-auto flex items-center justify-between font-mono text-xs border-b border-[var(--line)] pb-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-6 h-6 border border-[var(--accent)] text-[var(--accent)] font-display font-bold text-[11px]">
                AR
              </span>
              <span className="tracking-wider">{PERSONAL_DATA.handle}</span>
              <span className="hidden sm:inline text-[var(--dim)]">
                // boot.nvim — {repoCount} repos indexed
              </span>
            </div>
            <button
              type="button"
              onClick={onEnter}
              className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors tracking-widest uppercase text-[11px]"
            >
              skip [esc]
            </button>
          </div>

          {/* Center split: Code Wall Buffer + Editorial Launch Plate */}
          <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center my-auto py-6">
            {/* Left: Real Repo Code Buffer */}
            <div className="lg:col-span-7 flex flex-col border border-[var(--line-strong)] bg-[var(--bg)] rounded-lg overflow-hidden shadow-2xl">
              {/* Buffer tabs */}
              <div className="flex items-center gap-1 px-3 py-2 border-b border-[var(--line)] bg-[var(--surface)] overflow-x-auto">
                {CODE_WALL_SNIPPETS.map((s, idx) => {
                  const shortName = s.file.split("/").pop();
                  const active = idx === snippetIndex;
                  return (
                    <button
                      key={s.file}
                      type="button"
                      onClick={() => selectSnippet(idx)}
                      className={`px-2.5 py-1 font-mono text-[11px] rounded transition-colors whitespace-nowrap ${
                        active
                          ? "bg-[var(--accent)] text-[var(--bg)] font-semibold"
                          : "text-[var(--muted)] hover:text-[var(--ink)]"
                      }`}
                    >
                      {shortName}
                    </button>
                  );
                })}
                <span className="ml-auto font-mono text-[10px] text-[var(--dim)] hidden sm:inline">
                  [tab] switch buffer
                </span>
              </div>

              {/* Code lines */}
              <div className="p-4 md:p-5 font-mono text-[11px] sm:text-xs leading-6 min-h-[260px] md:min-h-[320px] overflow-x-auto">
                {tokenizedLines.slice(0, visibleLines).map((tokens, idx) => {
                  const isLast = idx === visibleLines - 1;
                  return (
                    <div
                      key={idx}
                      className={`flex items-start gap-4 ${
                        isLast ? "bg-[var(--surface-strong)] -mx-4 px-4" : ""
                      }`}
                    >
                      <span className="w-5 text-right select-none text-[var(--dim)] shrink-0">
                        {idx + 1}
                      </span>
                      <code className="whitespace-pre">
                        {tokens.map((tok, ti) => (
                          <span key={ti} className={KIND_COLOR[tok.kind]}>
                            {tok.text}
                          </span>
                        ))}
                        {isLast && (
                          <span className="inline-block w-2 h-4 ml-0.5 align-middle bg-[var(--accent)] nvim-cursor" />
                        )}
                      </code>
                    </div>
                  );
                })}
              </div>

              {/* Neovim statusbar */}
              <div className="flex items-center justify-between border-t border-[var(--line)] font-mono text-[11px] bg-[var(--surface)]">
                <div className="flex items-center min-w-0">
                  <span className="px-2.5 py-1 bg-[var(--accent)] text-[var(--bg)] font-semibold tracking-wider">
                    {mode}
                  </span>
                  <span className="px-3 py-1 text-[var(--muted)] truncate">
                    {snippet.file}
                  </span>
                </div>
                <span className="px-3 py-1 text-[var(--dim)] shrink-0">
                  {visibleLines}:{snippet.lines.length} ·{" "}
                  {Math.round((visibleLines / snippet.lines.length) * 100)}%
                </span>
              </div>
            </div>

            {/* Right: Editorial Launch Typography */}
            <div className="lg:col-span-5 flex flex-col items-start text-left">
              <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--accent)] mb-3">
                SPATIAL ENGINE // THREE.JS + LIVE GITHUB
              </span>
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight leading-[0.95] text-[var(--ink)]">
                ANANTHU
                <span className="block font-editorial italic font-normal text-5xl sm:text-6xl md:text-7xl text-[var(--accent)] mt-1">
                  A R — Portfolio
                </span>
              </h1>
              <p className="mt-5 font-mono text-xs sm:text-sm leading-relaxed text-[var(--muted)] max-w-md">
                AI/ML/NLP Developer & CS Engineer crafting autonomous voice agents, zero-copy WebRTC media tools, and adaptive learning systems.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onEnter}
                  className="group inline-flex items-center gap-3 px-6 py-3 rounded-md bg-[var(--accent)] text-[var(--bg)] font-mono font-semibold text-xs uppercase tracking-[0.18em] hover:brightness-110 active:scale-95 transition-all shadow-lg"
                >
                  <span>enter workspace</span>
                  <span className="text-sm group-hover:translate-x-0.5 transition-transform">↵</span>
                </button>
                <button
                  type="button"
                  onClick={onCycleTheme}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-md border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--ink)] font-mono text-xs tracking-wider hover:border-[var(--accent)] transition-colors"
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: theme.accent }}
                  />
                  <span>:theme {theme.slug}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Footer line */}
          <div className="max-w-6xl w-full mx-auto flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-[var(--dim)] border-t border-[var(--line)] pt-4">
            <span>// ai, ml, nlp, real-time systems, open source.</span>
            <span>[enter] launch · [t] cycle 8 themes · [tab] next source file</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

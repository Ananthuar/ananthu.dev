import { useCallback, useEffect, useState } from "react";
import {
  DEFAULT_THEME_SLUG,
  THEME_STORAGE_KEY,
  THEMES,
  applyThemeToDocument,
  getThemeBySlug,
} from "./constants/themes";
import { PERSONAL_DATA } from "./constants/data";
import { useGitHubPortfolio } from "./hooks/useGitHubPortfolio";

import SpatialStage3D from "./components/three/SpatialStage3D";
import OpticCursorHUD from "./components/hud/OpticCursorHUD";
import TopTelemetryNav from "./components/hud/TopTelemetryNav";
import CommandPalette from "./components/hud/CommandPalette";
import XRayTelemetryDock from "./components/hud/XRayTelemetryDock";
import BootCodeWallIntro from "./components/BootCodeWallIntro";

import Hero from "./components/Hero";
import Identity from "./components/Identity";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import About from "./components/About";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Recognition from "./components/Recognition";
import Contact from "./components/Contact";

const INTRO_SESSION_KEY = "ananthu.intro.seen.v1";

function loadInitialThemeSlug() {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) || DEFAULT_THEME_SLUG;
  } catch {
    return DEFAULT_THEME_SLUG;
  }
}

function shouldShowIntroInitially() {
  try {
    return sessionStorage.getItem(INTRO_SESSION_KEY) !== "1";
  } catch {
    return true;
  }
}

export default function App() {
  const [themeSlug, setThemeSlug] = useState(loadInitialThemeSlug);
  const [showIntro, setShowIntro] = useState(shouldShowIntroInitially);
  const [xrayMode, setXrayMode] = useState(false);
  const [activeArchetype, setActiveArchetype] = useState("neuralCore");
  const [selectedLang, setSelectedLang] = useState(null);
  const [paletteState, setPaletteState] = useState({ open: false, mode: "cmd" });
  const [telemetry, setTelemetry] = useState({
    fps: 60,
    vertices: 0,
    drawCalls: 0,
    scrollPct: 0,
    cam: { x: "0.00", y: "0.20", z: "8.80" },
  });

  const theme = getThemeBySlug(themeSlug);
  const github = useGitHubPortfolio();

  useEffect(() => {
    applyThemeToDocument(theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme.slug);
    } catch {
      // ignore storage restrictions
    }
  }, [theme]);

  const handleSelectTheme = useCallback((slug) => {
    const resolved = getThemeBySlug(slug);
    setThemeSlug(resolved.slug);
  }, []);

  const handleCycleTheme = useCallback(() => {
    setThemeSlug((current) => {
      const idx = THEMES.findIndex((t) => t.slug === current);
      return THEMES[(idx + 1) % THEMES.length].slug;
    });
  }, []);

  const handleDismissIntro = useCallback(() => {
    setShowIntro(false);
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      // ignore
    }
  }, []);

  const handleReplayIntro = useCallback(() => {
    setShowIntro(true);
  }, []);

  // Global keyboard shortcuts (Vim-friendly + zero conflict with text inputs)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (showIntro) return;
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || e.target?.isContentEditable) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === ":" || e.key === "/") {
        e.preventDefault();
        setPaletteState({ open: true, mode: "cmd" });
      } else if (!paletteState.open && e.key.toLowerCase() === "t") {
        e.preventDefault();
        handleCycleTheme();
      } else if (!paletteState.open && e.key.toLowerCase() === "x") {
        e.preventDefault();
        setXrayMode((v) => !v);
      } else if (!paletteState.open && e.key.toLowerCase() === "j") {
        window.scrollBy({ top: 320, behavior: "smooth" });
      } else if (!paletteState.open && e.key.toLowerCase() === "k") {
        window.scrollBy({ top: -320, behavior: "smooth" });
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showIntro, paletteState.open, handleCycleTheme]);

  return (
    <div className={`relative min-h-screen bg-[var(--bg)] text-[var(--ink)] ${xrayMode ? "xray-outline" : ""}`}>
      {/* Full-viewport Scroll-Reactive Three.js 3D Spatial Stage */}
      <SpatialStage3D
        theme={theme}
        xrayMode={xrayMode}
        activeArchetype={activeArchetype}
        onTelemetry={setTelemetry}
      />

      {/* Desktop CAD Optic Sensor & Sightline Cursor HUD */}
      <OpticCursorHUD theme={theme} xrayMode={xrayMode} enabled={!showIntro} />

      {/* Skippable Animated Code-Wall + 3D Boot Intro */}
      <BootCodeWallIntro
        visible={showIntro}
        onEnter={handleDismissIntro}
        theme={theme}
        onCycleTheme={handleCycleTheme}
        repoCount={github.projects.length}
      />

      {/* Floating Top Telemetry Chrome */}
      <TopTelemetryNav
        theme={theme}
        xrayMode={xrayMode}
        onToggleXray={() => setXrayMode((v) => !v)}
        onOpenCommand={() => setPaletteState({ open: true, mode: "cmd" })}
        onOpenThemes={() => setPaletteState({ open: true, mode: "theme" })}
        syncState={github.syncState}
        projectCount={github.projects.length}
        onForceSync={github.forceSync}
        scrollPct={telemetry.scrollPct}
      />

      {/* Main Fluid Editorial Content over Three.js Stage */}
      <main className="relative z-10">
        <Hero
          projectCount={github.projects.length}
          totalPublicRepos={github.totalPublicRepos}
          syncState={github.syncState}
          onOpenCommand={() => setPaletteState({ open: true, mode: "cmd" })}
          onFocusArchetype={setActiveArchetype}
        />

        <Identity onFocusArchetype={setActiveArchetype} />

        <Projects
          projects={github.projects}
          syncState={github.syncState}
          lastSyncedAt={github.lastSyncedAt}
          autoDiscoveredCount={github.autoDiscoveredCount}
          onForceSync={github.forceSync}
          onFocusArchetype={setActiveArchetype}
          languageFilter={selectedLang}
          onClearLanguageFilter={() => setSelectedLang(null)}
        />

        <Skills
          languages={github.languages}
          theme={theme}
          xrayMode={xrayMode}
          selectedLang={selectedLang}
          onSelectLang={setSelectedLang}
          onFocusArchetype={setActiveArchetype}
        />

        <About onFocusArchetype={setActiveArchetype} />
        <Experience onFocusArchetype={setActiveArchetype} />
        <Education />
        <Recognition />

        <Contact
          theme={theme}
          onSelectTheme={handleSelectTheme}
          onReplayIntro={handleReplayIntro}
          onFocusArchetype={setActiveArchetype}
        />
      </main>

      {/* Bottom X-Ray Inspector & Reactive Keycap Deck */}
      <XRayTelemetryDock
        xrayMode={xrayMode}
        telemetry={telemetry}
        activeArchetype={activeArchetype}
        theme={theme}
        onOpenCommand={() => setPaletteState({ open: true, mode: "cmd" })}
        onToggleXray={() => setXrayMode((v) => !v)}
        onCycleTheme={handleCycleTheme}
      />

      {/* Interactive Neovim-Inspired Command & Theme Palette */}
      <CommandPalette
        open={paletteState.open}
        initialMode={paletteState.mode}
        onClose={() => setPaletteState((s) => ({ ...s, open: false }))}
        theme={theme}
        onSelectTheme={handleSelectTheme}
        xrayMode={xrayMode}
        onToggleXray={() => setXrayMode((v) => !v)}
        onForceSync={github.forceSync}
        onReplayIntro={handleReplayIntro}
        resumeUrl={PERSONAL_DATA.resume}
      />
    </div>
  );
}

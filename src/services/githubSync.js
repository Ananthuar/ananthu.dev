import {
  CURATED_PROJECT_OVERRIDES,
  GITHUB_USERNAME,
  IGNORED_REPOS,
  STATIC_EXTRA_PROJECTS,
} from "../constants/data";

const CACHE_KEY = "ananthu.github.cache.v2";
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

const ARCHETYPE_BY_LANG = {
  python: "neuralCore",
  kotlin: "opticalFrustum",
  dart: "mobilePrism",
  typescript: "knowledgeLattice",
  javascript: "orbitalRibbon",
  c: "kernelRing",
  "c++": "kernelRing",
  rust: "kernelRing",
};

function formatRepoTitle(name) {
  return name
    .replace(/[-_]+/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => (word.length <= 3 ? word.toUpperCase() : word[0].toUpperCase() + word.slice(1)))
    .join(" ");
}

function inferCategory(repo) {
  const topics = (repo.topics || []).map((t) => t.toLowerCase());
  const desc = (repo.description || "").toLowerCase();
  const lang = (repo.language || "CODE").toUpperCase();

  if (topics.some((t) => ["ai", "ml", "llm", "nlp", "deep-learning"].includes(t)) || /\b(ai|llm|ml|neural|voice|assistant)\b/.test(desc)) {
    return `AI // ${lang}`;
  }
  if (topics.includes("flutter") || lang === "DART" || lang === "KOTLIN") {
    return `MOBILE // ${lang}`;
  }
  if (topics.includes("webrtc") || /\b(stream|webcam|camera|obs)\b/.test(desc)) {
    return `REAL-TIME // ${lang}`;
  }
  return `OPEN SOURCE // ${lang}`;
}

export function normalizeProjectsFromRepos(repos = []) {
  const mapped = [];

  for (const repo of repos) {
    if (!repo || !repo.name) continue;
    const key = repo.name.toLowerCase();
    const topics = Array.isArray(repo.topics) ? repo.topics : [];

    if (repo.fork || repo.archived) continue;
    if (IGNORED_REPOS.has(key)) continue;
    if (topics.map((t) => t.toLowerCase()).includes("portfolio-hide")) continue;

    const curated = CURATED_PROJECT_OVERRIDES[key];
    const repoLanguages = repo.languages ? Object.keys(repo.languages) : [];
    const fallbackStack = Array.from(
      new Set([
        ...(repo.language ? [repo.language] : []),
        ...repoLanguages.slice(0, 4),
        ...topics.slice(0, 4).map((t) => t.replace(/-/g, " ")),
      ])
    ).filter(Boolean);

    const cleanHomepage =
      typeof repo.homepage === "string" && repo.homepage.trim().startsWith("http")
        ? repo.homepage.trim()
        : null;

    if (curated) {
      mapped.push({
        id: `gh-${repo.name}`,
        repoName: repo.name,
        title: curated.title,
        category: curated.category,
        tagline: curated.tagline,
        summary: curated.summary || repo.description || curated.tagline,
        highlights: curated.highlights || [],
        techStack: curated.techStack,
        image: curated.image,
        ogFallback: `https://opengraph.githubassets.com/1/${GITHUB_USERNAME}/${repo.name}`,
        type: curated.type || "landscape",
        status: curated.status || null,
        github: repo.html_url || `https://github.com/${GITHUB_USERNAME}/${repo.name}`,
        liveUrl: curated.liveUrl || cleanHomepage,
        liveLabel: curated.liveLabel || "Live Site",
        pushedAt: repo.pushed_at || repo.updated_at || null,
        createdAt: repo.created_at || null,
        primaryLanguage: repo.language || curated.techStack[0] || "Code",
        stars: repo.stargazers_count || 0,
        forks: repo.forks_count || 0,
        topics,
        threeArchetype: curated.threeArchetype || "neuralCore",
        priority: curated.priority ?? 50,
        featured: Boolean(curated.featured),
        isAutoDiscovered: false,
      });
    } else {
      // Automatically surfaced new repository from GitHub!
      const langKey = (repo.language || "").toLowerCase();
      mapped.push({
        id: `gh-auto-${repo.name}`,
        repoName: repo.name,
        title: formatRepoTitle(repo.name),
        category: inferCategory(repo),
        tagline:
          repo.description ||
          `Public ${repo.language || "software"} repository automatically synced from github.com/${GITHUB_USERNAME}.`,
        summary:
          repo.description ||
          `Live GitHub repository published under @${GITHUB_USERNAME}, automatically indexed into the portfolio via the GitHub sync pipeline.`,
        highlights: [
          `Automatically discovered from github.com/${GITHUB_USERNAME}/${repo.name}`,
          repo.language ? `Primary engineering language: ${repo.language}` : "Active public repository",
        ],
        techStack: fallbackStack.length ? fallbackStack : ["GitHub", "Open Source"],
        image: `https://opengraph.githubassets.com/1/${GITHUB_USERNAME}/${repo.name}`,
        ogFallback: null,
        type: "landscape",
        status: "Auto-Synced",
        github: repo.html_url,
        liveUrl: cleanHomepage,
        liveLabel: "Live Site",
        pushedAt: repo.pushed_at || repo.updated_at || null,
        createdAt: repo.created_at || null,
        primaryLanguage: repo.language || "Code",
        stars: repo.stargazers_count || 0,
        forks: repo.forks_count || 0,
        topics,
        threeArchetype: ARCHETYPE_BY_LANG[langKey] || "knowledgeLattice",
        // Auto-discovered brand-new repos float near the top based on recency!
        priority: 92,
        featured: true,
        isAutoDiscovered: true,
      });
    }
  }

  const combined = [...mapped, ...STATIC_EXTRA_PROJECTS];

  return combined.sort((a, b) => {
    const aRecentAuto = a.isAutoDiscovered ? 1 : 0;
    const bRecentAuto = b.isAutoDiscovered ? 1 : 0;
    if (aRecentAuto !== bRecentAuto) {
      const aTime = a.pushedAt ? new Date(a.pushedAt).getTime() : 0;
      const bTime = b.pushedAt ? new Date(b.pushedAt).getTime() : 0;
      if (Math.abs(aTime - bTime) > 1000 * 60 * 60 * 24 * 14) {
        return bTime - aTime;
      }
    }
    if ((b.priority ?? 0) !== (a.priority ?? 0)) {
      return (b.priority ?? 0) - (a.priority ?? 0);
    }
    return new Date(b.pushedAt || 0) - new Date(a.pushedAt || 0);
  });
}

export function aggregateLanguages(snapshotLanguages = {}, repos = []) {
  const totals = { ...snapshotLanguages };
  const repoCountByLang = {};

  for (const repo of repos) {
    if (!repo || repo.fork || repo.archived) continue;
    const key = (repo.name || "").toLowerCase();
    if (IGNORED_REPOS.has(key)) continue;

    if (repo.language) {
      repoCountByLang[repo.language] = (repoCountByLang[repo.language] || 0) + 1;
      if (!totals[repo.language]) {
        // Estimate minimal weight for brand-new repos whose byte stats aren't in snapshot yet
        totals[repo.language] = 42000;
      }
    }
    if (repo.languages) {
      for (const [lang] of Object.entries(repo.languages)) {
        if (lang !== repo.language) {
          repoCountByLang[lang] = (repoCountByLang[lang] || 0) + 1;
        }
      }
    }
  }

  const grandTotal = Object.values(totals).reduce((sum, n) => sum + n, 0) || 1;
  return Object.entries(totals)
    .filter(([lang]) => !["CMake", "Objective-C"].includes(lang))
    .sort((a, b) => b[1] - a[1])
    .slice(0, 9)
    .map(([name, bytes]) => ({
      name,
      bytes,
      share: Math.max(1, Math.round((bytes / grandTotal) * 1000) / 10),
      repos: repoCountByLang[name] || 1,
    }));
}

export async function loadSnapshotFallback() {
  try {
    const res = await fetch("/github-snapshot.json", { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch {
    return null;
  }
}

export function readCachedGitHub() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.fetchedAt || Date.now() - parsed.fetchedAt > CACHE_TTL_MS) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function writeCachedGitHub(payload) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore private-mode storage quota errors
  }
}

export async function fetchLiveGitHubData(snapshotFallback = null) {
  const [profileRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
      headers: { Accept: "application/vnd.github+json" },
    }),
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed`, {
      headers: { Accept: "application/vnd.github+json" },
    }),
  ]);

  if (!reposRes.ok) {
    throw new Error(`GitHub API returned ${reposRes.status}`);
  }

  const repos = await reposRes.json();
  const profile = profileRes.ok ? await profileRes.json() : snapshotFallback?.profile || null;

  // Carry over per-repo language bytes from snapshot where known so 3D constellation stays rich
  const snapByName = new Map(
    (snapshotFallback?.repos || []).map((r) => [r.name.toLowerCase(), r])
  );
  const mergedRepos = repos.map((repo) => {
    const prev = snapByName.get(repo.name.toLowerCase());
    return {
      ...repo,
      languages: prev?.languages || (repo.language ? { [repo.language]: 45000 } : {}),
    };
  });

  const payload = {
    fetchedAt: Date.now(),
    source: "github-live",
    profile,
    repos: mergedRepos,
    snapshotLanguages: snapshotFallback?.languages || {},
  };

  writeCachedGitHub(payload);
  return payload;
}

export function formatRelativeDate(isoString) {
  if (!isoString) return "Ongoing";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "Ongoing";
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${months[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

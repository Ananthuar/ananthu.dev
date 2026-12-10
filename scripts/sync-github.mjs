#!/usr/bin/env node
/**
 * Refreshes public/github-snapshot.json from the GitHub REST API.
 * Used locally (`npm run sync:github`) and daily via GitHub Actions so the
 * portfolio always has a fresh static fallback even under API rate limits.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const USERNAME = process.env.GITHUB_USERNAME || "Ananthuar";
const TOKEN = process.env.GITHUB_TOKEN || "";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_FILE = path.resolve(__dirname, "../public/github-snapshot.json");

const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "ananthu-dev-portfolio-sync",
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
};

async function ghJson(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status} on ${url}: ${await res.text()}`);
  }
  return res.json();
}

async function main() {
  console.log(`Syncing GitHub snapshot for @${USERNAME}...`);
  const [profile, repos] = await Promise.all([
    ghJson(`https://api.github.com/users/${USERNAME}`),
    ghJson(`https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=pushed`),
  ]);

  const activeRepos = repos
    .filter((r) => !r.fork && !r.archived && r.name.toLowerCase() !== USERNAME.toLowerCase())
    .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at));

  const languageTotals = {};
  const enrichedRepos = [];

  for (const repo of activeRepos) {
    let repoLanguages = {};
    try {
      repoLanguages = await ghJson(repo.languages_url);
      for (const [lang, bytes] of Object.entries(repoLanguages)) {
        if (repo.name.toLowerCase() !== "ananthu.dev") {
          languageTotals[lang] = (languageTotals[lang] || 0) + bytes;
        }
      }
    } catch (err) {
      console.warn(`Could not fetch languages for ${repo.name}: ${err.message}`);
    }

    enrichedRepos.push({
      id: repo.id,
      name: repo.name,
      full_name: repo.full_name,
      html_url: repo.html_url,
      description: repo.description,
      fork: repo.fork,
      archived: repo.archived,
      language: repo.language,
      stargazers_count: repo.stargazers_count,
      forks_count: repo.forks_count,
      homepage: repo.homepage,
      topics: Array.isArray(repo.topics) ? repo.topics : [],
      created_at: repo.created_at,
      updated_at: repo.updated_at,
      pushed_at: repo.pushed_at,
      languages: repoLanguages,
    });
  }

  const sortedLanguages = Object.fromEntries(
    Object.entries(languageTotals).sort((a, b) => b[1] - a[1])
  );

  const snapshot = {
    generatedAt: new Date().toISOString(),
    source: "github-actions-snapshot",
    profile: {
      login: profile.login,
      name: profile.name,
      bio: profile.bio,
      location: profile.location,
      blog: profile.blog,
      avatar_url: profile.avatar_url,
      public_repos: profile.public_repos,
      followers: profile.followers,
      following: profile.following,
      html_url: profile.html_url,
    },
    languages: sortedLanguages,
    repos: enrichedRepos,
  };

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, JSON.stringify(snapshot, null, 2) + "\n", "utf8");
  console.log(`Wrote ${enrichedRepos.length} repos & ${Object.keys(sortedLanguages).length} languages to ${OUT_FILE}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

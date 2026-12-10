import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  aggregateLanguages,
  fetchLiveGitHubData,
  loadSnapshotFallback,
  normalizeProjectsFromRepos,
  readCachedGitHub,
} from "../services/githubSync";

export function useGitHubPortfolio() {
  const [rawRepos, setRawRepos] = useState([]);
  const [snapshotLanguages, setSnapshotLanguages] = useState({});
  const [profile, setProfile] = useState(null);
  const [syncState, setSyncState] = useState("booting"); // booting | snapshot | cached | live | error
  const [lastSyncedAt, setLastSyncedAt] = useState(null);
  const snapshotRef = useRef(null);

  const runSync = useCallback(async ({ force = false, isCancelled = () => false } = {}) => {
    let snapshot = snapshotRef.current;
    if (!snapshot) {
      snapshot = await loadSnapshotFallback();
      if (isCancelled()) return null;
      snapshotRef.current = snapshot;
      if (snapshot) {
        setRawRepos(snapshot.repos || []);
        setSnapshotLanguages(snapshot.languages || {});
        setProfile(snapshot.profile || null);
        setLastSyncedAt(snapshot.generatedAt ? new Date(snapshot.generatedAt).getTime() : null);
        setSyncState("snapshot");
      }
    }

    if (!force) {
      const cached = readCachedGitHub();
      if (cached?.repos?.length) {
        if (isCancelled()) return null;
        setRawRepos(cached.repos);
        setSnapshotLanguages(cached.snapshotLanguages || snapshot?.languages || {});
        setProfile(cached.profile || snapshot?.profile || null);
        setLastSyncedAt(cached.fetchedAt);
        setSyncState("cached");
        return { ok: true, source: "cached", count: cached.repos.length };
      }
    }

    if (!isCancelled()) setSyncState("syncing");
    try {
      const live = await fetchLiveGitHubData(snapshot);
      if (isCancelled()) return null;
      setRawRepos(live.repos);
      setSnapshotLanguages(live.snapshotLanguages || snapshot?.languages || {});
      setProfile(live.profile || snapshot?.profile || null);
      setLastSyncedAt(live.fetchedAt);
      setSyncState("live");
      return { ok: true, source: "live", count: live.repos.length };
    } catch (err) {
      if (!isCancelled()) {
        setSyncState(snapshot ? "snapshot" : "error");
      }
      return { ok: false, source: snapshot ? "snapshot" : "error", error: err.message };
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    const isCancelled = () => cancelled;
    Promise.resolve().then(() => {
      if (!cancelled) {
        runSync({ force: false, isCancelled });
      }
    });
    return () => {
      cancelled = true;
    };
  }, [runSync]);

  const projects = useMemo(() => normalizeProjectsFromRepos(rawRepos), [rawRepos]);

  const languages = useMemo(
    () => aggregateLanguages(snapshotLanguages, rawRepos),
    [snapshotLanguages, rawRepos]
  );

  const autoDiscoveredCount = useMemo(
    () => projects.filter((p) => p.isAutoDiscovered).length,
    [projects]
  );

  const forceSync = useCallback(() => runSync({ force: true }), [runSync]);

  return {
    projects,
    languages,
    profile,
    syncState,
    lastSyncedAt,
    autoDiscoveredCount,
    totalPublicRepos: profile?.public_repos ?? rawRepos.length,
    forceSync,
  };
}

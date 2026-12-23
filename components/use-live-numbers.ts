"use client";

import { useEffect, useState } from "react";

const GW = "https://open.xuxuclassmate.com";
// All stats (Docker + ClawHub + GitHub + page views + security) are aggregated and
// cached in Redis by the gateway; the site just pulls the latest value.

export type Stats = {
  pulls: number;
  images: number;
  apiCalls: number;
  monthDelta: number;
  clawDownloads: number;
  clawSkills: number;
  clawPlugins: number;
  ghIssues: number;
  ghPRs: number;
  pageViews: number;
  pvToday: number;
  pvLast30d: number;
  /** Views per day, oldest first, today last. */
  pvHistory: number[];
  /** Requests Cloudflare blocked or challenged in 30 days; null until measured ones arrive. */
  security: { total: number; blocked: number; challenged: number } | null;
  /** Total Docker pulls per day, oldest first. */
  history: number[];
};

// Real values read on 2026-12-22. They stand in until the live ones arrive, so the
// static HTML never shows zeros and the count-up lands without a visible jump.
const FALLBACK: Stats = {
  pulls: 94239,
  images: 15,
  apiCalls: 5678,
  monthDelta: 9599,
  clawDownloads: 12416,
  clawSkills: 11,
  clawPlugins: 1,
  ghIssues: 148,
  ghPRs: 51,
  pageViews: 681944,
  pvToday: 5,
  pvLast30d: 926,
  pvHistory: [0, 0, 0, 154, 137, 36, 40, 48, 48, 22, 17, 26, 30, 22, 27, 21, 30, 14, 37, 15, 19, 17, 25, 41, 12, 12, 14, 30, 27, 5],
  // No stand-in here: this figure is shown only when it has been measured.
  security: null,
  history: [
    84569, 84846, 85135, 85636, 86471, 86899, 87287, 87451, 88001, 88426,
    88699, 88917, 89318, 89473, 89676, 89969, 90245, 90465, 90795, 91009,
    91431, 91902, 92217, 92440, 92716, 93038, 93266, 93597, 93895, 94168,
  ],
};

const series = (v: unknown): number[] =>
  Array.isArray(v) ? v.map(Number).filter(Number.isFinite) : [];

/** The site's live figures, with the last known ones until they load. */
export function useLiveNumbers(): { data: Stats; live: boolean } {
  const [data, setData] = useState<Stats>(FALLBACK);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const ac = new AbortController();
    const sig = ac.signal;
    try {
      const cached = Number(sessionStorage.getItem("stat-page-views"));
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sessionStorage exists only after mount
      if (cached > 0) setData((d) => ({ ...d, pageViews: Math.max(cached, d.pageViews) }));
    } catch {
      /* private mode */
    }

    fetch(`${GW}/api/portfolio`, { signal: sig })
      .then((r) => r.json())
      .then((p) => {
        if (sig.aborted || !p) return;
        const healthy = Number(p.clawSkills) > 0 || Number(p.pulls) > 0;
        if (!healthy) return;
        const hist = series(p.history);
        // Cumulative counters only ever grow; a smaller value from a stale
        // cache replica must not make the published number jump backwards.
        const grow = (next: unknown, prev: number) => Math.max(prev, Number(next) || 0);
        setData((d) => ({
          ...d,
          pulls: grow(p.pulls, d.pulls),
          images: Number(p.images) || d.images,
          apiCalls: grow(p.apiCalls, d.apiCalls),
          monthDelta: Number(p.monthDelta) || d.monthDelta,
          history: hist.length > 1 ? hist : d.history,
          clawDownloads: grow(p.clawDownloads, d.clawDownloads),
          clawSkills: Number(p.clawSkills) || d.clawSkills,
          clawPlugins: Number(p.clawPlugins) || d.clawPlugins,
          ghIssues: grow(p.ghIssues, d.ghIssues),
          ghPRs: grow(p.ghPRs, d.ghPRs),
        }));
        setLive(true);
      })
      .catch(() => {});

    fetch(`${GW}/api/views`, { signal: sig })
      .then((r) => r.json())
      .then((v) => {
        if (sig.aborted || !v) return;
        const views = Number(v.total) || 0;
        const sec = Number(v.security?.total) > 0 ? v.security : null;
        const last30 = Number(v.last30d) || 0;
        const pvHist = series(v.history);
        if (views > 0) {
          try {
            sessionStorage.setItem("stat-page-views", String(views));
          } catch {
            /* ignore */
          }
        }
        setData((d) => ({
          ...d,
          pageViews: views > 0 ? Math.max(views, d.pageViews) : d.pageViews,
          pvToday: views > 0 ? Number(v.today) || 0 : d.pvToday,
          pvLast30d: last30 > 0 ? last30 : d.pvLast30d,
          pvHistory: pvHist.length > 1 ? pvHist : d.pvHistory,
          security: sec
            ? { total: Number(sec.total), blocked: Number(sec.blocked) || 0, challenged: Number(sec.challenged) || 0 }
            : d.security,
        }));
      })
      .catch(() => {});

    return () => ac.abort();
  }, []);

  return { data, live };
}

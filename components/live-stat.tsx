"use client";

import { useEffect, useState } from "react";
import { useLang, useTx, type Localized } from "@/components/i18n";
import { formatCompactCount, formatCount } from "@/lib/format-number";

const GW = "https://open.xuxuclassmate.com";
const USER = "xuxuclassmate";
const CLAW = "https://clawhub.ai/api/v1/skills/";
type Kind = "docker-pulls" | "api-calls" | "claw-total" | "claw-skill";

async function fetchValue(kind: Kind, slug: string | undefined, signal: AbortSignal) {
  const json = (u: string) => fetch(u, { signal }).then((r) => r.json());
  if (kind === "docker-pulls") {
    const s = await json(`${GW}/api/user/stats?username=${USER}`);
    return Number(s?.totalPulls) || null;
  }
  if (kind === "api-calls") {
    const g = await json(`${GW}/api/stats`);
    return Number(g?.totalCalls) || null;
  }
  if (kind === "claw-skill" && slug) {
    const d = await json(`${CLAW}${slug}?owner=${USER}`);
    return d?.owner?.handle === USER ? Number(d?.skill?.stats?.downloads) || null : null;
  }
  if (kind === "claw-total") {
    const p = await json(`${GW}/api/portfolio`);
    return Number(p?.clawDownloads) || null;
  }
  return null;
}

/**
 * A compact single live metric pill (number + label), fetched client-side with
 * a last-known fallback so it is never empty.
 */
export function LiveStat({
  kind,
  slug,
  fallback,
  label,
  className,
}: {
  kind: Kind;
  slug?: string;
  fallback: number;
  label: Localized;
  className?: string;
}) {
  const tx = useTx();
  const { lang } = useLang();
  const [value, setValue] = useState(fallback);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const ac = new AbortController();
    fetchValue(kind, slug, ac.signal)
      .then((v) => {
        if (v != null && !ac.signal.aborted) {
          setValue(v);
          setLive(true);
        }
      })
      .catch(() => {});
    return () => ac.abort();
  }, [kind, slug]);

  return (
    <span
      title={formatCount(value, lang)}
      className={`inline-flex min-w-0 max-w-full items-center gap-2 rounded-full border border-[var(--color-line)] bg-[var(--color-surface)] px-4 py-2 text-[14px] ${className ?? ""}`}
    >
      <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
        {live && (
          <span className="absolute inline-flex h-full w-full rounded-full bg-[#34c759] opacity-70 motion-safe:animate-ping" />
        )}
        <span
          className={`relative inline-flex h-1.5 w-1.5 rounded-full ${live ? "bg-[#34c759]" : "bg-muted"}`}
        />
      </span>
      <strong className="shrink-0 font-semibold tabular-nums text-ink" dir="ltr">
        {formatCompactCount(value, lang)}
      </strong>
      <span className="min-w-0 truncate text-muted">{tx(label)}</span>
    </span>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useTx, type Localized } from "@/components/i18n";
import { cn } from "@/lib/utils";

const TITLE: Localized = { en: "In this note", zh: "本文目录", ar: "في هذه الملاحظة", fr: "Dans cette note", ru: "В этой заметке", es: "En esta nota" };

type Item = { id: string; heading: Localized };

/** Section links for a note: a sticky side list on wide screens, a folded list above the text otherwise. */
export function NoteToc({ items, variant }: { items: Item[]; variant: "side" | "fold" }) {
  const tx = useTx();
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    if (variant !== "side") return;
    // The current section is the last one whose heading has passed the top quarter of the window.
    const update = () => {
      const line = window.innerHeight * 0.25;
      let current = items[0]?.id;
      for (const { id } of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [items, variant]);

  const list = (
    <ol className="space-y-1">
      {items.map((it) => {
        const on = variant === "side" && active === it.id;
        return (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              aria-current={on ? "location" : undefined}
              className={cn(
                "block border-s-2 py-1.5 ps-3 text-[14px] leading-snug transition-colors hover:text-ink",
                on ? "border-[var(--color-accent)] font-medium text-ink" : "border-[var(--color-line)] text-muted",
              )}
            >
              {tx(it.heading)}
            </a>
          </li>
        );
      })}
    </ol>
  );

  if (variant === "fold") {
    return (
      <details className="mt-10 rounded-xl border border-[var(--color-line)] px-5 lg:hidden">
        <summary className="nav-tap py-3.5 text-[15px] font-medium">{tx(TITLE)}</summary>
        <div className="pb-5">{list}</div>
      </details>
    );
  }
  return (
    <nav aria-label={tx(TITLE)} className="sticky top-[calc(var(--nav-h)+40px)]">
      <p className="mb-3 text-[13px] font-semibold text-ink">{tx(TITLE)}</p>
      {list}
    </nav>
  );
}

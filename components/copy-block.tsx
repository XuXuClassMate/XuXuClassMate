"use client";

import { useEffect, useRef, useState } from "react";
import { useTx } from "@/components/i18n";
import { cn } from "@/lib/utils";

const COPY = { en: "Copy", zh: "复制", ar: "نسخ", fr: "Copier", ru: "Копировать", es: "Copiar" };
const COPIED = { en: "Copied", zh: "已复制", ar: "تم النسخ", fr: "Copié", ru: "Скопировано", es: "Copiado" };
const FAILED = { en: "Press ⌘/Ctrl+C", zh: "请按 ⌘/Ctrl+C", ar: "اضغط ⌘/Ctrl+C", fr: "Faites ⌘/Ctrl+C", ru: "Нажмите ⌘/Ctrl+C", es: "Pulsa ⌘/Ctrl+C" };

/** A command or code sample with a copy button. */
export function CopyBlock({ code, label, lang, wrap }: { code: string; label?: string; lang?: string; wrap?: boolean }) {
  const tx = useTx();
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const pre = useRef<HTMLPreElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    let next: "copied" | "failed" = "copied";
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // No clipboard access: select the text so one keystroke copies it.
      next = "failed";
      if (pre.current) window.getSelection()?.selectAllChildren(pre.current);
    }
    setState(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2200);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)]" dir="ltr">
      <div className="flex min-h-11 items-center justify-between gap-3 border-b border-[var(--color-line)] ps-4 pe-1.5 font-mono text-[12px] text-muted">
        <span className="min-w-0 truncate">{label ?? lang ?? ""}</span>
        <button
          type="button"
          onClick={copy}
          className={cn(
            "nav-tap press min-h-9 shrink-0 rounded-lg px-3 font-sans text-[13px] font-medium transition-colors hover:bg-[color-mix(in_srgb,var(--color-ink)_8%,transparent)] hover:text-ink",
            state === "copied" && "text-[#1a7f37] dark:text-[#4fd37a]",
          )}
        >
          <span aria-live="polite">{tx(state === "copied" ? COPIED : state === "failed" ? FAILED : COPY)}</span>
        </button>
      </div>
      <pre
        ref={pre}
        tabIndex={0}
        className={cn("overflow-x-auto p-4 text-[13.5px] leading-[1.65]", wrap && "whitespace-pre-wrap [overflow-wrap:anywhere]")}
      >
        <code className="font-mono text-ink/90">{code}</code>
      </pre>
    </div>
  );
}

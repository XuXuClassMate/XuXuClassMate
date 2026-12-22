import { T, type Localized } from "@/components/i18n";

/**
 * The picture beside each feature chapter. Every chapter declares its own content
 * in lib/product-details.ts, so the picture shows what the text is about: a real
 * command, a real scoring rubric, the real ports. Drawings, not screenshots.
 */

type Text = string | Localized;

export type Visual =
  /** Lines starting with "$ " are commands, the rest is output. */
  | { kind: "terminal"; lines: string[] }
  | { kind: "rows"; rows: { tag?: string; label: Text; value?: Text }[] }
  | { kind: "score"; total: number; rows: { label: Text; value: number; max: number }[] }
  | { kind: "bars"; bars: { label: Text; value: number; text: string }[]; from?: number }
  | { kind: "chips"; chips: Text[]; note?: Text };

const HUES = ["var(--c-blue)", "var(--c-purple)", "var(--c-teal)", "var(--c-amber)"];
const ROW = "rounded-lg border border-black/5 bg-white/70 dark:border-white/10 dark:bg-white/[0.05]";
const tint = (hue: string, pct: number) => `color-mix(in srgb, ${hue} ${pct}%, transparent)`;

function Txt({ v }: { v: Text }) {
  return typeof v === "string" ? <bdi>{v}</bdi> : <T {...v} />;
}

function Body({ visual, hue }: { visual: Visual; hue: string }) {
  switch (visual.kind) {
    case "terminal":
      return (
        <div className="flex flex-1 flex-col justify-center gap-1.5 p-5 font-mono text-[12px] leading-[1.6] sm:p-6 sm:text-[13px]" dir="ltr">
          {visual.lines.map((l, i) => (
            <p key={i} className={l.startsWith("$ ") ? "text-ink [overflow-wrap:anywhere]" : "text-muted [overflow-wrap:anywhere]"}>
              {l.startsWith("$ ") ? (
                <>
                  <span style={{ color: hue }}>$</span>
                  {l.slice(1)}
                </>
              ) : (
                l
              )}
            </p>
          ))}
        </div>
      );
    case "rows":
      return (
        <div className="flex flex-1 flex-col justify-center gap-2 p-5 sm:gap-2.5 sm:p-6">
          {visual.rows.map((r, i) => (
            <div key={i} className={`flex items-center gap-3 px-3 py-2.5 ${ROW}`}>
              {r.tag && (
                <span
                  className="shrink-0 rounded-md px-2 py-1 font-mono text-[10px] font-semibold text-ink"
                  style={{ backgroundColor: tint(hue, 18) }}
                >
                  {r.tag}
                </span>
              )}
              <span className="min-w-0 flex-1 text-[13px] leading-snug text-ink sm:text-[14px]">
                <Txt v={r.label} />
              </span>
              {r.value && (
                <span className="shrink-0 font-mono text-[12px] text-muted">
                  <Txt v={r.value} />
                </span>
              )}
            </div>
          ))}
        </div>
      );
    case "score":
      return (
        <div className="flex flex-1 flex-col justify-center gap-4 p-5 sm:p-6">
          <p className="text-center" dir="ltr">
            <span className="text-[38px] font-semibold leading-none tracking-tight text-ink">{visual.total}</span>
            <span className="text-[17px] text-muted"> / 100</span>
          </p>
          <div className="space-y-2">
            {visual.rows.map((r, i) => (
              <div key={i} className="flex items-center gap-3 text-[13px]">
                <span className="w-[38%] shrink-0 leading-snug text-ink">
                  <Txt v={r.label} />
                </span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-black/10 dark:bg-white/15">
                  <span className="block h-full rounded-full" style={{ width: `${(r.value / r.max) * 100}%`, backgroundColor: hue }} />
                </span>
                <span className="w-12 shrink-0 text-end font-mono text-[12px] text-muted" dir="ltr">
                  {r.value}/{r.max}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    case "bars": {
      const from = visual.from ?? 0;
      const max = Math.max(...visual.bars.map((b) => b.value));
      return (
        <div className="flex flex-1 flex-col justify-center gap-3 p-5 sm:p-6">
          {visual.bars.map((b, i) => (
            <div key={i} className="flex items-center gap-3 text-[13px]">
              <span className="w-[34%] shrink-0 leading-snug text-ink">
                <Txt v={b.label} />
              </span>
              <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-black/10 dark:bg-white/15">
                <span
                  className="block h-full rounded-full"
                  style={{ width: `${((b.value - from) / (max - from)) * 100}%`, backgroundColor: hue }}
                />
              </span>
              <span className="w-14 shrink-0 text-end font-mono text-[12px] text-muted" dir="ltr">
                {b.text}
              </span>
            </div>
          ))}
        </div>
      );
    }
    case "chips":
      return (
        <div className="flex flex-1 flex-col justify-center gap-5 p-5 sm:p-6">
          <div className="flex flex-wrap justify-center gap-2">
            {visual.chips.map((c, i) => (
              <span
                key={i}
                className="rounded-full px-3.5 py-2 text-[13px] font-medium text-ink sm:text-[14px]"
                style={{ backgroundColor: tint(hue, 14), boxShadow: `inset 0 0 0 1px ${tint(hue, 28)}` }}
              >
                <Txt v={c} />
              </span>
            ))}
          </div>
          {visual.note && (
            <p className="text-center text-[13px] leading-snug text-muted">
              <Txt v={visual.note} />
            </p>
          )}
        </div>
      );
  }
}

export function FeatureVisual({ visual, index, label }: { visual: Visual; index: number; label: string }) {
  const hue = HUES[index % HUES.length];
  return (
    <div className="relative flex min-h-[300px] flex-col overflow-hidden rounded-[var(--radius-ap)] border border-[var(--color-line)] bg-[linear-gradient(165deg,#f6f8fc,#e7edf6)] shadow-[var(--shadow-card)] md:aspect-[4/3] dark:bg-[linear-gradient(165deg,#1a1a1d,#0b0b0c)]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: `radial-gradient(90% 70% at 82% -8%, ${tint(hue, 20)}, transparent 60%)` }}
      />
      <div className="relative flex items-center gap-1.5 border-b border-black/5 px-4 py-3 dark:border-white/10" dir="ltr">
        <span className="h-2.5 w-2.5 rounded-full bg-black/10 dark:bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-black/10 dark:bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-black/10 dark:bg-white/15" />
        <span className="ml-2 font-mono text-[11px] text-muted">{label}</span>
      </div>
      <div className="relative flex flex-1">
        <Body visual={visual} hue={hue} />
      </div>
    </div>
  );
}

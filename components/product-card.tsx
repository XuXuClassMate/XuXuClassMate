import Link from "next/link";
import { GROUP_COLOR, GROUP_LABEL, type Product } from "@/lib/products";
import { Icon, type IconName } from "@/components/icons";
import { T } from "@/components/i18n";

const ICON: Record<string, IconName> = {
  relay: "dispatch",
  "testcase-generator": "generate",
  "docker-suite": "sql",
  "docker-hub-api-gateway": "api",
  globalpulse: "pulse",
  "lyra-portal": "quality",
};

/** One product as a card: what it is, what it does, and two facts worth knowing before opening it. */
export function ProductCard({ product: p, showGroup, level = 3 }: { product: Product; showGroup?: boolean; level?: 2 | 3 }) {
  const color = GROUP_COLOR[p.group];
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <Link
      href={`/products/${p.slug}`}
      className="card-ap group flex h-full flex-col rounded-[var(--radius-ap)] border border-[var(--color-line)] bg-[var(--color-bg)] p-7 sm:p-8"
      style={{ backgroundImage: `radial-gradient(110% 80% at 100% -10%, color-mix(in srgb, ${color} 9%, transparent), transparent 55%)` }}
    >
      <div className="flex items-center gap-3">
        <span
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl"
          style={{ backgroundColor: `color-mix(in srgb, ${color} 15%, transparent)`, color }}
        >
          <Icon name={ICON[p.slug] ?? "box"} size={22} />
        </span>
        <div className="min-w-0 flex-1">
          <Heading className="text-[22px] font-semibold leading-tight tracking-tight">
            <T {...p.name} />
          </Heading>
          {showGroup && (
            <p className="mt-0.5 text-[13px] text-muted">
              <T {...GROUP_LABEL[p.group]} />
            </p>
          )}
        </div>
        <span aria-hidden="true" className="ms-auto shrink-0 text-[17px] text-[var(--color-accent)] transition-transform duration-200 group-hover:translate-x-0.5 rtl:-scale-x-100">→</span>
      </div>
      <p className="mt-5 text-[17px] font-medium leading-snug text-ink text-pretty">
        <T {...p.tagline} />
      </p>
      <p className="mt-2 text-[16px] leading-relaxed text-muted text-pretty">
        <T {...p.summary} />
      </p>
      <dl className="mt-5 space-y-1.5 text-[14px]">
        {p.specs.slice(0, 2).map((s) => (
          <div key={s.label.en} className="flex gap-3">
            <dt className="w-24 shrink-0 text-muted">
              <T {...s.label} />
            </dt>
            <dd className="min-w-0 text-ink">
              <T {...s.value} />
            </dd>
          </div>
        ))}
      </dl>
      <span className="link-ap mt-auto pt-6 !text-[16px]">
        <T en="Learn more" zh="了解更多" ar="اعرف المزيد" fr="En savoir plus" ru="Подробнее" es="Saber más" />
      </span>
    </Link>
  );
}

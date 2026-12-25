import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PRODUCTS, getProduct, GROUP_ID, GROUP_LABEL } from "@/lib/products";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getNote } from "@/lib/notes";
import { CopyBlock } from "@/components/copy-block";
import { Reveal } from "@/components/reveal";
import { Aurora } from "@/components/aurora";
import { buttonVariants } from "@/components/ui/button";
import { FeatureVisual } from "@/components/feature-visual";
import { LiveStat } from "@/components/live-stat";
import { T, type Localized } from "@/components/i18n";
import { breadcrumbLd, pageMeta, PERSON_ID, SITE_NAME, SITE_URL } from "@/lib/seo";

type StatCfg = {
  kind: "docker-pulls" | "api-calls" | "claw-skill";
  slug?: string;
  fallback: number;
  label: Localized;
};

const PRODUCT_STAT: Record<string, StatCfg> = {
  "testcase-generator": {
    kind: "claw-skill",
    slug: "ai-testcase-generator",
    fallback: 1552,
    label: { en: "ClawHub downloads", zh: "ClawHub 下载量", ar: "تنزيلات ClawHub", fr: "Téléchargements ClawHub", ru: "Загрузки ClawHub", es: "Descargas de ClawHub" },
  },
  "docker-suite": {
    kind: "docker-pulls",
    fallback: 94239,
    label: { en: "Docker pulls, all my images", zh: "次 Docker 拉取（我的全部镜像）", ar: "عمليات سحب Docker لكل صوري", fr: "pulls Docker, toutes mes images", ru: "Docker-загрузок всех моих образов", es: "pulls de Docker, todas mis imágenes" },
  },
  "docker-hub-api-gateway": {
    kind: "api-calls",
    fallback: 5678,
    label: { en: "API calls served", zh: "API 调用量", ar: "طلبات API مُخدّمة", fr: "Appels API servis", ru: "Обработано API-запросов", es: "Llamadas API servidas" },
  },
};

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return { title: "Product — XuXuClassMate" };
  return pageMeta({
    title: `${p.seo.title} — XuXuClassMate`,
    description: p.seo.description ?? p.summary.en,
    path: `/products/${p.slug}`,
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const details = PRODUCT_DETAILS[p.slug];
  const note = getNote(details.note);
  const next = PRODUCTS[(PRODUCTS.indexOf(p) + 1) % PRODUCTS.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: p.name.en,
        description: p.summary.en,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Cross-platform",
        url: `${SITE_URL}/products/${p.slug}`,
        // The same author node the layout declares, so the product is tied to one entity.
        author: { "@type": "Person", "@id": PERSON_ID, name: SITE_NAME },
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
      breadcrumbLd([
        { name: "Products", path: "/products" },
        { name: p.name.en, path: `/products/${p.slug}` },
      ]),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero */}
      <section className="relative overflow-hidden pt-[calc(var(--nav-h)+80px)]">
        <Aurora />
        <div className="container-ap pb-20 text-center">
          <Reveal>
            <p className="eyebrow">
              <Link href={`/products#${GROUP_ID[p.group]}`} className="hover:underline">
                <T {...GROUP_LABEL[p.group]} />
              </Link>
            </p>
            <h1 className="display-1 mx-auto mt-3 max-w-[16ch]">
              <T {...p.name} />
            </h1>
            <p className="lead mx-auto mt-5 max-w-[42ch]">
              <T {...p.tagline} />
            </p>
            {/* The label promises this product's own action ("Try the generator",
                "Open the live portal"), so it goes where the button at the foot of
                the page goes, not to the home page. */}
            <div className="mt-8 flex flex-col items-center justify-center gap-x-7 gap-y-4 sm:flex-row">
              <a href={p.cta.href} target="_blank" rel="noopener noreferrer" className={buttonVariants({ size: "lg" })}>
                <T {...p.cta.label} />
              </a>
              <a href="#start" className="link-ap py-2">
                <T en="Get started" zh="快速上手" ar="ابدأ الآن" fr="Démarrer" ru="Начать" es="Empezar" />
              </a>
              {p.repo && (
                <a href={p.repo} target="_blank" rel="noopener noreferrer" className="link-ap py-2">
                  <T en="Source code" zh="查看源码" ar="الشيفرة المصدرية" fr="Code source" ru="Исходный код" es="Código fuente" />
                </a>
              )}
            </div>
            {PRODUCT_STAT[p.slug] && (
              <div className="mt-8 flex justify-center">
                <LiveStat {...PRODUCT_STAT[p.slug]} />
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* Summary band */}
      <section className="bg-[var(--color-surface)]">
        <div className="container-ap py-20">
          <Reveal>
            <p className="mx-auto max-w-[34ch] text-center text-[clamp(24px,2.8vw,34px)] font-semibold leading-snug tracking-tight text-balance">
              <T {...p.summary} />
            </p>
          </Reveal>
        </div>
      </section>

      {/* Feature chapters, alternating */}
      {details.features.map((f, i) => (
        <section
          key={f.title.en}
          className={i % 2 === 1 ? "bg-[var(--color-surface)]" : "bg-[var(--color-bg)]"}
        >
          <div className="container-ap grid items-center gap-10 py-20 md:grid-cols-2 md:gap-14">
            <Reveal className={i % 2 === 1 ? "md:order-2" : ""}>
              <p className="font-mono text-[13px] text-[var(--color-accent)]">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-3 text-[clamp(28px,3.4vw,42px)] font-semibold leading-[1.12] tracking-tight text-balance">
                <T {...f.title} />
              </h2>
              <p className="mt-4 max-w-[52ch] text-[18px] leading-[1.6] text-muted text-pretty">
                <T {...f.body} />
              </p>
            </Reveal>
            <Reveal className={i % 2 === 1 ? "md:order-1" : ""}>
              <FeatureVisual visual={f.visual} index={i} label={`${p.slug === "relay" ? p.name.en : p.slug} · 0${i + 1}`} />
            </Reveal>
          </div>
        </section>
      ))}

      {/* Quick start */}
      <section id="start" className="scroll-mt-[var(--nav-h)] bg-[var(--color-bg)]">
        <div className="container-ap py-24">
          <Reveal>
            <h2 className="display-2">
              <T en="Get started" zh="快速上手" ar="ابدأ الآن" fr="Démarrer" ru="Начать" es="Empezar" />
            </h2>
            <p className="mt-4 max-w-[60ch] text-[18px] leading-[1.6] text-muted text-pretty">
              <T {...details.start.intro} />
            </p>
          </Reveal>
          <ol className="mt-10 space-y-8">
            {details.start.steps.map((s, i) => (
              <li key={s.title.en} className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-10">
                <h3 className="flex items-baseline gap-3 text-[19px] font-semibold tracking-tight md:pt-3">
                  <span className="font-mono text-[14px] text-[var(--color-accent)]">{i + 1}</span>
                  <T {...s.title} />
                </h3>
                <div className="min-w-0">
                  <CopyBlock code={s.code} label={s.label} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Specs */}
      <section className="bg-panel text-panel-ink">
        <div className="container-ap py-24">
          <Reveal>
            <h2 className="display-2 text-panel-ink">
              <T en="Specs" zh="规格" ar="المواصفات" fr="Spécifications" ru="Характеристики" es="Especificaciones" />
            </h2>
          </Reveal>
          <dl className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {p.specs.map((s) => (
              <Reveal
                key={s.label.en}
                as="div"
                className="flex justify-between gap-6 border-b border-[var(--color-panel-line)] pb-5"
              >
                <dt className="shrink-0 text-[17px] text-panel-muted">
                  <T {...s.label} />
                </dt>
                <dd className="text-end text-[17px] font-medium text-panel-ink">
                  <T {...s.value} />
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Questions */}
      <section className="bg-[var(--color-bg)]">
        <div className="container-ap grid gap-10 py-24 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <Reveal>
            <h2 className="text-[clamp(28px,3.4vw,42px)] font-semibold leading-[1.12] tracking-tight text-balance">
              <T en="Before you try it" zh="试用之前" ar="قبل أن تجرّبه" fr="Avant de l'essayer" ru="Прежде чем пробовать" es="Antes de probarlo" />
            </h2>
          </Reveal>
          <div className="border-t border-[var(--color-line)]">
            {details.faq.map((f) => (
              <details key={f.q.en} className="group border-b border-[var(--color-line)]">
                <summary className="nav-tap flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[18px] font-medium [&::-webkit-details-marker]:hidden">
                  <T {...f.q} />
                  <span aria-hidden="true" className="shrink-0 text-[24px] font-light leading-none text-muted transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="max-w-[62ch] pb-6 text-[17px] leading-[1.6] text-muted text-pretty">
                  <T {...f.a} />
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[var(--color-bg)]">
        <div className="container-ap py-28 text-center">
          <Reveal>
            <h2 className="display-2 mx-auto max-w-[18ch]">
              <T {...p.cta.label} />
            </h2>
            <p className="lead mx-auto mt-4 max-w-[40ch]">
              <T {...p.cta.note} />
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={p.cta.href}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ size: "lg" })}
              >
                <T {...p.cta.label} />
              </a>
              {p.live && p.live.href !== p.cta.href && (
                <a
                  href={p.live.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ size: "lg", variant: "secondary" })}
                >
                  <T {...p.live.label} />
                </a>
              )}
            </div>
          </Reveal>

          <div className="mt-20 grid gap-4 text-start sm:grid-cols-2">
            {note && (
              <Link href={`/notes/${note.slug}`} className="card-ap rounded-[var(--radius-ap)] border border-[var(--color-line)] p-7">
                <p className="text-[14px] text-muted">
                  <T en="Related note" zh="相关笔记" ar="ملاحظة ذات صلة" fr="Note liée" ru="Заметка по теме" es="Nota relacionada" />
                </p>
                <p className="mt-2 text-[20px] font-semibold leading-snug tracking-tight">
                  <T {...note.title} />
                </p>
              </Link>
            )}
            <Link href={`/products/${next.slug}`} className="card-ap rounded-[var(--radius-ap)] border border-[var(--color-line)] p-7">
              <p className="text-[14px] text-muted">
                <T en="Next product" zh="下一个产品" ar="المنتج التالي" fr="Produit suivant" ru="Следующий продукт" es="Siguiente producto" />
              </p>
              <p className="mt-2 text-[20px] font-semibold leading-snug tracking-tight">
                <T {...next.name} />
              </p>
              <p className="mt-1 text-[16px] text-muted">
                <T {...next.tagline} />
              </p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

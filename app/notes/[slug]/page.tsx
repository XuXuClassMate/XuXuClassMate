import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { NOTES, getNote } from "@/lib/notes";
import { Reveal } from "@/components/reveal";
import { T, LocalDate } from "@/components/i18n";
import { breadcrumbLd, pageMeta, PERSON_ID, SHARE_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";

export function generateStaticParams() {
  return NOTES.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const n = getNote(slug);
  if (!n) return { title: "Note — XuXuClassMate" };
  return pageMeta({
    title: `${n.title.en} — XuXuClassMate`,
    description: n.excerpt.en,
    path: `/notes/${n.slug}`,
    publishedTime: `${n.date}T00:00:00Z`,
    modifiedTime: `${n.updated}T00:00:00Z`,
  });
}

export default async function NotePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const n = getNote(slug);
  if (!n) notFound();

  const url = `${SITE_URL}/notes/${n.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: n.title.en,
        description: n.excerpt.en,
        datePublished: n.date,
        dateModified: n.updated,
        articleSection: n.category.en,
        inLanguage: "en",
        url,
        mainEntityOfPage: url,
        image: `${SITE_URL}${SHARE_IMAGE.url}`,
        author: { "@type": "Person", "@id": PERSON_ID, name: SITE_NAME, url: SITE_URL },
        publisher: { "@id": PERSON_ID },
      },
      breadcrumbLd([
        { name: "Engineering notes", path: "/notes" },
        { name: n.title.en, path: `/notes/${n.slug}` },
      ]),
    ],
  };

  return (
    <article className="pt-[calc(var(--nav-h)+72px)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container-ap">
        <div className="mx-auto max-w-[720px]">
          <Reveal>
            <Link href="/notes" className="text-[15px] text-muted hover:text-ink">
              <T en="← Engineering notes" zh="← 工程笔记" ar="→ الملاحظات الهندسية" fr="← Notes d'ingénierie" ru="← Инженерные заметки" es="← Notas de ingeniería" />
            </Link>
            <div className="mt-6 flex items-center gap-3 text-[13px] text-muted">
              <span><T {...n.category} /></span>
              <span aria-hidden="true">·</span>
              <span><LocalDate iso={n.date} /></span>
              <span aria-hidden="true">·</span>
              <span><T {...n.readingTime} /></span>
            </div>
            <h1 className="mt-3 text-[clamp(32px,5vw,56px)] font-semibold leading-[1.07] tracking-tight">
              <T {...n.title} />
            </h1>
            <p className="mt-5 text-[21px] leading-relaxed text-muted">
              <T {...n.excerpt} />
            </p>
          </Reveal>

          <div className="mt-14 space-y-12 pb-28">
            {n.body.map((section) => (
              <Reveal key={section.heading.en} as="section">
                <h2 className="text-[26px] font-semibold tracking-tight text-pretty">
                  <T {...section.heading} />
                </h2>
                {section.paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className="mt-4 text-[18px] leading-[1.6] text-ink/90 text-pretty"
                  >
                    <T {...p} />
                  </p>
                ))}
                {/* 步骤、预算、缺陷模板等要点用列表,方便测试同学扫读 */}
                {section.bullets && section.bullets.length > 0 ? (
                  <ul className="mt-4 list-disc space-y-2 ps-5 text-[18px] leading-[1.6] text-ink/90">
                    {section.bullets.map((item, i) => (
                      <li key={i} className="text-pretty">
                        <T {...item} />
                      </li>
                    ))}
                  </ul>
                ) : null}
                {section.code && section.code.length > 0
                  ? section.code.map((b, i) => (
                      <div
                        key={i}
                        className="mt-5 overflow-hidden rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)]"
                      >
                        {b.label || b.lang ? (
                          <div className="flex items-center justify-between border-b border-[var(--color-line)] px-4 py-2 font-mono text-[12px] text-muted">
                            <span>{b.label ?? ""}</span>
                            {b.lang ? (
                              <span className="uppercase tracking-wide">{b.lang}</span>
                            ) : null}
                          </div>
                        ) : null}
                        <pre className="overflow-x-auto p-4 text-[13.5px] leading-[1.6]">
                          <code className="font-mono text-ink/90">{b.code}</code>
                        </pre>
                      </div>
                    ))
                  : null}
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

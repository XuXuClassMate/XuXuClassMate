import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { NOTES, getNote } from "@/lib/notes";
import { Reveal } from "@/components/reveal";
import { CopyBlock } from "@/components/copy-block";
import { NoteToc } from "@/components/note-toc";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { PRODUCTS } from "@/lib/products";
import { T, RichT, LocalDate } from "@/components/i18n";
import { breadcrumbLd, pageMeta, PERSON_ID, SHARE_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";

const PREV = { en: "Previous note", zh: "上一篇", ar: "الملاحظة السابقة", fr: "Note précédente", ru: "Предыдущая заметка", es: "Nota anterior" };
const NEXT = { en: "Next note", zh: "下一篇", ar: "الملاحظة التالية", fr: "Note suivante", ru: "Следующая заметка", es: "Nota siguiente" };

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

  const toc = n.body.map((section, i) => ({ id: `s${i + 1}`, heading: section.heading }));
  const at = NOTES.indexOf(n);
  const around = [
    { note: NOTES[at - 1], label: PREV },
    { note: NOTES[at + 1], label: NEXT },
  ];
  const tools = PRODUCTS.filter((p) => PRODUCT_DETAILS[p.slug].note === n.slug);

  return (
    <article className="pt-[calc(var(--nav-h)+72px)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container-ap lg:grid lg:grid-cols-[minmax(0,720px)_220px] lg:justify-between lg:gap-10">
        <div className="mx-auto w-full max-w-[720px] lg:mx-0">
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
            <h1 className="mt-3 text-[clamp(32px,5vw,56px)] font-semibold leading-[1.07] tracking-tight text-balance">
              <T {...n.title} />
            </h1>
            <p className="mt-5 text-[21px] leading-relaxed text-muted">
              <T {...n.excerpt} />
            </p>
          </Reveal>

          <NoteToc items={toc} variant="fold" />

          <div className="mt-14 space-y-12 pb-20">
            {n.body.map((section, si) => (
              <Reveal key={section.heading.en} as="section">
                <h2 id={toc[si].id} className="scroll-mt-[calc(var(--nav-h)+24px)] text-[26px] font-semibold tracking-tight text-pretty">
                  <T {...section.heading} />
                </h2>
                {section.paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className="mt-4 text-[18px] leading-[1.6] text-ink/90 text-pretty"
                  >
                    <RichT {...p} />
                  </p>
                ))}
                {/* 步骤、预算、缺陷模板等要点用列表,方便测试同学扫读 */}
                {section.bullets && section.bullets.length > 0 ? (
                  <ul className="mt-4 list-disc space-y-2 ps-5 text-[18px] leading-[1.6] text-ink/90">
                    {section.bullets.map((item, i) => (
                      <li key={i} className="text-pretty">
                        <RichT {...item} />
                      </li>
                    ))}
                  </ul>
                ) : null}
                {section.code && section.code.length > 0
                  ? section.code.map((b, i) => (
                      <div key={i} className="mt-5">
                        <CopyBlock code={b.code} label={b.label} lang={b.lang} />
                      </div>
                    ))
                  : null}
              </Reveal>
            ))}
          </div>

          {tools.length > 0 && (
            <aside className="mb-6 rounded-[var(--radius-ap)] bg-[var(--color-surface)] p-7">
              <h2 className="text-[15px] font-semibold">
                <T en="Tools from this note" zh="文中用到的工具" ar="أدوات من هذه الملاحظة" fr="Les outils de cette note" ru="Инструменты из заметки" es="Herramientas de esta nota" />
              </h2>
              <ul className="mt-3 space-y-3">
                {tools.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/products/${p.slug}`} className="link-ap !text-[17px]">
                      <T {...p.name} />
                    </Link>
                    <p className="text-[15px] text-muted">
                      <T {...p.tagline} />
                    </p>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          <nav className="grid gap-4 pb-28 sm:grid-cols-2">
            {around.map(({ note, label }, i) =>
              note ? (
                <Link
                  key={label.en}
                  href={`/notes/${note.slug}`}
                  className={`card-ap rounded-[var(--radius-ap)] border border-[var(--color-line)] p-6 ${i === 1 ? "sm:col-start-2 sm:text-end" : ""}`}
                >
                  <p className="text-[14px] text-muted">
                    <T {...label} />
                  </p>
                  <p className="mt-1.5 text-[18px] font-semibold leading-snug tracking-tight">
                    <T {...note.title} />
                  </p>
                </Link>
              ) : null,
            )}
          </nav>
        </div>
        <div className="hidden pt-14 lg:block">
          <NoteToc items={toc} variant="side" />
        </div>
      </div>
    </article>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { Aurora } from "@/components/aurora";
import { LiveStat } from "@/components/live-stat";
import { StatBars } from "@/components/stat-bars";
import { PRODUCTS } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { T } from "@/components/i18n";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Open-source QA tools and test databases — XuXuClassMate",
  description:
    "Open-source QA and developer-infrastructure projects: test-case generation, test-database images, Docker Hub tooling, and agent skills.",
  path: "/open-source",
});

const LINKS = [
  { label: "GitHub · InnoNestX", href: "https://github.com/InnoNestX" },
  { label: "Docker Hub", href: "https://hub.docker.com/u/xuxuclassmate" },
  { label: "ClawHub skills", href: "https://clawhub.ai/xuxuclassmate" },
];

export default function OpenSourcePage() {
  return (
    <>
      <section className="relative overflow-hidden pt-[calc(var(--nav-h)+80px)]">
        <Aurora />
        <div className="container-ap pb-16 text-center">
          <Reveal>
            <p className="eyebrow">
              <T en="Open Source" zh="开源" ar="مفتوح المصدر" fr="Open Source" ru="Открытый код" es="Código abierto" />
            </p>
            <h1 className="display-1 mx-auto mt-3 max-w-[18ch]">
              <T en="Built in the open, shipped to run." zh="开放构建，交付即可运行。" ar="يُبنى علناً، ويُسلَّم ليعمل." fr="Construit au grand jour, livré pour tourner." ru="Создано открыто, поставлено для работы." es="Construido en abierto, entregado para funcionar." />
            </h1>
            <p className="lead mx-auto mt-5 max-w-[46ch]">
              <T
                en="The tools behind the work are public — install them, read the code, or open an issue."
                zh="这些工作背后的工具都是公开的——安装它们、阅读源码，或提个 issue。"
                ar="الأدوات وراء هذا العمل علنية — ثبّتها، واقرأ الكود، أو افتح issue."
                fr="Les outils derrière ce travail sont publics — installez-les, lisez le code ou ouvrez une issue."
                ru="Инструменты за этой работой открыты — установите их, читайте код или откройте issue."
                es="Las herramientas detrás del trabajo son públicas — instálalas, lee el código o abre un issue."
              />
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-x-7 gap-y-3">
              {LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-ap"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Open-source, by the numbers (live) */}
      <section className="bg-[var(--color-surface)]">
        <div className="container-ap py-20">
          <Reveal>
            <h2 className="display-2 max-w-[20ch]">
              <T en="Open source, by the numbers." zh="开源，用数据说话。" ar="المصدر المفتوح، بالأرقام." fr="L'open source, en chiffres." ru="Открытый код в цифрах." es="Open source, en números." />
            </h2>
          </Reveal>
          <Reveal>
            <div className="mt-8 flex flex-wrap gap-3">
              <LiveStat kind="docker-pulls" fallback={94239} label={{ en: "Docker pulls", zh: "Docker 拉取次数", ar: "عمليات سحب Docker", fr: "Pulls Docker", ru: "Docker-загрузок", es: "Pulls de Docker" }} />
              <LiveStat kind="claw-total" fallback={12416} label={{ en: "ClawHub downloads", zh: "ClawHub 下载量", ar: "تنزيلات ClawHub", fr: "Téléchargements ClawHub", ru: "Загрузки ClawHub", es: "Descargas de ClawHub" }} />
              <LiveStat kind="api-calls" fallback={5678} label={{ en: "API calls served", zh: "API 调用量", ar: "طلبات API مُخدّمة", fr: "Appels API servis", ru: "Обработано API-запросов", es: "Llamadas API servidas" }} />
            </div>
          </Reveal>
          <Reveal>
            <div className="mt-12 rounded-[var(--radius-ap)] border border-[var(--color-line)] bg-[var(--color-bg)] p-8">
              <p className="eyebrow mb-6">
                <T en="Top images by Docker pulls" zh="镜像拉取排行" ar="أعلى الصور حسب عمليات سحب Docker" fr="Top images par pulls Docker" ru="Топ образов по загрузкам Docker" es="Top imágenes por pulls de Docker" />
              </p>
              <StatBars limit={6} />
              <Link href="/stats" className="link-ap mt-8">
                <T en="All images, skills and endpoints" zh="查看全部镜像、技能与接口的明细" ar="كل الصور والمهارات ونقاط الوصول" fr="Toutes les images, skills et points d'accès" ru="Все образы, навыки и эндпоинты" es="Todas las imágenes, skills y endpoints" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-ap py-16">
        <div className="grid gap-6 sm:grid-cols-2">
          {PRODUCTS.map((p) => (
            <Reveal key={p.slug} className="h-full">
              <ProductCard product={p} level={2} showGroup />
            </Reveal>
          ))}
        </div>
      </section>

      <div className="h-24" />
    </>
  );
}

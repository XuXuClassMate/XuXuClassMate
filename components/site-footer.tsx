import Link from "next/link";
import { T, type Localized } from "@/components/i18n";

const COLS: {
  title: Localized;
  links: { label: Localized; href: string }[];
}[] = [
  {
    title: { en: "Products", zh: "产品", ar: "المنتجات", fr: "Produits", ru: "Продукты", es: "Productos" },
    links: [
      {
        label: { en: "AI Test Case Generator", zh: "AI 测试用例生成器", ar: "مولّد حالات الاختبار بالذكاء الاصطناعي", fr: "Générateur de cas de test IA", ru: "ИИ-генератор тест-кейсов", es: "Generador de casos de prueba con IA" },
        href: "/products/testcase-generator",
      },
      {
        label: { en: "Lyra Quality Portal", zh: "Lyra 质量门户", ar: "بوابة الجودة Lyra", fr: "Portail qualité Lyra", ru: "Портал качества Lyra", es: "Portal de calidad Lyra" },
        href: "/products/lyra-portal",
      },
      {
        label: { en: "Test DB Docker Suite", zh: "测试数据库 Docker 套件", ar: "حزمة Docker لقواعد بيانات الاختبار", fr: "Suite Docker de bases de test", ru: "Docker-набор тестовых БД", es: "Suite Docker de bases de prueba" },
        href: "/products/docker-suite",
      },
      {
        label: { en: "Relay", zh: "Relay", ar: "Relay", fr: "Relay", ru: "Relay", es: "Relay" },
        href: "/products/relay",
      },
      {
        label: { en: "Open Stats Gateway", zh: "Open Stats Gateway", ar: "Open Stats Gateway", fr: "Open Stats Gateway", ru: "Open Stats Gateway", es: "Open Stats Gateway" },
        href: "/products/docker-hub-api-gateway",
      },
      {
        label: { en: "GlobalPulse", zh: "GlobalPulse", ar: "GlobalPulse", fr: "GlobalPulse", ru: "GlobalPulse", es: "GlobalPulse" },
        href: "/products/globalpulse",
      },
      {
        label: { en: "All products", zh: "全部产品", ar: "كل المنتجات", fr: "Tous les produits", ru: "Все продукты", es: "Todos los productos" },
        href: "/products",
      },
    ],
  },
  {
    title: { en: "Engineering", zh: "工程", ar: "الهندسة", fr: "Ingénierie", ru: "Инженерия", es: "Ingeniería" },
    links: [
      {
        label: { en: "AI workflow", zh: "AI 协作流程", ar: "سير عمل الذكاء الاصطناعي", fr: "Workflow IA", ru: "AI-процесс", es: "Flujo con IA" },
        href: "/ai-workflow",
      },
      {
        label: { en: "Notes", zh: "笔记", ar: "ملاحظات", fr: "Notes", ru: "Заметки", es: "Notas" },
        href: "/notes",
      },
      {
        label: { en: "Live stats", zh: "实时统计", ar: "إحصاءات مباشرة", fr: "Stats en direct", ru: "Живая статистика", es: "Estadísticas en vivo" },
        href: "/stats",
      },
      {
        label: { en: "Live demo", zh: "在线 Demo", ar: "عرض مباشر", fr: "Démo en direct", ru: "Живое демо", es: "Demo en vivo" },
        href: "https://demo.xuxuclassmate.com",
      },
      {
        label: { en: "Open source", zh: "开源", ar: "مفتوح المصدر", fr: "Open source", ru: "Открытый код", es: "Código abierto" },
        href: "/open-source",
      },
    ],
  },
  {
    title: { en: "About", zh: "关于", ar: "نبذة", fr: "À propos", ru: "О нас", es: "Acerca de" },
    links: [
      {
        label: { en: "About", zh: "关于", ar: "نبذة", fr: "À propos", ru: "О нас", es: "Acerca de" },
        href: "/about",
      },
      {
        label: { en: "Contact", zh: "联系", ar: "تواصل", fr: "Contact", ru: "Контакты", es: "Contacto" },
        href: "/about#contact",
      },
      {
        label: { en: "GitHub", zh: "GitHub", ar: "GitHub", fr: "GitHub", ru: "GitHub", es: "GitHub" },
        href: "https://github.com/InnoNestX",
      },
      {
        label: { en: "Docker Hub", zh: "Docker Hub", ar: "Docker Hub", fr: "Docker Hub", ru: "Docker Hub", es: "Docker Hub" },
        href: "https://hub.docker.com/u/xuxuclassmate",
      },
      {
        label: { en: "ClawHub", zh: "ClawHub", ar: "ClawHub", fr: "ClawHub", ru: "ClawHub", es: "ClawHub" },
        href: "https://clawhub.ai/xuxuclassmate",
      },
    ],
  },
];

const TAGLINE: Localized = {
  en: "Test Development Engineer · AI Testing.",
  zh: "测试开发工程师 · AI 测试",
  ar: "مهندس تطوير اختبارات · اختبار بالذكاء الاصطناعي",
  fr: "Ingénieur en développement de tests · Tests IA",
  ru: "Инженер по разработке тестов · AI-тестирование",
  es: "Ingeniero de desarrollo de pruebas · Pruebas con IA",
};

/** 版权行右侧短句，与 Data / Demo / Watch 页脚一致 */
const PROTECT: Localized = {
  en: "Protected by Cloudflare",
  zh: "由 Cloudflare 提供保护",
  ar: "محمي بواسطة Cloudflare",
  fr: "Protégé par Cloudflare",
  ru: "Защищено Cloudflare",
  es: "Protegido por Cloudflare",
};

export function SiteFooter() {
  return (
    <footer className="bg-[var(--color-surface)] text-[13px] text-muted">
      <div className="container-ap py-12">
        <div className="grid grid-cols-2 gap-8 border-b border-[var(--color-line)] pb-10 sm:grid-cols-3">
          {COLS.map((col, ci) => (
            <div key={ci}>
              <h3 className="mb-3 text-[13px] font-semibold text-ink">
                <T {...col.title} />
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href + l.label.en}>
                    {l.href.startsWith("http") ? (
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[32px] items-center transition-colors hover:text-ink">
                        <T {...l.label} />
                      </a>
                    ) : (
                      <Link href={l.href} className="inline-flex min-h-[32px] items-center transition-colors hover:text-ink">
                        <T {...l.label} />
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-2 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="" width={18} height={18} className="block opacity-80" />
            <span>
              © 2026 XuXuClassMate.{" "}<T {...TAGLINE} />
            </span>
          </p>
          <p className="text-[12px]">
            <a
              href="https://www.cloudflare.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[32px] items-center transition-colors hover:text-ink"
            >
              <T {...PROTECT} />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

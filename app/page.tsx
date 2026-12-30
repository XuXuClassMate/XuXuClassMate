import Link from "next/link";
import type { Metadata } from "next";
import { Hero } from "@/components/hero";
import { ProductPin } from "@/components/product-pin";
import { LiveStats } from "@/components/live-stats";
import { Services } from "@/components/services";
import { Reveal } from "@/components/reveal";
import { buttonVariants } from "@/components/ui/button";
import { T, LocalDate, type Localized } from "@/components/i18n";
import { Icon, type IconName } from "@/components/icons";
import { HUES } from "@/lib/hues";
import { NOTES } from "@/lib/notes";
import { Aurora } from "@/components/aurora";
import { AI_ROLES, AI_HUMAN_NOTE } from "@/lib/about-content";
import { pageMeta, SITE_DESCRIPTION, SITE_TITLE } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: SITE_TITLE, description: SITE_DESCRIPTION, path: "/" });

const FAMILIES: {
  icon: IconName;
  color: string;
  href: string;
  title: Localized;
  desc: Localized;
}[] = [
  {
    icon: "quality",
    color: "var(--c-blue)",
    href: "/products#quality",
    title: { en: "Quality Engineering", zh: "质量工程", ar: "هندسة الجودة", fr: "Ingénierie qualité", ru: "Инженерия качества", es: "Ingeniería de calidad" },
    desc: { en: "A test-case generator that drafts from your requirement and reviews its own work as three roles, and a demo QA portal with real Playwright and JMeter reports to open.", zh: "能读懂需求、起草用例，并以三种角色自我评审的用例生成器；还有一个可以直接打开的 QA 报告门户演示，里面是真实的 Playwright 与 JMeter 报告。", ar: "مولّد حالات اختبار يصوغ من متطلباتك ويراجع عمله بثلاثة أدوار، وبوابة جودة تجريبية بتقارير Playwright وJMeter حقيقية يمكنك فتحها.", fr: "Un générateur de cas de test qui part de votre exigence et relit son travail sous trois rôles, et un portail QA de démo avec de vrais rapports Playwright et JMeter à ouvrir.", ru: "Генератор тест-кейсов, который пишет по вашему требованию и проверяет себя в трёх ролях, и демо-портал QA с настоящими отчётами Playwright и JMeter.", es: "Un generador de casos de prueba que parte de tu requisito y revisa su trabajo con tres roles, y un portal QA de demostración con informes reales de Playwright y JMeter." },
  },
  {
    icon: "infra",
    color: "var(--c-teal)",
    href: "/products#infrastructure",
    title: { en: "Developer Infrastructure", zh: "开发者基础设施", ar: "البنية التحتية للمطوّرين", fr: "Infrastructure développeur", ru: "Инфраструктура разработки", es: "Infraestructura para desarrolladores" },
    desc: { en: "Dameng, Highgo, Kingbase, and TiDB as images you can pull and start with one command, and an open API for Docker Hub pull counts, history, and badges.", zh: "达梦、瀚高、人大金仓、TiDB 打成镜像，一条命令就能拉取启动；还有一个开放 API，可以查 Docker Hub 的拉取量、历史走势，并生成徽章。", ar: "قواعد Dameng وHighgo وKingbase وTiDB كصور تسحبها وتشغّلها بأمر واحد، وواجهة API مفتوحة لأعداد السحب من Docker Hub وسجلّها وشاراتها.", fr: "Dameng, Highgo, Kingbase et TiDB en images à récupérer et lancer d'une commande, et une API ouverte pour les pulls Docker Hub, leur historique et des badges.", ru: "Dameng, Highgo, Kingbase и TiDB в виде образов, которые запускаются одной командой, и открытый API для загрузок Docker Hub, их истории и бейджей.", es: "Dameng, Highgo, Kingbase y TiDB como imágenes que se descargan y arrancan con un comando, y una API abierta con los pulls de Docker Hub, su historial e insignias." },
  },
  {
    icon: "ai",
    color: "var(--c-purple)",
    href: "/products#agents",
    title: { en: "AI / Agent", zh: "AI / 智能体", ar: "ذكاء اصطناعي / وكيل", fr: "IA / agent", ru: "ИИ / агент", es: "IA / agente" },
    desc: { en: "Relay, a pack of 25 skills that lets one person run a team of assistants, and GlobalPulse, which sends market briefings on a schedule.", zh: "Relay 是一套 25 个技能的工作流，让一个人也能带一队 AI 助手；GlobalPulse 则按计划定时推送市场简报。", ar: "Relay حزمة من 25 مهارة تتيح لشخص واحد إدارة فريق من المساعدين، وGlobalPulse يرسل إحاطات السوق وفق جدول.", fr: "Relay, un pack de 25 skills qui permet à une personne de mener une équipe d'assistants, et GlobalPulse, qui envoie des briefings de marché planifiés.", ru: "Relay — набор из 25 навыков, с которым один человек ведёт команду ассистентов, и GlobalPulse, который присылает рыночные сводки по расписанию.", es: "Relay, un paquete de 25 skills con el que una persona dirige un equipo de asistentes, y GlobalPulse, que envía resúmenes de mercado programados." },
  },
  {
    icon: "generate",
    color: "var(--c-amber)",
    href: "/ai-workflow",
    title: { en: "Agent skills", zh: "智能体技能", ar: "مهارات الوكلاء", fr: "Compétences d'agent", ru: "Навыки агентов", es: "Habilidades de agente" },
    desc: {
      en: "Agent skills & plugins shipped on ClawHub — testing, stock, transcription, multi-agent workflow, and more.",
      zh: "在 ClawHub 发布的智能体技能与插件——测试、股票、语音转写、多智能体工作流等。",
      ar: "مهارات وملحقات وكلاء منشورة على ClawHub — اختبار، أسهم، تفريغ صوتي، سير عمل متعدد الوكلاء، والمزيد.",
      fr: "Compétences et plugins d'agent publiés sur ClawHub — tests, bourse, transcription, workflow multi-agents, et plus.",
      ru: "Навыки и плагины агентов на ClawHub — тестирование, биржа, транскрипция, мультиагентный процесс и другое.",
      es: "Habilidades y plugins de agente en ClawHub — pruebas, bolsa, transcripción, flujo multiagente y más.",
    },
  },
  {
    icon: "nas",
    color: "var(--c-pink)",
    href: "/#services",
    title: { en: "Self-hosted services", zh: "自托管服务", ar: "خدمات ذاتية الاستضافة", fr: "Services auto-hébergés", ru: "Собственные сервисы", es: "Servicios autoalojados" },
    desc: {
      en: "NAS, Mail, SSH, Watch, Data, and Pulse — all under one name.",
      zh: "NAS、Mail、SSH、Watch、Data、Pulse——都在同一个名字下。",
      ar: "NAS وMail وSSH وWatch وData وPulse — كلها تحت اسم واحد.",
      fr: "NAS, Mail, SSH, Watch, Data et Pulse — tous sous un même nom.",
      ru: "NAS, Mail, SSH, Watch, Data и Pulse — всё под одним именем.",
      es: "NAS, Mail, SSH, Watch, Data y Pulse — todo bajo un mismo nombre.",
    },
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* Data overview — live numbers */}
      <LiveStats />

      {/* Overview: everything, grouped */}
      <section id="overview" className="ambient overflow-hidden bg-[var(--color-bg)]">
        <div className="container-ap relative z-10 py-20 sm:py-24">
          <Reveal>
            <p className="eyebrow">
              <T en="Overview" zh="总览" ar="نظرة عامة" fr="Aperçu" ru="Обзор" es="Resumen" />
            </p>
            <h2 className="display-2 mt-3 max-w-[20ch]">
              <T en="Everything I build, in one place." zh="我做的一切，汇于一处。" ar="كل ما أبنيه، في مكان واحد." fr="Tout ce que je construis, au même endroit." ru="Всё, что я создаю — в одном месте." es="Todo lo que construyo, en un solo lugar." />
            </h2>
            <p className="lead mt-5 max-w-[60ch]">
              <T
                en="A Test development engineer's toolbox — AI testing tools, developer infrastructure, agent skills, and the services that run them. Built in the open, measured live."
                zh="一位 测试开发工程师 的工具箱——AI 测试工具、开发者基础设施、智能体技能，以及支撑它们运行的服务。开放构建，实时度量。"
                ar="صندوق أدوات مهندس تطوير اختبارات — أدوات اختبار بالذكاء الاصطناعي، وبنية تحتية للمطوّرين، ومهارات وكلاء، والخدمات التي تشغّلها. بُني علناً، ويُقاس مباشرةً."
                fr="La boîte à outils d'un ingénieur en développement de tests — outils de test IA, infrastructure développeur, compétences d'agent, et les services qui les font tourner. Construit au grand jour, mesuré en direct."
                ru="Набор инструментов инженера по разработке тестов — ИИ-инструменты тестирования, инфраструктура разработки, навыки агентов и сервисы, которые их запускают. Создано открыто, измеряется вживую."
                es="La caja de herramientas de un ingeniero de desarrollo de pruebas — herramientas de prueba con IA, infraestructura para desarrolladores, habilidades de agente y los servicios que las ejecutan. Construido en abierto, medido en vivo."
              />
            </p>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {FAMILIES.map((f) => (
              <Reveal key={f.title.en}>
                <Link
                  href={f.href}
                  className="card-ap group flex h-full flex-col rounded-[var(--radius-ap)] border border-[var(--color-line)] bg-[var(--color-surface)] p-8"
                  style={{
                    backgroundImage: `radial-gradient(120% 90% at 100% -10%, color-mix(in srgb, ${f.color} 9%, transparent), transparent 55%)`,
                  }}
                >
                  <span
                    className="grid h-11 w-11 place-items-center rounded-xl"
                    style={{ backgroundColor: `color-mix(in srgb, ${f.color} 15%, transparent)`, color: f.color }}
                  >
                    <Icon name={f.icon} size={22} />
                  </span>
                  <h3 className="mt-4 text-[22px] font-semibold tracking-tight">
                    <T {...f.title} />
                  </h3>
                  <p className="mt-2 text-[16px] leading-relaxed text-muted">
                    <T {...f.desc} />
                  </p>
                  <span className="link-ap mt-6" style={{ color: f.color }}>
                    <T en="Explore" zh="查看" ar="استكشف" fr="Explorer" ru="Открыть" es="Explorar" />
                  </span>
                </Link>
              </Reveal>
            ))}
            <Reveal>
              <Link
                href="/products"
                className="card-ap group flex h-full flex-col justify-center rounded-[var(--radius-ap)] border border-dashed border-[var(--color-line)] bg-transparent p-8 text-center"
              >
                <span className="text-[22px] font-semibold tracking-tight text-[var(--color-accent)]">
                  <T en="All products →" zh="全部产品 →" ar="كل المنتجات →" fr="Tous les produits →" ru="Все продукты →" es="Todos los productos →" />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Flagship deep-dive: the AI test-case generator (GSAP pinned narrative) */}
      <ProductPin />

      {/* AI collaboration workflow highlight (dark band) */}
      <section id="ai-workflow" className="bg-panel text-panel-ink">
        <div className="container-ap py-20 sm:py-24">
          <Reveal>
            <p className="eyebrow">
              <T en="AI collaboration" zh="AI 协作" ar="التعاون مع الذكاء الاصطناعي" fr="Collaboration IA" ru="Работа с ИИ" es="Colaboración con IA" />
            </p>
            <h2 className="display-2 mt-3 max-w-[20ch] text-panel-ink">
              <T en="A one-person test team, run with AI." zh={"用\u00a0AI\u00a0带起来的\u200b一人测试团队。"} ar="فريق اختبار من شخص واحد، يُدار بالذكاء الاصطناعي." fr="Une équipe de test d'une personne, menée avec l'IA." ru="Команда тестирования из одного человека — на базе ИИ." es="Un equipo de pruebas de una persona, gestionado con IA." />
            </h2>
            <p className="mt-5 max-w-[52ch] text-[17px] leading-relaxed text-panel-muted">
              <T {...AI_HUMAN_NOTE} />
            </p>
          </Reveal>
          <ul className="mt-10 grid gap-x-10 gap-y-7 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
            {AI_ROLES.map((r, i) => (
              <Reveal as="li" key={r.title.en} delay={(i % 3) * 0.05} className="border-t border-[var(--color-panel-line)] pt-5">
                <h3 className="flex items-center gap-2.5 text-[18px] font-semibold tracking-tight text-panel-ink">
                  <span style={{ color: HUES[i % HUES.length] }}>
                    <Icon name={r.icon} size={20} />
                  </span>
                  <T {...r.title} />
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-panel-muted text-pretty">
                  <T {...r.body} />
                </p>
              </Reveal>
            ))}
          </ul>
          <div className="mt-9">
            <Link href="/ai-workflow" className="link-ap">
              <T en="See how it works" zh="了解工作方式" ar="شاهد كيف يعمل" fr="Voir comment ça marche" ru="Как это работает" es="Ver cómo funciona" />
            </Link>
          </div>
        </div>
      </section>

      {/* Self-hosted services quick access */}
      <Services />

      {/* Engineering notes teaser */}
      <section id="engineering" className="ambient bg-[var(--color-bg)]">
        <div className="container-ap py-20 text-center sm:py-24">
          <Reveal>
            <p className="eyebrow">
              <T en="Engineering" zh="工程" ar="الهندسة" fr="Ingénierie" ru="Инженерия" es="Ingeniería" />
            </p>
            <h2 className="display-2 mx-auto mt-3 max-w-[20ch]">
              <T en="Field notes from shipping quality." zh="来自交付质量一线的笔记。" ar="ملاحظات ميدانية من تسليم الجودة." fr="Notes de terrain sur la livraison de la qualité." ru="Полевые заметки о поставке качества." es="Notas de campo sobre entregar calidad." />
            </h2>
            <p className="lead mx-auto mt-5 max-w-[46ch]">
              <T
                en="Playwright at scale, Docker test infrastructure, and AI agents in QA — written from real work, not theory."
                zh="大规模 Playwright、Docker 测试基础设施，以及 QA 中的 AI 智能体——写自真实工作，而非空谈。"
                ar="Playwright على نطاق واسع، وبنية اختبار Docker، ووكلاء الذكاء الاصطناعي في ضمان الجودة — مكتوبة من عمل حقيقي لا من نظريات."
                fr="Playwright à grande échelle, l'infrastructure de test Docker et les agents IA en QA — écrit à partir de travail réel, pas de théorie."
                ru="Playwright в масштабе, тестовая инфраструктура на Docker и ИИ-агенты в QA — из реальной работы, а не теории."
                es="Playwright a escala, infraestructura de pruebas con Docker y agentes de IA en QA — escrito desde el trabajo real, no la teoría."
              />
            </p>
          </Reveal>
          <ul className="mt-12 grid gap-6 text-start md:grid-cols-3">
            {NOTES.slice(0, 3).map((n, i) => (
              <Reveal as="li" key={n.slug} delay={i * 0.06}>
                <Link href={`/notes/${n.slug}`} className="card-ap flex h-full flex-col rounded-[var(--radius-ap)] border border-[var(--color-line)] bg-[var(--color-surface)] p-7">
                  <p className="text-[13px] text-muted">
                    <T {...n.category} /> · <T {...n.readingTime} />
                  </p>
                  <h3 className="mt-3 text-[20px] font-semibold leading-snug tracking-tight text-pretty">
                    <T {...n.title} />
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted text-pretty">
                    <T {...n.excerpt} />
                  </p>
                  <p className="mt-auto pt-5 text-[13px] text-muted">
                    <LocalDate iso={n.date} />
                  </p>
                </Link>
              </Reveal>
            ))}
          </ul>
          <div className="mt-10 flex justify-center">
            <Link href="/notes" className="link-ap py-2">
              <T en="All notes" zh="全部笔记" ar="كل الملاحظات" fr="Toutes les notes" ru="Все заметки" es="Todas las notas" />
            </Link>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section id="try" className="relative overflow-hidden bg-[var(--color-bg)]">
        <Aurora />
        <div className="container-ap py-20 text-center sm:py-24">
          <Reveal>
            <h2 className="display-1 mx-auto max-w-[18ch]">
              <T en="Explore the toolbox." zh="逛逛这个工具箱。" ar="استكشف صندوق الأدوات." fr="Explorez la boîte à outils." ru="Загляните в набор инструментов." es="Explora la caja de herramientas." />
            </h2>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/products" className={buttonVariants({ size: "lg" })}>
                <T en="See the products" zh="查看产品" ar="شاهد المنتجات" fr="Voir les produits" ru="Смотреть продукты" es="Ver los productos" />
              </Link>
              <a href="https://demo.xuxuclassmate.com" target="_blank" rel="noreferrer" className={buttonVariants({ size: "lg", variant: "secondary" })}>
                <T en="Open the live demo" zh="打开在线 Demo" ar="افتح العرض المباشر" fr="Ouvrir la démo en direct" ru="Открыть живое демо" es="Abrir la demo en vivo" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

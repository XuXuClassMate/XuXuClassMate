"use client";

import { useEffect, useState, type ReactNode } from "react";
import { HTML_LANG, useLang, useTx, type Localized } from "@/components/i18n";
import { Icon, type IconName } from "@/components/icons";
import { SCAN_SNAPSHOT, useLiveNumbers } from "@/components/use-live-numbers";
import { formatCount } from "@/lib/format-number";
import { cn } from "@/lib/utils";
import { loc } from "@/lib/notes/shared";

const API = "https://docker-hub-pull-counter.vercel.app";
const CLAW = "https://clawhub.ai/api/v1/skills/";
const USER = "xuxuclassmate";

type Row = { name: string; count: number };

// Real values read on 2026-12-22, shown until the live ones arrive.
const IMAGES: Row[] = Object.entries({
  dameng: 45759, highgo: 29112, kingbase: 2798, "trading-assistant": 2610, "testcase-generator": 2033,
  "custom-mail": 1900, tidb: 1617, zookeeper: 1530, mysql: 1335, oracle: 1161, sqlserver: 1151,
  postgres: 1112, mongo: 1076, relay: 877, boostplugins: 171,
}).map(([name, count]) => ({ name, count }));
const SKILLS: (Row & { slug: string })[] = [
  { slug: "ai-testcase-generator", name: "AI Test Case Generator", count: 1552 },
  { slug: "trading-assistant-core", name: "Trading Assistant Core", count: 1502 },
  { slug: "stock-analysis-fixed", name: "Stock Analysis", count: 1343 },
  { slug: "whisper-voice-transcription", name: "Whisper Voice Transcription", count: 1314 },
  { slug: "test-master-fixed", name: "Test Master", count: 1299 },
  { slug: "free-api-discovery", name: "Free AI API Discovery", count: 1276 },
  { slug: "feishu-setup-troubleshooting", name: "Feishu/Lark Setup", count: 1170 },
  { slug: "stock-monitor-fixed", name: "Stock Monitor", count: 1127 },
  { slug: "skill-publishing", name: "Skill Publishing Guide", count: 1086 },
  { slug: "custom-mail-skill", name: "Custom Mail", count: 457 },
];
const ENDPOINTS: Row[] = Object.entries({
  "user/stats": 2217, "user/top-repos": 1549, "docker-stats": 859, "repo/details": 328, "user/history": 301,
  openapi: 47, search: 40, badge: 21,
}).map(([name, count]) => ({ name, count }));

const byCount = (a: Row, b: Row) => b.count - a.count;

/** Per-image, per-skill and per-endpoint figures, each replaced only when its own source answers. */
function useBreakdowns() {
  const [images, setImages] = useState(IMAGES);
  const [skills, setSkills] = useState(SKILLS);
  const [endpoints, setEndpoints] = useState(ENDPOINTS);

  useEffect(() => {
    const ac = new AbortController();
    const get = (u: string) =>
      fetch(u, { signal: ac.signal }).then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))));

    get(`${API}/api/user/top-repos?username=${USER}&limit=20`)
      .then((d) => {
        const rows: Row[] = (d?.repositories ?? [])
          .map((r: { name: string; pullCount: number }) => ({ name: r.name, count: Number(r.pullCount) || 0 }))
          .filter((r: Row) => r.count > 0);
        if (rows.length) setImages(rows.sort(byCount));
      })
      .catch(() => {});

    get(`${API}/api/stats`)
      .then((d) => {
        // internal/* is the gateway's own housekeeping, not a visitor's request.
        const rows: Row[] = Object.entries(d?.byEndpoint ?? {})
          .filter(([name]) => !name.startsWith("internal/"))
          .map(([name, n]) => ({ name, count: Number(n) || 0 }));
        if (rows.length) setEndpoints(rows.sort(byCount).slice(0, 8));
      })
      .catch(() => {});

    Promise.allSettled(SKILLS.map((s) => get(CLAW + s.slug))).then((all) => {
      if (ac.signal.aborted) return;
      const rows = SKILLS.map((s, i) => {
        const r = all[i];
        const n = r.status === "fulfilled" && r.value?.owner?.handle === USER ? Number(r.value.skill?.stats?.downloads) : 0;
        return n > 0 ? { ...s, count: n } : s;
      });
      setSkills(rows.sort(byCount));
    });

    return () => ac.abort();
  }, []);

  return { images, skills, endpoints };
}

/** Bars with their names and values written out, so no hover is needed to read them. */
function RankBars({ rows, color, hrefOf, narrow }: { rows: Row[]; color: string; narrow?: boolean; hrefOf?: (r: Row) => string }) {
  const { lang } = useLang();
  const max = Math.max(...rows.map((r) => r.count), 1);
  return (
    <ol className="space-y-1">
      {rows.map((r) => {
        const body = (
          <>
            <span className={cn("min-w-0 flex-1 text-[14px] text-ink sm:flex-none", narrow ? "sm:w-36" : "sm:w-60")} dir="auto">
              {r.name}
            </span>
            <span className="order-last h-2.5 min-w-0 basis-full overflow-hidden sm:order-none sm:flex-1 rounded-full bg-[color-mix(in_srgb,var(--color-ink)_8%,transparent)]" aria-hidden="true">
              <span
                className="block h-full rounded-full transition-[width] duration-700 ease-out"
                style={{ width: `${Math.max(1, (r.count / max) * 100)}%`, backgroundColor: color }}
              />
            </span>
            <span className="w-16 shrink-0 text-end font-mono text-[13px] text-ink tabular-nums" dir="ltr">
              {formatCount(r.count, lang)}
            </span>
          </>
        );
        const row = "flex min-h-9 flex-wrap items-center gap-x-4 gap-y-1.5 rounded-lg py-1.5 sm:flex-nowrap sm:py-0";
        return (
          <li key={r.name}>
            {hrefOf ? (
              <a href={hrefOf(r)} target="_blank" rel="noopener noreferrer" className={`${row} -mx-2 px-2 transition-colors hover:bg-[var(--color-surface)]`}>
                {body}
              </a>
            ) : (
              <div className={row}>{body}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

const TABLE = loc("Show as a table", "以表格显示", "عرض كجدول", "Afficher en tableau", "Показать таблицей", "Ver como tabla");
const DATE = loc("Date", "日期", "التاريخ", "Date", "Дата", "Fecha");

/** One bar per day. The line above it reads out the day under the pointer or focus, else the latest. */
function DayBars({ values, lastDay, color, unit }: { values: number[]; lastDay: Date; color: string; unit: Localized }) {
  const tx = useTx();
  const { lang } = useLang();
  const [at, setAt] = useState<number | null>(null);
  const max = Math.max(...values, 1);
  const i = at !== null && at < values.length ? at : values.length - 1;
  const fmt = new Intl.DateTimeFormat(HTML_LANG[lang], { month: "short", day: "numeric", timeZone: "UTC" });
  const dayOf = (k: number) => fmt.format(new Date(lastDay.getTime() - (values.length - 1 - k) * 86_400_000));

  return (
    <div>
      <p className="flex flex-wrap items-baseline gap-x-3 text-[14px] text-muted">
        <span className="text-[24px] font-semibold tracking-tight text-ink tabular-nums">{formatCount(values[i] ?? 0, lang)}</span>
        <span>
          {tx(unit)} · {dayOf(i)}
        </span>
      </p>
      <div className="mt-4 flex h-40 items-stretch" dir="ltr" onPointerLeave={() => setAt(null)} aria-hidden="true">
        {values.map((v, k) => (
          <div key={k} className="flex flex-1 items-end px-px" onPointerEnter={() => setAt(k)} onPointerDown={() => setAt(k)}>
            <span
              className="block w-full rounded-t-[4px] transition-opacity"
              style={{ height: `${Math.max(1.5, (v / max) * 100)}%`, backgroundColor: color, opacity: at === null || at === k ? 1 : 0.4 }}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between border-t border-[var(--color-line)] pt-2 font-mono text-[12px] text-muted" dir="ltr" aria-hidden="true">
        <span>{dayOf(0)}</span>
        <span>{dayOf(values.length - 1)}</span>
      </div>
      <details className="mt-3 text-[14px]">
        <summary className="nav-tap inline-block py-2 text-muted hover:text-ink">{tx(TABLE)}</summary>
        <div className="max-h-64 overflow-y-auto rounded-lg border border-[var(--color-line)]" tabIndex={0}>
          <table className="w-full text-start">
            <thead>
              <tr className="text-muted">
                <th className="px-4 py-2 text-start font-medium">{tx(DATE)}</th>
                <th className="px-4 py-2 text-end font-medium">{tx(unit)}</th>
              </tr>
            </thead>
            <tbody>
              {values.map((v, k) => (
                <tr key={k} className="border-t border-[var(--color-line)]">
                  <td className="px-4 py-1.5">{dayOf(k)}</td>
                  <td className="px-4 py-1.5 text-end tabular-nums">{formatCount(v, lang)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}

type Source = { label: Localized; href: string };

function Section({ id, icon, color, title, total, note, sources, children }: {
  id: string;
  icon: IconName;
  color: string;
  title: Localized;
  total: string;
  note: ReactNode;
  sources?: Source[];
  children?: ReactNode;
}) {
  const tx = useTx();
  return (
    <section
      id={id}
      className="scroll-mt-[calc(var(--nav-h)+76px)] rounded-[var(--radius-ap)] border border-[var(--color-line)] bg-[var(--color-bg)] p-6 shadow-[var(--shadow-card)] sm:p-9"
    >
      <div className="flex flex-wrap items-start gap-x-8 gap-y-4">
        <div className="min-w-0 flex-1 basis-72">
          <h2 className="flex items-center gap-3 text-[20px] font-semibold tracking-tight">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl" style={{ backgroundColor: `color-mix(in srgb, ${color} 15%, transparent)`, color }}>
              <Icon name={icon} size={20} />
            </span>
            {tx(title)}
          </h2>
          <p className="mt-4 text-[clamp(34px,4.4vw,52px)] font-semibold leading-none tracking-tight tabular-nums">
            <bdi>{total}</bdi>
          </p>
        </div>
        <div className="basis-72 flex-1 text-[15px] leading-relaxed text-muted">
          <p>{note}</p>
          {sources && (
            <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
              {sources.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="link-ap !text-[15px] py-1">
                  {tx(s.label)}
                </a>
              ))}
            </p>
          )}
        </div>
      </div>
      {children && <div className="mt-8">{children}</div>}
    </section>
  );
}

const TX = {
  eyebrow: loc("Live stats", "实时统计", "إحصاءات مباشرة", "Stats en direct", "Живая статистика", "Estadísticas en vivo"),
  title: loc("Every number, broken down.", "每个数字，都有出处。", "كل رقم بتفاصيله.", "Chaque chiffre, en détail.", "Каждая цифра — подробно.", "Cada cifra, desglosada."),
  lead: loc(
    "What sits behind the figures on the home page: how they split up, how they are counted, and where you can check them yourself.",
    "首页那些数字背后的明细：由什么组成、怎么统计、去哪里可以自己核对。",
    "ما وراء أرقام الصفحة الرئيسية: كيف تتوزّع وكيف تُحسب وأين يمكنك التحقق منها بنفسك.",
    "Ce qu'il y a derrière les chiffres de l'accueil : leur répartition, leur mode de calcul et où les vérifier vous-même.",
    "Что стоит за цифрами на главной: из чего они складываются, как считаются и где их можно проверить самому.",
    "Lo que hay detrás de las cifras de la portada: cómo se reparten, cómo se cuentan y dónde puedes comprobarlas.",
  ),
  views: loc("Page views", "页面浏览量", "مشاهدات الصفحات", "Pages vues", "Просмотры страниц", "Vistas de página"),
  viewsUnit: loc("views on this site", "次本站浏览", "مشاهدة لهذا الموقع", "vues sur ce site", "просмотров сайта", "vistas en este sitio"),
  docker: loc("Docker pulls", "Docker 拉取次数", "عمليات سحب Docker", "Pulls Docker", "Загрузки Docker", "Pulls de Docker"),
  dockerUnit: loc("new pulls", "次新增拉取", "عملية سحب جديدة", "nouveaux pulls", "новых загрузок", "pulls nuevos"),
  claw: loc("ClawHub downloads", "ClawHub 下载量", "تنزيلات ClawHub", "Téléchargements ClawHub", "Загрузки ClawHub", "Descargas de ClawHub"),
  api: loc("API calls served", "API 调用量", "طلبات API المخدّمة", "Appels API servis", "Обработано API-запросов", "Llamadas API servidas"),
  github: loc("GitHub issues opened", "GitHub 提交的 issues", "مشكلات GitHub المفتوحة", "Issues GitHub ouvertes", "Issues на GitHub", "Issues abiertas en GitHub"),
  security: loc("Malicious scans blocked", "恶意扫描拦截", "عمليات فحص خبيثة محظورة", "Scans malveillants bloqués", "Заблокировано сканирований", "Escaneos maliciosos bloqueados"),
  perDay: loc("New pulls a day", "每日新增拉取", "عمليات السحب الجديدة يومياً", "Nouveaux pulls par jour", "Новые загрузки по дням", "Pulls nuevos por día"),
  byImage: loc("By image", "按镜像", "حسب الصورة", "Par image", "По образам", "Por imagen"),
  clawNote: loc(
    "Skills and plugins published for AI agents, counted by ClawHub. The bars show each skill; select one to open its page.",
    "发布在 ClawHub 上、给 AI 智能体使用的技能与插件，由 ClawHub 计数。下面是每个技能的下载量，点击可打开它的页面。",
    "مهارات وإضافات منشورة لوكلاء الذكاء الاصطناعي ويحصيها ClawHub. تعرض الأشرطة كل مهارة؛ اختر واحدة لفتح صفحتها.",
    "Skills et plugins publiés pour des agents IA, comptés par ClawHub. Les barres montrent chaque skill ; choisissez-en un pour ouvrir sa page.",
    "Навыки и плагины для ИИ-агентов, подсчёт ведёт ClawHub. Полосы показывают каждый навык; выберите любой, чтобы открыть его страницу.",
    "Skills y plugins publicados para agentes de IA, contados por ClawHub. Las barras muestran cada skill; elige una para abrir su página.",
  ),
  apiNote: loc(
    "Requests answered by Open Stats Gateway, the open Docker Hub API that also feeds this page. The most used endpoints are listed below.",
    "Open Stats Gateway 处理过的请求数。它是一个开放的 Docker Hub API，也给本页供数据。下面是用得最多的接口。",
    "الطلبات التي أجابت عنها Open Stats Gateway، وهي واجهة Docker Hub المفتوحة التي تغذّي هذه الصفحة أيضاً. وأدناه أكثر النقاط استخداماً.",
    "Requêtes traitées par Open Stats Gateway, l'API Docker Hub ouverte qui alimente aussi cette page. Les points d'accès les plus utilisés figurent ci-dessous.",
    "Запросы, обработанные Open Stats Gateway — открытым API к Docker Hub, который питает и эту страницу. Ниже самые используемые эндпоинты.",
    "Peticiones atendidas por Open Stats Gateway, la API abierta de Docker Hub que también alimenta esta página. Abajo, los endpoints más usados.",
  ),
};

export function StatsBoard() {
  const tx = useTx();
  const { lang } = useLang();
  const { data, live } = useLiveNumbers();
  const { images, skills, endpoints } = useBreakdowns();
  // The clock is read after mount: the exported HTML was built on some earlier day.
  const [today, setToday] = useState(() => new Date("2026-12-22T00:00:00Z"));
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setToday(new Date()), []);

  const n = (v: number) => formatCount(v, lang);
  const daily = data.history.slice(1).map((v, i) => Math.max(0, v - data.history[i]));
  const snapshot = data.scans30d === SCAN_SNAPSHOT.value;
  const day = new Intl.DateTimeFormat(HTML_LANG[lang], { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(new Date(SCAN_SNAPSHOT.date));

  const jump: { id: string; label: Localized }[] = [
    { id: "views", label: TX.views },
    { id: "docker", label: TX.docker },
    { id: "clawhub", label: TX.claw },
    { id: "api", label: TX.api },
    { id: "github", label: TX.github },
    { id: "security", label: TX.security },
  ];

  return (
    <>
      <section className="pt-[calc(var(--nav-h)+64px)]">
        <div className="container-ap pb-8">
          <p className="eyebrow flex items-center gap-2">
            <span className={`h-2 w-2 rounded-full ${live ? "bg-[#34c759]" : "bg-muted"}`} aria-hidden="true" />
            {tx(TX.eyebrow)}
          </p>
          <h1 className="display-1 mt-3">{tx(TX.title)}</h1>
          <p className="lead mt-5 max-w-[56ch]">{tx(TX.lead)}</p>
        </div>
      </section>

      <nav aria-label={tx(TX.eyebrow)} className="sticky top-[var(--nav-h)] z-30 border-b border-[var(--color-line)] bg-[color-mix(in_srgb,var(--color-bg)_92%,transparent)] backdrop-blur-md">
        <ul className="container-ap flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
          {jump.map((j) => (
            <li key={j.id} className="shrink-0">
              <a href={`#${j.id}`} className="nav-tap flex min-h-10 items-center rounded-full px-3.5 text-[14px] text-muted transition-colors hover:bg-[var(--color-surface)] hover:text-ink">
                {tx(j.label)}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="bg-[var(--color-surface)]">
        <div className="container-ap space-y-6 py-12">
          <Section
            id="views"
            icon="analytics"
            color="var(--c-pink)"
            title={TX.views}
            total={n(data.pageViews)}
            note={tx(loc(
              `The all-time total covers every xuxuclassmate.com domain. It carries over 573,771 views from before this counter started, and adds Cloudflare's request counts for subdomains the counter cannot run on. The chart is this site only: ${n(data.pvLast30d)} views in the last 30 days, ${n(data.pvToday)} today (UTC).`,
              `累计总数覆盖 xuxuclassmate.com 的全部域名：其中 573,771 是这个计数器启用前的历史浏览量，无法安装计数器的子域名则按 Cloudflare 的请求数计入。下面的图只统计本站：近 30 天 ${n(data.pvLast30d)} 次，今天 ${n(data.pvToday)} 次（UTC）。`,
              `يشمل المجموع الكلي كل نطاقات xuxuclassmate.com. ويضم 573,771 مشاهدة سبقت هذا العدّاد، ويضيف أعداد طلبات Cloudflare للنطاقات الفرعية التي لا يعمل عليها. أما المخطط فلهذا الموقع وحده: ${n(data.pvLast30d)} مشاهدة في آخر 30 يوماً و${n(data.pvToday)} اليوم (UTC).`,
              `Le total cumulé couvre tous les domaines xuxuclassmate.com. Il reprend 573 771 vues antérieures à ce compteur et ajoute les requêtes Cloudflare des sous-domaines où il ne peut pas tourner. Le graphique ne concerne que ce site : ${n(data.pvLast30d)} vues sur 30 jours, ${n(data.pvToday)} aujourd'hui (UTC).`,
              `Общий итог охватывает все домены xuxuclassmate.com. В него входят 573 771 просмотр до запуска счётчика и число запросов Cloudflare для поддоменов, где счётчик работать не может. График — только этот сайт: ${n(data.pvLast30d)} просмотров за 30 дней, ${n(data.pvToday)} сегодня (UTC).`,
              `El total histórico abarca todos los dominios de xuxuclassmate.com. Arrastra 573.771 vistas anteriores a este contador y suma las peticiones de Cloudflare en los subdominios donde no puede funcionar. El gráfico es solo de este sitio: ${n(data.pvLast30d)} vistas en 30 días, ${n(data.pvToday)} hoy (UTC).`,
            ))}
          >
            <DayBars values={data.pvHistory} lastDay={today} color="var(--c-pink)" unit={TX.viewsUnit} />
          </Section>

          <Section
            id="docker"
            icon="box"
            color="var(--c-blue)"
            title={TX.docker}
            total={n(data.pulls)}
            note={tx(loc(
              `Pulls of ${n(images.length)} public images, counted by Docker Hub. ${n(data.monthDelta)} of them came in the last 30 days. Docker Hub counts every pull, including the ones made by CI jobs and mirrors.`,
              `${n(images.length)} 个公开镜像的拉取次数，由 Docker Hub 计数，近 30 天新增 ${n(data.monthDelta)} 次。Docker Hub 会统计每一次拉取，包括流水线和镜像站发起的。`,
              `عمليات سحب ${n(images.length)} صورة عامة يحصيها Docker Hub، منها ${n(data.monthDelta)} في آخر 30 يوماً. ويحصي Docker Hub كل سحب، بما فيه ما تجريه مهام CI والمرايا.`,
              `Pulls de ${n(images.length)} images publiques, comptés par Docker Hub, dont ${n(data.monthDelta)} sur les 30 derniers jours. Docker Hub compte chaque pull, y compris ceux des jobs de CI et des miroirs.`,
              `Загрузки публичных образов (${n(images.length)}), подсчёт ведёт Docker Hub; ${n(data.monthDelta)} из них — за последние 30 дней. Docker Hub считает каждую загрузку, включая CI-задачи и зеркала.`,
              `Pulls de ${n(images.length)} imágenes públicas, contados por Docker Hub; ${n(data.monthDelta)} llegaron en los últimos 30 días. Docker Hub cuenta cada pull, incluidos los de CI y los espejos.`,
            ))}
            sources={[{ label: loc("Open on Docker Hub", "在 Docker Hub 查看", "افتح في Docker Hub", "Ouvrir sur Docker Hub", "Открыть в Docker Hub", "Abrir en Docker Hub"), href: "https://hub.docker.com/u/xuxuclassmate" }]}
          >
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <h3 className="mb-4 text-[15px] font-semibold">{tx(TX.byImage)}</h3>
                <RankBars narrow rows={images} color="var(--c-blue)" hrefOf={(r) => `https://hub.docker.com/r/xuxuclassmate/${r.name}`} />
              </div>
              <div>
                <h3 className="mb-4 text-[15px] font-semibold">{tx(TX.perDay)}</h3>
                <DayBars values={daily} lastDay={today} color="var(--c-blue)" unit={TX.dockerUnit} />
              </div>
            </div>
          </Section>

          <Section
            id="clawhub"
            icon="download"
            color="var(--c-purple)"
            title={TX.claw}
            total={n(data.clawDownloads)}
            note={tx(TX.clawNote)}
            sources={[{ label: loc("Open on ClawHub", "在 ClawHub 查看", "افتح في ClawHub", "Ouvrir sur ClawHub", "Открыть в ClawHub", "Abrir en ClawHub"), href: "https://clawhub.ai/xuxuclassmate" }]}
          >
            <RankBars
              rows={skills}
              color="var(--c-purple)"
              hrefOf={(r) => `https://clawhub.ai/${USER}/skills/${skills.find((s) => s.name === r.name)?.slug ?? ""}`}
            />
          </Section>

          <Section
            id="api"
            icon="api"
            color="var(--c-amber)"
            title={TX.api}
            total={n(data.apiCalls)}
            note={tx(TX.apiNote)}
            sources={[
              { label: loc("Try it in the console", "在控制台里试用", "جرّبها في وحدة التحكم", "Essayer dans la console", "Попробовать в консоли", "Probar en la consola"), href: `${API}/` },
              { label: loc("Raw numbers", "原始数据", "الأرقام الخام", "Données brutes", "Исходные данные", "Datos en bruto"), href: `${API}/api/stats` },
            ]}
          >
            <RankBars rows={endpoints} color="var(--c-amber)" />
          </Section>

          <Section
            id="github"
            icon="code"
            color="var(--c-teal)"
            title={TX.github}
            total={n(data.ghIssues)}
            note={tx(loc(
              `Issues opened by the XuXuClassMate account in public repositories, its own and other people's, plus ${n(data.ghPRs)} pull requests. Both lists are public on GitHub.`,
              `XuXuClassMate 账号在公开仓库里提交的 issue，包括自己的项目和别人的项目，另有 ${n(data.ghPRs)} 个 PR。两份列表在 GitHub 上都是公开的。`,
              `مشكلات فتحها حساب XuXuClassMate في مستودعات عامة، له ولغيره، إضافة إلى ${n(data.ghPRs)} طلب سحب. والقائمتان علنيتان على GitHub.`,
              `Issues ouvertes par le compte XuXuClassMate dans des dépôts publics, les siens et ceux d'autres, plus ${n(data.ghPRs)} pull requests. Les deux listes sont publiques sur GitHub.`,
              `Issues, открытые аккаунтом XuXuClassMate в публичных репозиториях, своих и чужих, плюс pull-реквесты: ${n(data.ghPRs)}. Оба списка открыты на GitHub.`,
              `Issues abiertas por la cuenta XuXuClassMate en repositorios públicos, propios y ajenos, más ${n(data.ghPRs)} pull requests. Ambas listas son públicas en GitHub.`,
            ))}
            sources={[
              { label: loc("See the issues", "查看 issues", "عرض المشكلات", "Voir les issues", "Смотреть issues", "Ver las issues"), href: "https://github.com/search?q=author%3AXuXuClassMate+type%3Aissue&type=issues" },
              { label: loc("See the pull requests", "查看 PR", "عرض طلبات السحب", "Voir les pull requests", "Смотреть pull-реквесты", "Ver los pull requests"), href: "https://github.com/search?q=author%3AXuXuClassMate+type%3Apr&type=pullrequests" },
            ]}
          />

          <Section
            id="security"
            icon="permissions"
            color="var(--c-indigo)"
            title={TX.security}
            total={n(data.scans30d)}
            note={
              snapshot
                ? tx(loc(
                    `Requests that Cloudflare identified as malicious scans across all domains in the 30 days to ${day}. This is a snapshot from that day, not a live figure.`,
                    `截至${day}的 30 天内，Cloudflare 在全部域名上识别出的恶意扫描请求。这是当天的快照，不是实时数字。`,
                    `طلبات صنّفتها Cloudflare عمليات فحص خبيثة عبر كل النطاقات خلال 30 يوماً حتى ${day}. وهذه لقطة من ذلك اليوم لا رقم مباشر.`,
                    `Requêtes identifiées par Cloudflare comme des scans malveillants sur tous les domaines, sur les 30 jours précédant le ${day}. C'est un instantané de ce jour, pas un chiffre en direct.`,
                    `Запросы, которые Cloudflare определил как вредоносное сканирование по всем доменам за 30 дней до ${day}. Это снимок на тот день, а не живая цифра.`,
                    `Peticiones que Cloudflare identificó como escaneos maliciosos en todos los dominios en los 30 días hasta el ${day}. Es una instantánea de ese día, no una cifra en vivo.`,
                  ))
                : tx(loc(
                    "Requests that Cloudflare identified as malicious scans across all domains in the last 30 days.",
                    "近 30 天内，Cloudflare 在全部域名上识别出的恶意扫描请求。",
                    "طلبات صنّفتها Cloudflare عمليات فحص خبيثة عبر كل النطاقات في آخر 30 يوماً.",
                    "Requêtes identifiées par Cloudflare comme des scans malveillants sur tous les domaines, sur les 30 derniers jours.",
                    "Запросы, которые Cloudflare определил как вредоносное сканирование по всем доменам за последние 30 дней.",
                    "Peticiones que Cloudflare identificó como escaneos maliciosos en todos los dominios en los últimos 30 días.",
                  ))
            }
          />
        </div>
      </div>
    </>
  );
}

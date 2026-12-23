"use client";

/* Count-up runs once on mount and retargets in-flight as the live fetch lands,
   so numbers sweep up a single time to their final value — never stuck at 0,
   never a second climb when the second request returns. */

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import Link from "next/link";
import { useLang, useTx } from "@/components/i18n";
import { useLiveNumbers } from "@/components/use-live-numbers";
import { formatCompactCount, formatCount } from "@/lib/format-number";
import { Icon, type IconName } from "@/components/icons";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

// One count-up, on mount: 0 -> target with ease-out. `targetRef` is read every
// frame, so when a fetch updates the target mid-sweep the animation glides to the
// new value instead of restarting. After it lands, late updates snap silently.
// It must NEVER get stuck at 0: rAF is paused in background tabs, so when the tab
// is hidden (or motion is reduced) we skip straight to the final value, and a
// setTimeout backstop guarantees the end value even if rAF never ticks.
function useCountUp(target: number, reduce: boolean) {
  const [n, setN] = useState(target); // SSR / first paint = fallback (never a bare 0)
  const targetRef = useRef(target);
  // Refreshed from a layout effect declared ahead of the sweep (refs are not
  // written during render), so every frame and the late-update effect below
  // still read the newest target.
  useIsoLayoutEffect(() => {
    targetRef.current = target;
  }, [target]);
  const done = useRef(false);

  useIsoLayoutEffect(() => {
    const finish = () => {
      done.current = true;
      setN(targetRef.current);
    };
    const hidden = typeof document !== "undefined" && document.visibilityState === "hidden";
    if (reduce || hidden) {
      finish();
      return;
    }
    const dur = 900;
    const t0 = performance.now();
    const from = targetRef.current;
    let raf = 0;
    const safety = window.setTimeout(finish, dur + 500); // rAF-throttle backstop
    const onHide = () => {
      if (document.visibilityState === "hidden") finish();
    };
    document.addEventListener("visibilitychange", onHide);
    const tick = (t: number) => {
      if (done.current) return;
      const p = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      setN(Math.round(from + (targetRef.current - from) * e));
      if (p < 1) raf = requestAnimationFrame(tick);
      else finish();
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(safety);
      document.removeEventListener("visibilitychange", onHide);
    };
  }, []);

  // keep in sync with a late/updated value once the sweep has finished (no re-run)
  useEffect(() => {
    if (done.current) setN(targetRef.current);
  }, [target]);

  return n;
}

function Sparkline({
  values,
  className,
  color = "var(--color-accent)",
  gradId = "spark-grad",
}: {
  values: number[];
  className?: string;
  color?: string;
  gradId?: string;
}) {
  if (values.length < 2) return null;
  const w = 240;
  const h = 72;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pts = values.map((v, i) => {
    const x = (i / (values.length - 1)) * w;
    const y = h - ((v - min) / span) * (h - 10) - 5;
    return [x, y] as const;
  });
  const line = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `0,${h} ${line} ${w},${h}`;
  const [ex, ey] = pts[pts.length - 1];
  return (
    <svg
      width="100%"
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.16" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill={`url(#${gradId})`} />
      <polyline
        points={line}
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
      <circle cx={ex} cy={ey} r="6" fill={color} opacity="0.18" />
      <circle cx={ex} cy={ey} r="3" fill={color} />
    </svg>
  );
}

const CARD =
  "card-ap relative overflow-hidden rounded-[var(--radius-ap)] border border-[var(--color-line)] bg-[var(--color-bg)] p-8 shadow-[var(--shadow-card)]";
const GLOW: React.CSSProperties = {
  backgroundImage:
    "radial-gradient(130% 90% at 100% -10%, color-mix(in srgb, var(--color-accent) 7%, transparent), transparent 55%)",
};

function Chip({ name, color = "var(--color-accent)" }: { name: IconName; color?: string }) {
  return (
    <span
      className="grid h-10 w-10 place-items-center rounded-xl"
      style={{ backgroundColor: `color-mix(in srgb, ${color} 15%, transparent)`, color }}
    >
      <Icon name={name} size={20} />
    </span>
  );
}

/** The arrow that says a card leads to its breakdown; the words show where there is room. */
function Go({ label, compact }: { label: string; compact?: boolean }) {
  return (
    <span className="ms-auto flex items-center gap-1 text-[13px] font-medium text-[var(--color-accent)]">
      <span className={compact ? "sr-only" : "max-sm:sr-only"}>{label}</span>
      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1">
        →
      </span>
    </span>
  );
}

const HERO_NUM =
  "mt-5 text-[clamp(38px,5vw,70px)] font-semibold leading-[0.95] tracking-tight text-ink tabular-nums whitespace-nowrap";

export function LiveStats() {
  const tx = useTx();
  const { lang } = useLang();
  const reduce = useReducedMotion() ?? false;
  const { data, live } = useLiveNumbers();

  const pulls = useCountUp(data.pulls, reduce);
  const images = useCountUp(data.images, reduce);
  const apiCalls = useCountUp(data.apiCalls, reduce);
  const delta = useCountUp(data.monthDelta, reduce);
  const claw = useCountUp(data.clawDownloads, reduce);
  const ghIssues = useCountUp(data.ghIssues, reduce);
  const views = useCountUp(data.pageViews, reduce);
  const pvLast30 = useCountUp(data.pvLast30d, reduce);
  const scans = useCountUp(data.security?.total ?? 0, reduce);

  // One format rule for the whole grid: compact from 10k in every locale,
  // exact grouped value in the title. Mixing 681,987 with 8.3万 read as two
  // different systems side by side.
  const fmt = (n: number) => formatCompactCount(n, lang, 10_000);
  const fmtHero = fmt;
  const fmtTotal = fmt;

  const t = {
    live: tx({ en: "Live", zh: "实时数据", ar: "مباشر", fr: "En direct", ru: "Вживую", es: "En vivo" }),
    title: tx({ en: "Proof, in real numbers.", zh: "用真实数据说话。", ar: "دليلٌ بأرقام حقيقية.", fr: "La preuve, en chiffres réels.", ru: "Доказательство — в реальных цифрах.", es: "La prueba, en números reales." }),
    sub: tx({
      en: "Pulled live through the open API gateway — Docker Hub, ClawHub, GitHub, and traffic across every domain.",
      zh: "经由开放 API 网关实时汇总：Docker Hub、ClawHub、GitHub，以及所有域名的访问量。",
      ar: "مسحوبة مباشرةً عبر بوابة الـAPI المفتوحة — من Docker Hub وClawHub وGitHub، وحركة المرور عبر كل النطاقات.",
      fr: "Récupéré en direct via la passerelle API ouverte — Docker Hub, ClawHub, GitHub et le trafic de tous les domaines.",
      ru: "Собрано вживую через открытый API-шлюз — Docker Hub, ClawHub, GitHub и трафик по всем доменам.",
      es: "Obtenido en vivo a través de la pasarela API abierta — Docker Hub, ClawHub, GitHub y el tráfico de todos los dominios.",
    }),
    dockerPulls: tx({ en: "Docker pulls", zh: "Docker 拉取次数", ar: "عمليات سحب Docker", fr: "Pulls Docker", ru: "Docker-загрузок", es: "Pulls de Docker" }),
    pageViews: tx({ en: "Page views", zh: "页面浏览量", ar: "مشاهدات الصفحة", fr: "Pages vues", ru: "Просмотров страниц", es: "Vistas de página" }),
    last30: tx({ en: "last 30 days", zh: "近 30 天", ar: "آخر 30 يوماً", fr: "30 derniers jours", ru: "за 30 дней", es: "últimos 30 días" }),
    detail: tx({ en: "See the breakdown", zh: "查看明细", ar: "عرض التفاصيل", fr: "Voir le détail", ru: "Подробная разбивка", es: "Ver el desglose" }),
    allDomains: tx({ en: "across all domains", zh: "覆盖全部域名", ar: "عبر كل النطاقات", fr: "sur tous les domaines", ru: "по всем доменам", es: "en todos los dominios" }),
    publicImages: tx({ en: data.images === 1 ? "public image" : "public images", zh: "个公开镜像", ar: "صورة عامة", fr: data.images === 1 ? "image publique" : "images publiques", ru: "публичных образов", es: data.images === 1 ? "imagen pública" : "imágenes públicas" }),
  };

  const blocked = fmt(data.security?.blocked ?? 0);
  const challenged = fmt(data.security?.challenged ?? 0);
  const securitySplit = tx({
    en: `${blocked} blocked, ${challenged} challenged`,
    zh: `拦截 ${blocked}，验证 ${challenged}`,
    ar: `${blocked} محظور، ${challenged} للتحقق`,
    fr: `${blocked} bloquées, ${challenged} vérifiées`,
    ru: `${blocked} отклонено, ${challenged} на проверке`,
    es: `${blocked} bloqueadas, ${challenged} verificadas`,
  });
  const today = formatCount(data.pvToday, lang);
  const pvToday = tx({ en: `${today} today`, zh: `今天 ${today} 次`, ar: `${today} اليوم`, fr: `${today} aujourd'hui`, ru: `${today} сегодня`, es: `${today} hoy` });
  const added = data.history.length > 1 ? data.history[data.history.length - 1] - data.history[data.history.length - 2] : 0;
  const plus = formatCount(added, lang);
  const pullsToday = tx({ en: `+${plus} in the last day`, zh: `最近一天 +${plus}`, ar: `+${plus} في آخر يوم`, fr: `+${plus} sur un jour`, ru: `+${plus} за день`, es: `+${plus} en el último día` });

  const small: {
    icon: IconName;
    color: string;
    value: string;
    exact: string;
    label: string;
    sub?: string;
    href: string;
  }[] = [
    {
      icon: "permissions",
      href: "/stats#security",
      color: "var(--c-indigo)",
      value: data.security ? fmt(scans) : "",
      exact: data.security ? formatCount(data.security.total, lang) : "",
      label: tx({ en: "Suspicious requests stopped", zh: "可疑请求拦截", ar: "طلبات مشبوهة أُوقفت", fr: "Requêtes suspectes arrêtées", ru: "Остановлено подозрительных запросов", es: "Peticiones sospechosas detenidas" }),
      sub: data.security ? `${t.last30} · ${securitySplit}` : t.last30,
    },
    {
      icon: "download",
      href: "/stats#clawhub",
      color: "var(--c-purple)",
      value: fmt(claw),
      exact: formatCount(data.clawDownloads, lang),
      label: tx({ en: "ClawHub downloads", zh: "ClawHub 下载量", ar: "تنزيلات ClawHub", fr: "Téléchargements ClawHub", ru: "Загрузки ClawHub", es: "Descargas de ClawHub" }),
      sub: `${data.clawSkills} ${tx({ en: data.clawSkills === 1 ? "skill" : "skills", zh: "个技能", ar: "مهارات", fr: data.clawSkills === 1 ? "compétence" : "compétences", ru: "навыков", es: data.clawSkills === 1 ? "habilidad" : "habilidades" })} · ${data.clawPlugins} ${tx({ en: data.clawPlugins === 1 ? "plugin" : "plugins", zh: "个插件", ar: "ملحقات", fr: "plugin" + (data.clawPlugins === 1 ? "" : "s"), ru: "плагинов", es: "plugin" + (data.clawPlugins === 1 ? "" : "s") })}`,
    },
    {
      icon: "api",
      href: "/stats#api",
      color: "var(--c-amber)",
      value: fmt(apiCalls),
      exact: formatCount(data.apiCalls, lang),
      label: tx({ en: "API calls served", zh: "API 调用量", ar: "طلبات API مُخدّمة", fr: "Appels API servis", ru: "Обработано API-запросов", es: "Llamadas API servidas" }),
      sub: tx({ en: "30 public endpoints", zh: "30 个公开接口", ar: "30 نقطة وصول عامة", fr: "30 points d'accès publics", ru: "30 публичных эндпоинтов", es: "30 endpoints públicos" }),
    },
    {
      icon: "code",
      href: "/stats#github",
      color: "var(--c-teal)",
      value: fmt(ghIssues),
      exact: formatCount(data.ghIssues, lang),
      label: tx({ en: "GitHub issues opened", zh: "GitHub 提交的 issues", ar: "مشكلات GitHub المفتوحة", fr: "Issues GitHub ouvertes", ru: "Issues на GitHub", es: "Issues abiertas en GitHub" }),
      sub: `${data.ghPRs} ${tx({ en: data.ghPRs === 1 ? "pull request" : "pull requests", zh: "个 PR", ar: "طلبات سحب", fr: data.ghPRs === 1 ? "pull request" : "pull requests", ru: "pull-реквестов", es: data.ghPRs === 1 ? "pull request" : "pull requests" })}`,
    },
  ];

  return (
    // #stats: the hero's live number links down here.
    <section id="stats" className="bg-[var(--color-surface)]">
      <div className="container-ap py-20 sm:py-24">
        <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-line)] bg-[var(--color-bg)] px-3 py-1 text-[13px] font-medium text-ink">
          <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
            {live && (
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#34c759] opacity-70 motion-safe:animate-ping" />
            )}
            <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${live ? "bg-[#34c759]" : "bg-muted"}`} />
          </span>
          {t.live}
        </span>
        <h2 className="display-2 mt-4 max-w-[20ch]">{t.title}</h2>
        <p className="lead mt-4 max-w-[54ch]">{t.sub}</p>

        <div className="mt-10 space-y-5 sm:mt-12 sm:space-y-6">
          {/* Two headline cards: page-view scale + Docker momentum */}
          <div className="grid gap-6 md:grid-cols-2">
            {/* Page views — the biggest number */}
            <Link href="/stats#views" className={`${CARD} group flex flex-col`} style={GLOW}>
              <div className="flex items-center gap-3">
                <Chip name="analytics" color="var(--c-pink)" />
                <p className="text-[15px] text-muted">{t.pageViews}</p>
                <Go label={t.detail} />
              </div>
              <div className={HERO_NUM} title={formatCount(data.pageViews, lang)} dir="ltr">
                {fmtTotal(views)}
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#34c759]/12 px-3 py-1 font-mono text-[12px] font-medium text-[#1a9c43] dark:text-[#4fd37a]">
                  ↑ {fmt(pvLast30)} · {t.last30}
                </span>
                <span className="font-mono text-[12px] text-muted">{t.allDomains}</span>
                <span className="font-mono text-[12px] text-muted">
                  {pvToday}
                </span>
              </div>
              <div className="mt-auto pt-6">
                <Sparkline values={data.pvHistory} color="var(--c-pink)" gradId="spark-pv" className="h-[80px] w-full" />
              </div>
            </Link>

            {/* Docker pulls — momentum + sparkline */}
            <Link href="/stats#docker" className={`${CARD} group flex flex-col`} style={GLOW}>
              <div className="flex items-center gap-3">
                <Chip name="box" color="var(--c-blue)" />
                <p className="text-[15px] text-muted">{t.dockerPulls}</p>
                <Go label={t.detail} />
              </div>
              <div className={HERO_NUM} title={formatCount(data.pulls, lang)} dir="ltr">
                {fmtHero(pulls)}
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#34c759]/12 px-3 py-1 font-mono text-[12px] font-medium text-[#1a9c43] dark:text-[#4fd37a]">
                  ↑ {fmt(delta)} · {t.last30}
                </span>
                <span className="font-mono text-[12px] text-muted">
                  {fmt(images)} {t.publicImages}
                </span>
                {added > 0 && (
                  <span className="font-mono text-[12px] text-muted">
                    {pullsToday}
                  </span>
                )}
              </div>
              <div className="mt-auto pt-6">
                <Sparkline values={data.history} className="h-[80px] w-full" />
              </div>
            </Link>
          </div>

          {/* Supporting stats, ordered by magnitude */}
          <div className="grid gap-6 grid-cols-2 lg:grid-cols-4">
            {small.map((s) => (
              <Link key={s.href} href={s.href} className={`${CARD.replace("p-8", "p-5 sm:p-6")} group`} style={GLOW}>
                <div className="flex items-center">
                  <Chip name={s.icon} color={s.color} />
                  <Go label={t.detail} compact />
                </div>
                <div
                  className="mt-5 flex h-[clamp(26px,2.4vw,36px)] items-center truncate text-[clamp(26px,2.4vw,36px)] font-semibold leading-none tracking-tight text-ink tabular-nums"
                  title={s.exact}
                  dir="ltr"
                  aria-busy={!s.value}
                >
                  {s.value || <span className="skeleton block h-[0.72em] w-20" aria-hidden="true" />}
                </div>
                <p className="mt-3 text-[16px] leading-snug text-muted">{s.label}</p>
                {s.sub && <p className="mt-1 font-mono text-[12px] leading-relaxed text-muted [word-break:keep-all]">{s.sub}</p>}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

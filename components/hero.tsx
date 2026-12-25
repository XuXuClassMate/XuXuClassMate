"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useLang, useTx, type Localized } from "@/components/i18n";
import { Aurora } from "@/components/aurora";
import { formatCompactCount, formatCount } from "@/lib/format-number";
import { subscribeMediaQuery } from "@/lib/media-query";

const ease = [0.22, 0.61, 0.36, 1] as const;

const MotionLink = motion.create(Link);

// One live number woven into the hero (Docker pulls), pulled from the same
// Redis-backed gateway as the full stats card below; links down to it.
function HeroLiveStat() {
  const tx = useTx();
  const { lang } = useLang();
  const reduce = useReducedMotion();
  const [pulls, setPulls] = useState(94000);
  // 静态 HTML 就要带出垫底数字。从 0 起跳时,iOS 若 hydration 失败会永远停在 0。
  const [shown, setShown] = useState(94000);
  const fromRef = useRef(94000);

  useEffect(() => {
    const ac = new AbortController();
    fetch("https://open.xuxuclassmate.com/api/portfolio", { signal: ac.signal })
      .then((r) => r.json())
      .then((d) => { const n = Number(d?.pulls); if (n > 0) setPulls(n); })
      .catch(() => {});
    return () => ac.abort();
  }, []);

  useEffect(() => {
    // Reduced motion: nothing to animate. The value is taken straight from
    // `pulls` at render (see `display`), so there is no state to push here.
    if (reduce) { fromRef.current = pulls; return; }
    const from = fromRef.current;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1100);
      const e = 1 - Math.pow(1 - p, 3);
      const v = Math.round(from + (pulls - from) * e);
      setShown(v); fromRef.current = v;
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [pulls, reduce]);

  const display = reduce ? pulls : shown;
  const exact = formatCount(pulls, lang);
  // 胶囊宽度锁在文案截断上:数字用万/K 缩写,标签超出省略,精确值放 title。
  const title = `${exact} · ${tx({
    en: "Docker pulls, measured in the open",
    zh: "Docker 拉取量 · 公开可查",
    ar: "عمليات سحب Docker، مقيسة علناً",
    fr: "pulls Docker, mesurés au grand jour",
    ru: "Docker-загрузок, открыто",
    es: "pulls de Docker, medido en abierto",
  })}`;

  return (
    <Link
      href="/stats#docker"
      title={title}
      className="group inline-flex min-w-0 max-w-full items-center gap-2 rounded-full border border-[var(--color-line)] bg-[var(--color-surface)] px-3.5 py-2 text-[14px] transition-colors hover:border-[color-mix(in_srgb,var(--color-accent)_45%,transparent)] sm:gap-2.5 sm:px-4"
    >
      <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full rounded-full bg-[#34c759] opacity-70 motion-safe:animate-ping" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#34c759]" />
      </span>
      <span className="shrink-0 font-mono font-semibold tabular-nums text-ink" dir="ltr">
        {formatCompactCount(display, lang)}
      </span>
      <span className="min-w-0 truncate text-muted">
        {tx({
          en: "Docker pulls",
          zh: "Docker 拉取量",
          ar: "عمليات سحب Docker",
          fr: "pulls Docker",
          ru: "Docker-загрузок",
          es: "pulls de Docker",
        })}
      </span>
      <span aria-hidden="true" className="shrink-0 text-muted transition-transform group-hover:translate-x-0.5">→</span>
    </Link>
  );
}

/** 桌面才做入场隐藏。iOS Chrome 上 Motion 从 opacity:0 起步经常不播放,首屏会一直空白。 */
function useHeroMotion() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(
      "(min-width: 768px) and (hover: hover) and (prefers-reduced-motion: no-preference)",
    );
    const sync = () => setEnabled(mq.matches && !reduce);
    sync();
    return subscribeMediaQuery(mq, sync);
  }, [reduce]);
  return enabled;
}

export function Hero() {
  const motionOk = useHeroMotion();
  const tx = useTx();
  const rise = (delay: number) =>
    motionOk
      ? {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease },
        }
      : {};

  return (
    <section className="relative overflow-hidden bg-[var(--color-bg)] pt-[calc(var(--nav-h)+48px)] sm:pt-[calc(var(--nav-h)+64px)]">
      <Aurora />
      <div className="container-ap pb-12 text-center sm:pb-14">
        <motion.p className="eyebrow" {...rise(0.05)}>
          {tx({
            en: "AI-powered Quality Engineering",
            zh: "AI 驱动的质量工程",
            ar: "هندسة جودة مدعومة بالذكاء الاصطناعي",
            fr: "Ingénierie qualité propulsée par l'IA",
            ru: "Инженерия качества на базе ИИ",
            es: "Ingeniería de calidad potenciada por IA",
          })}
        </motion.p>
        <motion.h1 className="display-1 text-gradient mx-auto mt-3 max-w-[17ch] pb-1" {...rise(0.12)}>
          {tx({
            en: "AI testing tools, built to run.",
            zh: "AI 测试工具，为运行而生。",
            ar: "أدوات اختبار بالذكاء الاصطناعي، صُنعت لتعمل.",
            fr: "Des outils de test IA, faits pour tourner.",
            ru: "ИИ-инструменты тестирования, созданные, чтобы работать.",
            es: "Herramientas de prueba con IA, hechas para funcionar.",
          })}
        </motion.h1>
        <motion.p className="lead mx-auto mt-5 max-w-[46ch]" {...rise(0.2)}>
          {tx({
            en: "From an AI test-case generator to pullable test databases, a Docker Hub gateway, scheduled agents, and ClawHub skills — a small toolbox shipped to production and measured in the open.",
            zh: "从 AI 测试用例生成器，到可拉取的测试数据库、Docker Hub 网关、定时智能体与 ClawHub 技能——一个交付到生产、并在公开处实时度量的小工具箱。",
            ar: "من مولّد حالات اختبار بالذكاء الاصطناعي إلى قواعد بيانات اختبار قابلة للسحب، وبوابة Docker Hub، ووكلاء مجدولين، ومهارات ClawHub — صندوق أدوات صغير سُلّم إلى الإنتاج ويُقاس علناً.",
            fr: "D'un générateur de cas de test IA aux bases de test récupérables, une passerelle Docker Hub, des agents planifiés et des compétences ClawHub — une petite boîte à outils livrée en production et mesurée au grand jour.",
            ru: "От ИИ-генератора тест-кейсов до загружаемых тестовых баз, шлюза Docker Hub, запланированных агентов и навыков ClawHub — небольшой набор инструментов, поставленный в продакшен и измеряемый открыто.",
            es: "De un generador de casos de prueba con IA a bases de prueba descargables, una pasarela de Docker Hub, agentes programados y habilidades de ClawHub — una pequeña caja de herramientas llevada a producción y medida en abierto.",
          })}
        </motion.p>
        <motion.div className="mt-7 flex items-center justify-center gap-7" {...rise(0.28)}>
          <Link href="/#overview" className="link-ap">
            {tx({ en: "See the work", zh: "查看作品", ar: "شاهد الأعمال", fr: "Voir le travail", ru: "Смотреть работы", es: "Ver el trabajo" })}
          </Link>
          <Link href="/products" className="link-ap">
            {tx({ en: "Browse the toolbox", zh: "浏览工具箱", ar: "تصفّح الصندوق", fr: "Parcourir la boîte", ru: "Открыть набор", es: "Ver la caja" })}
          </Link>
        </motion.div>
        <motion.div className="mt-6 flex w-full justify-center" {...rise(0.4)}>
          <HeroLiveStat />
        </motion.div>
      </div>

      {/* Hero visual: the whole toolbox at a glance (distinct from the testcase-generator deep-dive below) */}
      <motion.div
        className="container-ap pb-16 sm:pb-20"
        {...(motionOk
          ? {
              initial: { opacity: 0, y: 48, scale: 0.98 },
              animate: { opacity: 1, y: 0, scale: 1 },
              transition: { duration: 0.9, delay: 0.36, ease },
            }
          : {})}
      >
        <ToolboxWindow />
      </motion.div>
    </section>
  );
}

type Tool = { name: string; kind: Localized; tag: string; accent: string; href: string };

function ToolboxWindow() {
  const tx = useTx();
  const motionOk = useHeroMotion();
  const tools: Tool[] = [
    {
      name: "testcase-generator",
      kind: { en: "Requirements → reviewed, scored test cases", zh: "需求 → 评审并打分的测试用例", ar: "المتطلبات → حالات اختبار مُراجَعة ومُقيَّمة", fr: "Exigences → cas de test relus et notés", ru: "Требования → проверенные и оценённые кейсы", es: "Requisitos → casos revisados y puntuados" },
      tag: "Docker · MCP",
      accent: "#5ac8fa",
      href: "/products/testcase-generator",
    },
    {
      name: "lyra-portal",
      kind: { en: "Demo QA report portal with Playwright and JMeter reports", zh: "QA 报告门户演示，内含 Playwright 与 JMeter 报告", ar: "عرض بوابة تقارير جودة بتقارير Playwright وJMeter", fr: "Démo de portail QA avec rapports Playwright et JMeter", ru: "Демо портала QA с отчётами Playwright и JMeter", es: "Demo de portal QA con informes de Playwright y JMeter" },
      tag: "Playwright · JMeter",
      accent: "#6fd39a",
      href: "/products/lyra-portal",
    },
    {
      name: "test-db-suite",
      kind: { en: "Dameng, Highgo, Kingbase, TiDB: pull and start", zh: "达梦、瀚高、人大金仓、TiDB，拉下来就能启动", ar: "Dameng وHighgo وKingbase وTiDB: اسحب وشغّل", fr: "Dameng, Highgo, Kingbase, TiDB : à récupérer et lancer", ru: "Dameng, Highgo, Kingbase, TiDB: скачай и запусти", es: "Dameng, Highgo, Kingbase, TiDB: descarga y arranca" },
      tag: "Docker",
      accent: "#2dd4bf",
      href: "/products/docker-suite",
    },
    {
      name: "open-stats-gateway",
      kind: { en: "Docker Hub pull counts, history and badges, one API", zh: "Docker Hub 拉取量、历史与徽章，一个 API", ar: "أعداد سحب Docker Hub وسجلّها وشاراتها عبر API واحد", fr: "Pulls Docker Hub, historique et badges, une seule API", ru: "Загрузки Docker Hub, история и бейджи — один API", es: "Pulls de Docker Hub, historial e insignias, una API" },
      tag: "Cloudflare",
      accent: "#a78bfa",
      href: "/products/docker-hub-api-gateway",
    },
    {
      name: "Relay",
      kind: { en: "Multi-agent dev+test workflow", zh: "多智能体开发+测试工作流", ar: "سير عمل تطوير واختبار متعدد الوكلاء", fr: "Workflow dev+test multi-agents", ru: "Мультиагентный процесс dev+test", es: "Flujo dev+test multiagente" },
      tag: "ClawHub · Docker",
      accent: "#f5b556",
      href: "/products/relay",
    },
    {
      name: "scheduled-agents",
      kind: { en: "Routines that watch and report", zh: "定时巡检并汇报的智能体", ar: "روتينات تراقب وتُبلّغ", fr: "Routines qui surveillent et rapportent", ru: "Routines, что следят и отчитываются", es: "Rutinas que vigilan e informan" },
      tag: "Agents",
      accent: "#f06da0",
      href: "/products/globalpulse",
    },
  ];

  return (
    <div className="mx-auto max-w-[920px] overflow-hidden rounded-[var(--radius-ap)] border border-[var(--color-panel-line)] bg-[var(--color-panel)] text-[var(--color-panel-ink)] shadow-[var(--shadow-card)]">
      <div className="flex items-center gap-2 border-b border-[var(--color-panel-line)] px-5 py-3.5" dir="ltr">
        <span className="h-3 w-3 rounded-full bg-[color-mix(in_srgb,var(--color-panel-ink)_18%,transparent)]" />
        <span className="h-3 w-3 rounded-full bg-[color-mix(in_srgb,var(--color-panel-ink)_18%,transparent)]" />
        <span className="h-3 w-3 rounded-full bg-[color-mix(in_srgb,var(--color-panel-ink)_18%,transparent)]" />
        <span className="ml-3 flex items-center gap-2 font-mono text-[12px] text-[var(--color-panel-muted)]">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[#6fd39a] opacity-70 motion-safe:animate-ping" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#6fd39a]" />
          </span>
          {tx({ en: "the toolbox — shipped & measured in the open", zh: "工具箱 — 已交付并公开度量", ar: "صندوق الأدوات — مُسلّم ويُقاس علناً", fr: "la boîte à outils — livrée et mesurée au grand jour", ru: "набор — выпущен и измеряется открыто", es: "la caja — enviada y medida en abierto" })}
        </span>
      </div>
      <div className="grid gap-3 p-5 sm:p-7">
        {tools.map((t, i) => (
          <MotionLink
            href={t.href}
            key={t.name}
            style={{ ["--acc" as string]: t.accent } as React.CSSProperties}
            className="group flex min-h-[64px] items-center gap-4 rounded-xl border border-[var(--color-panel-line)] p-4 text-left transition-colors duration-200 hover:border-[color-mix(in_srgb,var(--acc)_50%,transparent)] hover:bg-[color-mix(in_srgb,var(--acc)_8%,transparent)] hover:shadow-[0_14px_36px_-16px_var(--acc)]"
            {...(motionOk
              ? {
                  initial: { opacity: 0, y: 16 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, margin: "0px" },
                  transition: { duration: 0.5, delay: i * 0.08, ease },
                  whileHover: { y: -3 },
                  whileTap: { scale: 0.99 },
                }
              : {})}
          >
            <span
              className="hidden h-9 w-9 shrink-0 place-items-center rounded-lg font-mono text-[13px] transition-transform duration-300 group-hover:scale-110 sm:grid"
              style={{ backgroundColor: `color-mix(in srgb, ${t.accent} 16%, transparent)`, color: t.accent }}
              aria-hidden="true"
            >
              {t.name.slice(0, 2)}
            </span>
            <div className="min-w-0 flex-1">
              {/* 手机上不截断产品名(窄屏放不下时在连字符处换行),≥sm 才单行省略。 */}
              <p className="font-mono text-[13px] sm:truncate" style={{ color: t.accent }}>{t.name}</p>
              <p className="mt-0.5 text-[14px] text-[var(--color-panel-ink)]">{tx(t.kind)}</p>
            </div>
            <span className="hidden shrink-0 rounded-full border border-[var(--color-panel-line)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--color-panel-muted)] transition-colors duration-200 group-hover:border-[color-mix(in_srgb,var(--acc)_45%,transparent)] group-hover:text-[var(--color-panel-ink)] sm:block">
              {t.tag}
            </span>
            {/* 悬停才出现的箭头:触屏上永远看不到,却会挤占产品名的宽度,窄屏直接不渲染。 */}
            <span
              aria-hidden="true"
              className="-ml-1 shrink-0 font-mono text-[15px] opacity-70 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100 rtl:-scale-x-100"
              style={{ color: t.accent }}
            >
              →
            </span>
          </MotionLink>
        ))}
      </div>
    </div>
  );
}

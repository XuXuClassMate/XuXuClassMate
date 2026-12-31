#!/usr/bin/env node
/**
 * 生成 public/_redirects：旧 Astro 站的每个网址，一跳到现站的活页。
 *
 *   npm run redirects
 *
 * Cloudflare Pages 的静态规则是逐字匹配的：写了 /en/now，不会匹配 /en/now/ 或 /en/now.html，
 * 这两种写法会掉进 /en/* 再 404。所以每条旧路径都要写三遍，交给脚本展开。
 * 上限：静态 2000 条、带 * 的 100 条；带 * 的必须放在最后，否则其后的静态规则也算进 100 条里。
 */
import { writeFileSync } from "node:fs";

/** 旧站的语言前缀。 */
const LOCALES = ["en", "zh", "es", "hi", "ar", "pt", "fr", "ru", "ja", "de"];

/** 现站仍在的路径：无前缀时直接可用，只有带语言前缀的旧网址要跳。 */
const KEPT = ["about", "notes", "open-source"];

/** 已下线的路径 → 内容最接近的活页。没有对应内容的才去列表页或首页。 */
const MOVED = {
  "ai-testing": "/ai-workflow",
  blog: "/notes",
  "demo/ai-testcase-generator": "/products/testcase-generator",
  "design-lab": "/",
  infrastructure: "/products",
  innonestx: "/open-source",
  learn: "/ai-workflow",
  learning: "/notes",
  life: "/about",
  now: "/about",
  playground: "/products",
  playwright: "/notes/playwright-at-scale",
  work: "/products",
  "work/automation-framework": "/notes/playwright-at-scale",
  "work/custom-mail": "/products",
  "work/docker-hub-api-gateway": "/products/docker-hub-api-gateway",
  "work/docker-suite": "/products/docker-suite",
  "work/fullstack-e2e": "/notes/playwright-at-scale",
  "work/globalpulse": "/products/globalpulse",
  "work/testcase-generator": "/products/testcase-generator",
  "work/trading-assistant": "/products",
};

/** 旧文章，在 /blog/ 和 /notes/ 下都出现过。 */
const ARTICLES = {
  "ai-agent-software-testing": "/notes/ai-in-qa",
  "ai-assisted-test-case-generation": "/notes/ai-in-qa",
  "ai-testcase-generator-multimodal": "/products/testcase-generator",
  "clawhub-skill-shipping": "/ai-workflow",
  "dockerized-test-environment": "/notes/disposable-test-databases",
  "domestic-db-docker-qa": "/notes/disposable-test-databases",
  "enterprise-db-docker-qa": "/notes/disposable-test-databases",
  "locust-api-performance-testing": "/notes/front-end-performance",
  "playwright-e2e-framework": "/notes/playwright-at-scale",
};
for (const [slug, to] of Object.entries(ARTICLES)) {
  MOVED[`blog/${slug}`] = to;
  MOVED[`notes/${slug}`] = to;
}

/** 之前的跳转把旧项目带到了 /products/<slug>，Google 已经记下这些地址。 */
for (const slug of ["automation-framework", "custom-mail", "fullstack-e2e", "trading-assistant"]) {
  MOVED[`products/${slug}`] = MOVED[`work/${slug}`];
}

// Search Console 404 示例:/products/relayrelay、/products/globalpulseGlobalPulse
// —— slug 与产品名被拼成了一个地址。送回对应产品页,而不是 404。
for (const [bad, slug] of [
  ["relayrelay", "relay"],
  ["relayRelay", "relay"],
  ["globalpulseGlobalPulse", "globalpulse"],
  ["globalpulseglobalpulse", "globalpulse"],
]) MOVED[`products/${bad}`] = `/products/${slug}`;

const forms = (path) => [path, `${path}/`, `${path}.html`];
const fixed = [];
const add = (from, to) => fixed.push(`${from} ${to} 301`);

for (const [path, to] of Object.entries(MOVED)) forms(`/${path}`).forEach((from) => add(from, to));
// 更早的静态站，以及旧站残留的搜索路径（百度风格 /s?wd=）
for (const from of ["/index2", "/index2.html", "/index3", "/index3.html", "/s", "/s/"]) add(from, "/");
for (const locale of LOCALES) {
  for (const from of [`/${locale}`, `/${locale}/`, `/${locale}.html`, `/${locale}/index.html`]) add(from, "/");
  for (const path of KEPT) forms(`/${locale}/${path}`).forEach((from) => add(from, `/${path}`));
  for (const [path, to] of Object.entries(MOVED)) forms(`/${locale}/${path}`).forEach((from) => add(from, to));
}

const wild = [];
for (const prefix of ["", ...LOCALES.map((locale) => `/${locale}`)]) {
  wild.push(`${prefix}/blog/* /notes 301`, `${prefix}/work/* /products 301`);
}
// 其余 /:locale/...：剥掉前缀，落到现站同名路径（/en/products → /products）
for (const locale of LOCALES) wild.push(`/${locale}/* /:splat 301`);

if (new Set(fixed).size !== fixed.length) throw new Error("duplicate rule");
if (fixed.length > 2000 || wild.length > 100) throw new Error(`over the limit: ${fixed.length} static, ${wild.length} dynamic`);

writeFileSync(
  new URL("../public/_redirects", import.meta.url),
  [
    "# 由 scripts/build-redirects.mjs 生成，不要手改；改那里的对照表，再运行 npm run redirects。",
    "# /api/* 的 410 由 functions/api/[[path]].ts 返回（_redirects 不支持 410）。",
    ...fixed,
    "# 带 * 的规则必须在最后",
    ...wild,
    "",
  ].join("\n"),
);
console.log(`${fixed.length} static, ${wild.length} dynamic`);

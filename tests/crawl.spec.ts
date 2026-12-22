import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";

/** What a crawler meets: old addresses, the sitemap, and pages that do not exist. */

// No browser involved, so one viewport is enough.
test.beforeEach(({}, testInfo) => test.skip(testInfo.project.name !== "desktop"));

const rules = readFileSync("public/_redirects", "utf8")
  .split("\n")
  .filter((line) => line.startsWith("/"))
  .map((line) => line.split(" "));

test("every old address reaches a live page in one hop", async ({ request }) => {
  const targets = new Set(rules.map(([, to]) => to).filter((to) => !to.includes(":")));
  for (const to of targets) {
    const res = await request.get(to, { maxRedirects: 0 });
    expect(res.status(), `target ${to}`).toBe(200);
  }
  // English stands for the ten locale prefixes: their rules come from the same table.
  const sample = rules.filter(([from]) => !from.includes("*") && !/^\/(zh|es|hi|ar|pt|fr|ru|ja|de)([/.]|$)/.test(from));
  for (const [from, to] of sample) {
    const res = await request.get(from, { maxRedirects: 0 });
    expect(res.status(), from).toBe(301);
    expect(new URL(res.headers().location, res.url()).pathname, from).toBe(to);
  }
});

test("the sitemap lists live pages under their own canonical address", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  expect(urls.length).toBeGreaterThanOrEqual(17);
  for (const url of urls) {
    const res = await request.get(new URL(url).pathname, { maxRedirects: 0 });
    expect(res.status(), url).toBe(200);
    const html = await res.text();
    const canonical = /<link rel="canonical" href="([^"]+)"/.exec(html)?.[1] ?? "";
    expect(new URL(canonical).href, url).toBe(url);
    expect(html, url).not.toContain('name="robots" content="noindex');
  }
});

test("missing pages say so and are kept out of the index", async ({ request }) => {
  const missing = await request.get("/no-such-page");
  expect(missing.status()).toBe(404);
  expect(await missing.text()).toContain("This page is not here.");
  expect((await request.get("/api/orders/1")).status()).toBe(410);
  expect((await request.get("/about.txt")).headers()["x-robots-tag"]).toBe("noindex");
});

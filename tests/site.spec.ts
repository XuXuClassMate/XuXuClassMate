import { test, expect } from "@playwright/test";

const ROUTES = [
  { path: "/", heading: "AI testing tools, built to run." },
  { path: "/products", heading: "Tools that install and run." },
  { path: "/products/testcase-generator", heading: "AI Test Case Generator" },
  { path: "/products/docker-suite", heading: "Test DB Docker Suite" },
  { path: "/products/relay", heading: "relay" },
  { path: "/products/docker-hub-api-gateway", heading: "Open Stats Gateway" },
  { path: "/products/globalpulse", heading: "GlobalPulse" },
  { path: "/products/lyra-portal", heading: "Lyra Quality Portal" },
  { path: "/about", heading: "Quality engineering, shipped." },
  { path: "/ai-workflow", heading: "A one-person test team, run with AI." },
  { path: "/notes", heading: "Field notes from shipping quality." },
  { path: "/notes/front-end-performance", heading: "Front-end performance you can defend" },
  { path: "/notes/playwright-at-scale", heading: "Keeping Playwright fast when the suite grows" },
  { path: "/notes/disposable-test-databases", heading: "Disposable test databases with Docker" },
  { path: "/notes/permissions-multi-tenant", heading: "Where bugs hide: permissions and multi-tenant" },
  { path: "/notes/ai-in-qa", heading: "Where AI actually helps in QA" },
  { path: "/open-source", heading: "Built in the open, shipped to run." },
  { path: "/stats", heading: "Every number, broken down." },
];

for (const route of ROUTES) {
  test(`renders ${route.path}`, async ({ page }, testInfo) => {
    const consoleErrors: string[] = [];
    page.on("console", (m) => {
      if (m.type() === "error") consoleErrors.push(m.text());
    });

    // Not "networkidle": the live figures come from another service, and a slow
    // answer there would fail a page that already shows its fallback numbers.
    const res = await page.goto(route.path, { waitUntil: "load" });
    expect(res?.ok(), `HTTP ok for ${route.path}`).toBeTruthy();

    // Key heading present
    await expect(
      page.getByRole("heading", { name: route.heading, exact: false }).first(),
    ).toBeVisible();

    // Nav + footer present
    await expect(page.getByRole("link", { name: "XuXuClassMate" }).first()).toBeVisible();

    // Let entrance animations settle, then full-page screenshot
    await page.waitForTimeout(1200);
    await page.screenshot({
      path: testInfo.outputPath(`shot.png`),
      fullPage: true,
    });
    await testInfo.attach("screenshot", {
      path: testInfo.outputPath("shot.png"),
      contentType: "image/png",
    });

    // No hard console errors (ignore HMR/websocket dev noise, absent in prod)
    const hard = consoleErrors.filter(
      (e) => !/hmr|websocket|hydrat/i.test(e),
    );
    expect(hard, `console errors on ${route.path}:\n${hard.join("\n")}`).toEqual([]);
  });
}

test("each live number on the home page opens its breakdown", async ({ page }) => {
  await page.goto("/");
  for (const id of ["views", "docker", "security", "clawhub", "api", "github"]) {
    await expect(page.locator(`#stats a[href="/stats#${id}"]`)).toHaveCount(1);
  }
  await page.locator('#stats a[href="/stats#docker"]').click();
  await expect(page).toHaveURL(/\/stats\/?#docker$/);
  await expect(page.locator("#docker")).toBeInViewport();
});

test("a product page has commands to copy and questions that open", async ({ page, context, browserName }) => {
  test.skip(browserName !== "chromium", "clipboard permissions are Chromium-only");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/products/docker-suite");
  const start = page.locator("#start");
  const command = await start.locator("pre").first().innerText();
  await start.getByRole("button").first().click();
  await expect(start.getByRole("button").first()).toHaveText("Copied");
  expect((await page.evaluate(() => navigator.clipboard.readText())).trim()).toBe(command.trim());

  const question = page.locator("details").first();
  await question.locator("summary").click();
  await expect(question.locator("p")).toBeVisible();
});

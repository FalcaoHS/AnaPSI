import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";
const origin = process.env.PREVIEW_URL || "http://127.0.0.1:4321";
const routes = readdirSync("dist", { recursive: true })
  .filter((f) => f.endsWith(".html"))
  .map((f) => "/" + f.replaceAll("\\", "/").replace(/index\.html$/, ""));
const policy = readFileSync("dist/_headers", "utf8").match(
  /Content-Security-Policy: (.+)/,
)[1];
const browser = await chromium.launch({ channel: "chrome" });
try {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.addInitScript(() => {
    window.addEventListener("securitypolicyviolation", (e) =>
      console.error("CSP: " + e.violatedDirective),
    );
  });
  page.on("console", (msg) => {
    if (msg.text().startsWith("CSP:")) errors.push(msg.text());
  });
  await page.route("**/*", async (route) => {
    if (route.request().resourceType() !== "document") return route.continue();
    const response = await route.fetch();
    await route.fulfill({
      response,
      headers: { ...response.headers(), "content-security-policy": policy },
    });
  });
  const titles = new Set(),
    descriptions = new Set();
  for (const path of routes) {
    const response = await page.goto(origin + path);
    assert.ok(response.ok() || path === "/404.html");
    assert.equal(await page.locator("h1").count(), 1, path);
    const title = await page.title(),
      description = await page
        .locator("meta[name=description]")
        .getAttribute("content");
    assert.ok(!titles.has(title) && !descriptions.has(description));
    titles.add(title);
    descriptions.add(description);
    assert.equal(
      await page.locator("meta[name=robots]").getAttribute("content"),
      "noindex,nofollow",
    );
    const anchors = await page
      .locator('a[href^="/"]')
      .evaluateAll((items) => items.map((a) => new URL(a.href).pathname));
    assert.ok(
      anchors.every((p) => routes.includes(p)),
      path + " contém link quebrado",
    );
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      path,
    );
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    assert.deepEqual(
      results.violations.map((v) => v.id),
      [],
      path,
    );
    if (path === "/") {
      assert.equal(
        await page
          .locator(".opening")
          .evaluate((e) => getComputedStyle(e, "::after").animationName),
        "none",
      );
      const launcher = page.locator("#open-instant");
      const immersive = page.locator("#instant");
      await launcher.scrollIntoViewIfNeeded();
      await launcher.focus();
      const scroll = await page.evaluate(() => scrollY);
      assert.equal(
        await page.evaluate(() =>
          performance
            .getEntriesByType("resource")
            .some(
              (e) =>
                e.name.includes("/instante/") &&
                !e.name.endsWith("/luz-840.webp"),
            ),
        ),
        false,
      );
      await launcher.press("Enter");
      await immersive.waitFor({ state: "visible" });
      assert.equal(
        await immersive.locator("[data-motion]").innerText(),
        "Retomar movimento",
      );
      assert.equal(
        await page.evaluate(() =>
          performance
            .getEntriesByType("resource")
            .some((e) => e.name.endsWith(".mp3")),
        ),
        false,
      );
      await immersive.locator("[data-next]").click();
      assert.equal(
        await immersive.locator("[data-phrase]").innerText(),
        "Não existe pressa neste momento.",
      );
      await immersive.locator("[data-sound]").click();
      await page.getByRole("button", { name: "Silenciar som" }).waitFor();
      await immersive.locator("[data-sound]").click();
      await immersive.locator("[data-motion]").click();
      await page.getByRole("button", { name: "Pausar movimento" }).click();
      const immersiveAudit = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      assert.deepEqual(
        immersiveAudit.violations.map((v) => v.id),
        [],
      );
      await page.keyboard.press("Escape");
      await immersive.waitFor({ state: "hidden" });
      assert.equal(
        await launcher.evaluate((el) => document.activeElement === el),
        true,
      );
      assert.equal(await page.evaluate(() => scrollY), scroll);
      const preview = page.locator(".sensory-window");
      await preview.focus();
      await preview.press("Space");
      await immersive.locator("[data-back]").click();
      assert.equal(
        await preview.evaluate((el) => document.activeElement === el),
        true,
      );
      await immersive.waitFor({ state: "hidden" });
    }
    if (path === "/reflexoes/") {
      await page.locator("select").selectOption("culpa");
      assert.equal(await page.locator(".entry:visible").count(), 1);
    }
  }
  assert.deepEqual(errors, []);
  console.log(
    routes.length +
      " páginas verificadas com CSP, metadados, links, axe e largura móvel.",
  );
} finally {
  await browser.close();
}

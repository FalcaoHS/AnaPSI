import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const origin = process.env.PREVIEW_URL || "http://127.0.0.1:4321";
try {
  await mkdir("docs/preview", { recursive: true });
  for (const [width, height] of [
    [320, 740],
    [390, 844],
    [768, 1024],
    [1024, 768],
    [1440, 960],
  ]) {
    const context = await browser.newContext({
      viewport: { width, height },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    const external = new Set();
    page.on("request", (request) => {
      if (new URL(request.url()).origin !== origin) external.add(request.url());
    });
    await page.goto(origin);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        [...document.images].map((img) => {
          img.loading = "eager";
          return img.decode();
        }),
      );
    });
    assert.equal(await page.locator("h1").count(), 1);
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    for (const link of await page.locator('a[href^="#"]').all())
      assert.equal(
        await page.locator(await link.getAttribute("href")).count(),
        1,
      );
    for (const summary of await page.locator("summary").all()) {
      await summary.focus();
      await page.keyboard.press("Enter");
      await page.waitForFunction(
        () => document.activeElement?.getAttribute("aria-expanded") === "true",
      );
      await page.keyboard.press("Space");
      await page.waitForFunction(
        () => document.activeElement?.getAttribute("aria-expanded") === "false",
      );
    }
    await page.goto(origin);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        [...document.images].map((img) => {
          img.loading = "eager";
          return img.decode();
        }),
      );
    });
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    assert.deepEqual(
      violations.map((v) => v.id),
      [],
    );
    assert.equal(external.size, 0);
    if ([390, 768, 1440].includes(width)) {
      await page.screenshot({
        path: "docs/preview/home-" + width + ".png",
        fullPage: true,
      });
    }
    console.log(width + " px — navegação, disclosures, axe, rede e largura OK");
    await context.close();
  }
} finally {
  await browser.close();
}

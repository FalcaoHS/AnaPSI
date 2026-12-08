import { chromium } from "playwright-core";
import { mkdir } from "node:fs/promises";
const pages = [
  "sobre",
  "psicoterapia",
  "primeira-sessao",
  "reflexoes",
  "artigo",
  "contato",
  "404",
];
const out = "docs/direcao-artistica/paginas-internas/previews";
await mkdir(out, { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
for (const [width, folder] of [
  [1440, "desktop"],
  [390, "celular"],
]) {
  await mkdir(out + "/" + folder, { recursive: true });
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  for (const name of pages) {
    await page.goto(
      "http://127.0.0.1:8765/docs/direcao-artistica/paginas-internas/" +
        name +
        ".html",
      { waitUntil: "networkidle" },
    );
    await page.screenshot({
      path: out + "/" + folder + "/" + name + ".jpg",
      fullPage: true,
      type: "jpeg",
      quality: 62,
    });
    console.log(folder, name);
  }
  await page.close();
}
await browser.close();

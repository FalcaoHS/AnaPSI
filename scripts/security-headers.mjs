import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
const hashes = new Set();
for (const path of readdirSync("dist", { recursive: true }).filter((p) =>
  p.endsWith(".html"),
)) {
  const html = readFileSync("dist/" + path, "utf8");
  for (const [, attrs, body] of html.matchAll(
    /<script\b([^>]*)>([\s\S]*?)<\/script>/gi,
  )) {
    if (!/\bsrc\s*=/.test(attrs))
      hashes.add(
        "'sha256-" + createHash("sha256").update(body).digest("base64") + "'",
      );
  }
}
writeFileSync(
  "dist/_headers",
  "/*\n  Referrer-Policy: no-referrer\n  X-Content-Type-Options: nosniff\n  Content-Security-Policy: default-src 'self'; script-src 'self' " +
    [...hashes].join(" ") +
    "; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'\n",
);

import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import { professional } from "./src/config/professional.ts";
const site =
  process.env.SITE || professional.dominio.valor || "http://127.0.0.1:4321";
const base = process.env.BASE_PATH || "/";
export default defineConfig({
  integrations: [mdx()],
  build: { inlineStylesheets: "never" },
  output: "static",
  devToolbar: { enabled: false },
  site,
  base,
});

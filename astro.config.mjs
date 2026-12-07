import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import { professional } from "./src/config/professional.ts";
export default defineConfig({
  integrations: [mdx()],
  output: "static",
  devToolbar: { enabled: false },
  site: professional.dominio.valor || "http://127.0.0.1:4321",
});

import { professional } from "../src/config/professional.ts";
import { readdirSync, readFileSync } from "node:fs";
import { parse } from "yaml";
const issues = [];
for (const [name, field] of Object.entries(professional)) {
  if (
    ["cidade", "endereco", "trajetoria", "principios", "apresentacao"].includes(
      name,
    ) &&
    field.valor === null
  )
    continue;
  if (field.status !== "confirmado" || !field.valor)
    issues.push(name + " — " + field.status);
}
if (
  professional.whatsapp.valor &&
  !/^\+[1-9]\d{7,14}$/.test(professional.whatsapp.valor)
)
  issues.push("WhatsApp inválido");
for (const dir of ["conteudo/reflexoes", "src/content/reflexoes"]) {
  for (const file of readdirSync(dir).filter((name) => /\.mdx?$/.test(name))) {
    const doc = readFileSync(dir + "/" + file, "utf8");
    const meta = parse(doc.split(/^---\s*$/m)[1] || "{}");
    if (meta.approved !== true || meta.demo === true)
      issues.push(dir + "/" + file);
  }
}
if (process.argv.includes("--output")) {
  for (const path of readdirSync("dist", { recursive: true }).filter((file) =>
    file.endsWith(".html"),
  )) {
    const html = readFileSync("dist/" + path, "utf8");
    if (
      /\[DEMO\b|Rascunho para demonstração|Rascunhos em revisão|Texto em revisão/i.test(
        html,
      )
    )
      issues.push("Texto de demonstração em " + path);
  }
}
if (issues.length) {
  console.error("Produção bloqueada:\n" + issues.join("\n"));
  process.exitCode = 1;
}

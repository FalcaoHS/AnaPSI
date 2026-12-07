import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const basePath = (process.env.BASE_PATH || "/").replace(/\/$/, "");
if (!basePath || basePath === "/") process.exit(0);
const prefix = basePath.startsWith("/") ? basePath : "/" + basePath;
const folder = prefix.slice(1).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const root = new RegExp(
  '(href|src|srcset|action)="\\/(?!\\/|' + folder + "\\/)",
  "g",
);
const srcset = new RegExp(", \\/(?!\\/|" + folder + "\\/)", "g");
const css = new RegExp("url\\(\\s*(['\"]?)\\/(?!\\/|" + folder + "\\/)", "g");
function files(dir, found = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) files(path, found);
    else if (/\.(html|css)$/.test(name)) found.push(path);
  }
  return found;
}
let changed = 0;
for (const path of files("dist")) {
  const source = readFileSync(path, "utf8");
  const next = source
    .replace(root, '$1="' + prefix + "/")
    .replace(srcset, ", " + prefix + "/")
    .replace(css, "url($1" + prefix + "/");
  if (next !== source) {
    writeFileSync(path, next);
    changed++;
  }
}
if (nextIncludesDouble(prefix)) {
  console.error("Prefixo duplicado em dist/: " + prefix + prefix);
  process.exitCode = 1;
}
console.log("Caminhos ajustados em " + changed + " arquivos para " + prefix);
function nextIncludesDouble(prefix) {
  const doubled = prefix + prefix + "/";
  return files("dist").some((path) =>
    readFileSync(path, "utf8").includes(doubled),
  );
}

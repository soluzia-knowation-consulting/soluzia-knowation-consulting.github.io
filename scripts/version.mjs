// Genera src/generated/version.ts con la versión del sitio.
//
// Regla: la versión es la etiqueta git más cercana vX.Y.Z; si hay commits
// desde ella, el patch avanza uno por cada commit (v1.1.1 + 1 commit → 1.1.2).
// Fallback (sin git o sin etiquetas): el campo "version" de package.json.
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "src/generated/version.ts";

function gitVersion() {
  try {
    const describe = execFileSync(
      "git",
      ["describe", "--tags", "--long", "--match", "v[0-9]*.[0-9]*.[0-9]*"],
      { encoding: "utf8" },
    ).trim();
    const match = describe.match(/^v(\d+)\.(\d+)\.(\d+)-(\d+)-g[0-9a-f]+$/);
    if (!match) return null;
    const [, major, minor, patch, commits] = match;
    const since = Number(commits);
    return since === 0
      ? `${major}.${minor}.${patch}`
      : `${major}.${minor}.${Number(patch) + since}`;
  } catch {
    // Sin git o sin etiquetas: usar package.json.
    return null;
  }
}

const pkg = JSON.parse(readFileSync("package.json", "utf8"));
const version = gitVersion() ?? pkg.version;

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(
  OUT,
  `// Generado por scripts/version.mjs — no editar a mano.\nexport const SITE_VERSION = "${version}";\n`,
);
console.log(`[version] ${OUT} → v${version}`);

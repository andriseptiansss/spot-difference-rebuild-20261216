// Night Market Twins hand-in program. Copies game/ and screenshots/ next to
// this file into /output (or MAKEFUN_OUTPUT_DIR locally) and writes
// dossier.json with the kit library in vendor/makefun-game.ts.
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (!existsSync(join(here, "game", "index.html"))) {
  console.error("main.ts: game/index.html is missing, nothing to hand in");
  process.exit(1);
}

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}
const shotNames = readdirSync(join(out, "screenshots")).filter((n) => !n.startsWith(".")).sort();
console.log("screenshots handed in: " + shotNames.length + " (" + shotNames.join(", ") + ")");
if (shotNames.length < 3 || shotNames.length > 4) {
  console.error("main.ts: need 3 or 4 screenshots, found " + shotNames.length);
  process.exit(1);
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, "dossier.json"), dossier);
  console.log("dossier.json written, " + Buffer.byteLength(dossier) + " bytes");
} catch (err) {
  if (err instanceof DossierError) console.error("main.ts: dossier refused: " + err.message);
  else throw err;
  process.exitCode = 1;
}

// Skyline Sortie — hand-in program for the make.fun flight-game bounty.
// Copies the playable game and its screenshots into the output directory,
// then writes the dossier the judge reads, using the kit's own library.
import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
cpSync(join(here, "game"), join(outDir, "game"), { recursive: true });
cpSync(join(here, "screenshots"), join(outDir, "screenshots"), {
  recursive: true,
});

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
});
writeFileSync(join(outDir, "dossier.json"), dossier);

console.log(
  "Skyline Sortie handed in: game/ + screenshots/ copied to " +
    outDir +
    ", dossier.json is " +
    dossier.byteLength +
    " bytes."
);

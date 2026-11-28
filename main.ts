// Nusantara dalam Angka — program penyerahan entry.
// Menyalin situs (app/) dan tangkapan layarnya (screenshots/) ke direktori
// output, lalu menulis dossier.json di sana memakai buildDossier dari
// vendor/makefun-frontend.ts. Di luar grader, direktori output diganti oleh
// variabel lingkungan MAKEFUN_OUTPUT_DIR; kalau tidak disetel, pakai /output.
import { cp, mkdir, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

async function kosongkanIsi(dir) {
  await mkdir(dir, { recursive: true });
  const isi = await readdir(dir);
  for (const nama of isi) {
    await rm(join(dir, nama), { recursive: true, force: true });
  }
}

async function utama() {
  await kosongkanIsi(outDir);
  await cp(join(repoRoot, "app"), join(outDir, "app"), { recursive: true });
  await cp(join(repoRoot, "screenshots"), join(outDir, "screenshots"), { recursive: true });
  const dossier = await buildDossier(outDir, {
    text_max_bytes: 1500000,
    screenshots: { max: 4, max_bytes: 262144 },
  });
  await writeFile(join(outDir, "dossier.json"), dossier);
}

await utama();

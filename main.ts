// Statistik Nusantara — program penyerahan (Node 22, pustaka standar saja).
// Situsnya adalah berkas statis di app/ (index.html + CSS + modul JS lokal,
// tanpa build step, tanpa request jaringan). Program ini menyalin app/ dan
// screenshots/ dari samping berkas ini ke direktori keluaran, lalu menulis
// dossier.json memakai pustaka make.fun yang divendor di vendor/.
//
// Di luar kontainer grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Guard kecil: jangan menulis dossier dari situs yang tidak lengkap.
if (!existsSync(join(here, 'app', 'index.html'))) {
  throw new Error('app/index.html tidak ditemukan — situs belum lengkap, penyerahan dibatalkan.');
}
if (!existsSync(join(here, 'screenshots'))) {
  throw new Error('screenshots/ tidak ditemukan — ambil tangkapan layar situs dulu.');
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Batas yang sama dengan yang dipakai scorer: teks dossier maks 160 KiB,
// maks 4 screenshot @ 256 KiB, app/ maks 993 entri dan 16 MiB.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

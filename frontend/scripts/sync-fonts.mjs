/**
 * Copia as fontes (licença SIL OFL 1.1) dos pacotes @fontsource para public/fonts.
 * As fontes são servidas pelo próprio site (sem Google Fonts/CDN de terceiros),
 * o que melhora desempenho, privacidade (LGPD) e permite preload.
 */
import { copyFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';

const out = path.resolve('public/fonts');
mkdirSync(out, { recursive: true });
const files = [
  ['@fontsource/anton/files/anton-latin-400-normal.woff2', 'anton-latin-400.woff2'],
  ['@fontsource-variable/geist/files/geist-latin-wght-normal.woff2', 'geist-latin-var.woff2'],
  ['@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2', 'geist-mono-latin-var.woff2'],
];
for (const [from, to] of files) {
  copyFileSync(path.resolve('node_modules', from), path.join(out, to));
  console.log('fonte:', to);
}

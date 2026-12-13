/*
 * A fonte de títulos (Anton) tem maiúsculas altas e entrelinha bem fechada (0,92).
 * Acentos sobem ~0,25em acima das maiúsculas e a cedilha desce ~0,3em: sem um
 * respiro extra, eles encostam (e somem) na linha vizinha.
 */
const MARK_ABOVE = /[À-ÆÈ-ÏÑ-ÖÙ-Ýà-æè-ïñ-öù-ý]/;
const MARK_BELOW = /[Çç]/;

/** Espaço extra (em) antes de uma linha de título, conforme os diacríticos dela e da linha anterior. */
export function displayLineGap(line: string, previous?: string): number {
  const above = MARK_ABOVE.test(line) ? 0.22 : 0;
  const below = previous && MARK_BELOW.test(previous) ? 0.28 : 0;
  return Math.max(above, below);
}

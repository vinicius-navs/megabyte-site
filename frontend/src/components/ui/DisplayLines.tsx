import { Fragment, type ReactNode } from 'react';
import { displayLineGap } from '@/utils/display-type';

/**
 * Linhas de um título em Anton, com respiro automático onde há acentos ou cedilha.
 * `end` é anexado à última linha (ex.: o ponto final na cor de destaque).
 * O espaço entre as linhas fica fora dos blocos para o texto ser lido corretamente
 * por leitores de tela e buscadores ("Por que escolher a MegaByte?").
 */
export function DisplayLines({ lines, end }: { lines: string[]; end?: ReactNode }) {
  return lines.map((line, index) => {
    const gap = index > 0 ? displayLineGap(line, lines[index - 1]) : 0;
    const last = index === lines.length - 1;
    return (
      <Fragment key={line}>
        <span className="block" style={gap ? { marginTop: `${gap}em` } : undefined}>
          {line}
          {last && end}
        </span>
        {!last && ' '}
      </Fragment>
    );
  });
}

/** Ponto final na cor de destaque, usado no fim dos títulos. */
export function AccentDot({ char = '.' }: { char?: string }) {
  return <span className="text-accent">{char}</span>;
}

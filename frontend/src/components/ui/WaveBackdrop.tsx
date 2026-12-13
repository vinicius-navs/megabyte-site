import { cn } from '@/utils/cn';

/**
 * Faixas orgânicas inspiradas no fundo da identidade visual da MegaByte.
 * Cor via currentColor (ex.: text-surface-3) para funcionar nos dois temas.
 */
export function WaveBackdrop({ className }: { className?: string }) {
  const bands = [
    'M-120 130 C 180 40, 380 270, 640 190 S 1010 40, 1320 170',
    'M-120 450 C 170 320, 370 560, 660 460 S 1000 300, 1320 420',
    'M190 -80 C 280 200, 110 390, 270 580 S 450 830, 360 940',
    'M-120 760 C 230 660, 440 860, 780 720 S 1110 610, 1320 720',
    'M990 -80 C 900 160, 1090 320, 1020 540 S 890 780, 1010 940',
  ];
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 1200 860"
      preserveAspectRatio="xMidYMid slice"
      className={cn('pointer-events-none absolute inset-0 h-full w-full', className)}
    >
      {bands.map((d) => (
        <path key={d} d={d} fill="none" stroke="currentColor" strokeWidth={84} strokeLinecap="round" />
      ))}
    </svg>
  );
}

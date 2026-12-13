import type { ServiceVisualKey } from '@/config/services';
import { cn } from '@/utils/cn';

/**
 * Ilustrações vetoriais próprias de cada serviço (traço fino, estilo "ficha técnica").
 * Usam currentColor, então se adaptam aos dois temas. As microinterações reagem ao
 * hover do card pai (classe `group/card`) e são desativadas com reduced-motion.
 */
const T = 'transition-[translate,scale,rotate,opacity,fill] duration-700 ease-[var(--ease-out-expo)]';
const S = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.25,
  vectorEffect: 'non-scaling-stroke',
} as const;

function Fan() {
  const blades = Array.from({ length: 7 }, (_, i) => {
    const a = (i * 360) / 7;
    const rad = (deg: number) => (deg * Math.PI) / 180;
    const p = (r: number, deg: number) =>
      `${(120 + r * Math.cos(rad(deg))).toFixed(1)} ${(75 + r * Math.sin(rad(deg))).toFixed(1)}`;
    return `M${p(13, a)} Q${p(36, a + 18)} ${p(45, a + 52)} L${p(43, a + 66)} Q${p(30, a + 40)} ${p(13, a + 34)}`;
  });
  return (
    <>
      <rect x="64" y="19" width="112" height="112" rx="12" {...S} />
      {[
        [75, 30],
        [165, 30],
        [75, 120],
        [165, 120],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3" {...S} />
      ))}
      <circle cx="120" cy="75" r="49" {...S} />
      <g
        className={cn(T, 'group-hover/card:rotate-[64deg]')}
        style={{ transformOrigin: '120px 75px', transformBox: 'view-box' }}
      >
        {blades.map((d) => (
          <path key={d} d={d} {...S} />
        ))}
      </g>
      <circle cx="120" cy="75" r="12" {...S} />
      <circle cx="120" cy="75" r="4" className="fill-accent" />
      {[57, 75, 93].map((y, i) => (
        <g key={y} className="opacity-60">
          <line x1={20 + i * 4} y1={y} x2="52" y2={y} {...S} strokeDasharray="3 4" />
          <path d={`M48 ${y - 3} L52 ${y} L48 ${y + 3}`} {...S} />
        </g>
      ))}
      {[57, 75, 93].map((y, i) => (
        <line
          key={`o${y}`}
          x1="188"
          y1={y}
          x2={218 - i * 4}
          y2={y}
          {...S}
          strokeDasharray="3 4"
          className="opacity-60"
        />
      ))}
    </>
  );
}

function Install() {
  return (
    <>
      <rect x="38" y="20" width="164" height="110" rx="6" {...S} />
      <line x1="38" y1="36" x2="202" y2="36" {...S} />
      {[48, 56, 64].map((cx) => (
        <circle key={cx} cx={cx} cy="28" r="2" {...S} />
      ))}
      <rect x="56" y="52" width="64" height="5" rx="2.5" className="fill-current opacity-70" />
      <rect x="56" y="63" width="104" height="4" rx="2" className="fill-current opacity-25" />
      <rect x="56" y="71" width="86" height="4" rx="2" className="fill-current opacity-25" />
      <rect x="56" y="92" width="128" height="7" rx="3.5" {...S} />
      <rect
        x="56"
        y="92"
        width="128"
        height="7"
        rx="3.5"
        className={cn(T, 'origin-left scale-x-[0.42] fill-accent group-hover/card:scale-x-100')}
        style={{ transformBox: 'fill-box' }}
      />
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={56 + i * 12}
          y="110"
          width="7"
          height="7"
          rx="1.5"
          {...(i < 2 ? { className: 'fill-current' } : S)}
        />
      ))}
      <text
        x="184"
        y="116"
        textAnchor="end"
        className="fill-current font-mono text-[8px] tracking-widest opacity-70"
      >
        SETUP
      </text>
    </>
  );
}

function Assembly() {
  return (
    <>
      <rect x="54" y="16" width="134" height="118" rx="4" {...S} />
      {[
        [62, 24],
        [180, 24],
        [62, 126],
        [180, 126],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.5" {...S} />
      ))}
      <rect x="92" y="34" width="38" height="38" rx="2" {...S} />
      <rect
        x="101"
        y="43"
        width="20"
        height="20"
        rx="1"
        className={cn(T, 'fill-current opacity-15 group-hover/card:fill-accent group-hover/card:opacity-100')}
      />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} className="opacity-50">
          <line x1={96 + i * 7.5} y1="30" x2={96 + i * 7.5} y2="26" {...S} />
          <line x1={96 + i * 7.5} y1="76" x2={96 + i * 7.5} y2="80" {...S} />
        </g>
      ))}
      {[146, 153, 160, 167].map((x) => (
        <rect key={x} x={x} y="30" width="3.5" height="52" rx="1" {...S} />
      ))}
      <rect x="66" y="100" width="96" height="5" rx="1" {...S} className="opacity-50" />
      <g
        className={cn(
          T,
          '-translate-x-4 -translate-y-5 group-hover/card:translate-x-0 group-hover/card:translate-y-0',
        )}
      >
        <rect x="66" y="88" width="104" height="22" rx="3" className="fill-bg" {...S} />
        <circle cx="96" cy="99" r="7" {...S} />
        <circle cx="132" cy="99" r="7" {...S} />
        <line x1="150" y1="94" x2="162" y2="94" {...S} />
        <line x1="150" y1="104" x2="162" y2="104" {...S} />
      </g>
    </>
  );
}

function Upgrade() {
  const heights = [22, 32, 44, 58, 76];
  return (
    <>
      <line x1="36" y1="126" x2="204" y2="126" {...S} />
      {heights.map((h, i) => (
        <rect key={i} x={46 + i * 26} y={126 - h} width="14" height={h} rx="1.5" {...S} />
      ))}
      <rect
        x="176"
        y="34"
        width="14"
        height="92"
        rx="1.5"
        className={cn(T, 'origin-bottom scale-y-[0.86] fill-accent group-hover/card:scale-y-100')}
        style={{ transformBox: 'fill-box' }}
      />
      <polyline
        points="53,98 79,88 105,76 131,62 157,44 183,22"
        {...S}
        strokeDasharray="3 4"
        className="opacity-60"
      />
      <path d="M176 22 L183 15 L190 22" {...S} className={cn(T, 'group-hover/card:-translate-y-1.5')} />
    </>
  );
}

function Pulse() {
  return (
    <>
      {[40, 75, 110].map((y) => (
        <line key={y} x1="20" y1={y} x2="220" y2={y} {...S} strokeDasharray="1 5" className="opacity-50" />
      ))}
      {[50, 90, 130, 170, 210].map((x) => (
        <line key={x} x1={x} y1="24" x2={x} y2="126" {...S} strokeDasharray="1 5" className="opacity-40" />
      ))}
      <path d="M20 75 H78 L88 62 L98 96 L112 34 L126 108 L136 75 H220" {...S} strokeWidth={1.6} />
      <circle cx="112" cy="34" r="3.5" className="fill-accent" />
      <g className={cn(T, 'group-hover/card:translate-x-[150px]')} style={{ transitionDuration: '1100ms' }}>
        <line
          x1="44"
          y1="20"
          x2="44"
          y2="130"
          className="stroke-accent"
          strokeWidth={1.25}
          vectorEffect="non-scaling-stroke"
        />
        <rect x="38" y="16" width="12" height="4" rx="1" className="fill-accent" />
      </g>
    </>
  );
}

function Nodes() {
  const nodes = [
    { x: 46, y: 34, l: 'CPU' },
    { x: 194, y: 34, l: 'GPU' },
    { x: 32, y: 100, l: 'RAM' },
    { x: 208, y: 100, l: 'SSD' },
    { x: 120, y: 132, l: 'PSU' },
  ];
  return (
    <>
      {nodes.map((n) => (
        <line
          key={`l${n.l}`}
          x1="120"
          y1="72"
          x2={n.x}
          y2={n.y}
          {...S}
          strokeDasharray="3 4"
          className={cn(T, 'opacity-60 group-hover/card:opacity-100')}
        />
      ))}
      {nodes.map((n) => (
        <g key={n.l}>
          <rect x={n.x - 18} y={n.y - 10} width="36" height="20" rx="3" className="fill-bg" {...S} />
          <text
            x={n.x}
            y={n.y + 3}
            textAnchor="middle"
            className="fill-current font-mono text-[8px] tracking-widest"
          >
            {n.l}
          </text>
        </g>
      ))}
      <circle cx="120" cy="72" r="17" className="fill-bg" {...S} />
      <circle
        cx="120"
        cy="72"
        r="11"
        className={cn(T, 'fill-current opacity-15 group-hover/card:fill-accent group-hover/card:opacity-100')}
      />
      <path d="M114.5 72.5 L118.5 76.5 L126 68.5" {...S} strokeWidth={1.6} className="text-fg" />
    </>
  );
}

const VISUALS: Record<ServiceVisualKey, () => React.JSX.Element> = {
  fan: Fan,
  install: Install,
  assembly: Assembly,
  upgrade: Upgrade,
  pulse: Pulse,
  nodes: Nodes,
};

export function ServiceVisual({ visual, className }: { visual: ServiceVisualKey; className?: string }) {
  const Visual = VISUALS[visual];
  return (
    <svg
      viewBox="0 0 240 150"
      aria-hidden
      focusable="false"
      className={cn('h-full w-full overflow-visible', className)}
    >
      <Visual />
    </svg>
  );
}

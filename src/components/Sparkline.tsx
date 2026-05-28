import React from 'react';

type Tone = 'mint' | 'blue' | 'purple' | 'danger';

type Props = {
  values: number[];
  height?: number;
  tone?: Tone;
};

function toneStops(tone: Tone) {
  switch (tone) {
    case 'blue':
      return { a: 'rgba(0,123,255,0.95)', b: 'rgba(64,224,208,0.65)' };
    case 'purple':
      return { a: 'rgba(123,31,162,0.95)', b: 'rgba(0,123,255,0.55)' };
    case 'danger':
      return { a: 'rgba(255,82,82,0.95)', b: 'rgba(255,102,0,0.55)' };
    default:
      return { a: 'rgba(0,201,255,0.95)', b: 'rgba(146,254,157,0.90)' };
  }
}

export function Sparkline({ values, height = 34, tone = 'mint' }: Props) {
  const w = 160;
  const h = height;
  const pad = 3;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(1e-6, max - min);

  const pts = values.map((v, i) => {
    const x = pad + (i * (w - pad * 2)) / Math.max(1, values.length - 1);
    const y = pad + (1 - (v - min) / span) * (h - pad * 2);
    return { x, y };
  });

  const d = pts
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`)
    .join(' ');

  const area = `${d} L ${pts[pts.length - 1].x.toFixed(2)} ${(h - pad).toFixed(2)} L ${pts[0].x.toFixed(2)} ${(h - pad).toFixed(2)} Z`;
  const stops = toneStops(tone);
  const gid = React.useId().replace(/:/g, '');

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" aria-hidden="true">
      <defs>
        <linearGradient id={`g-${gid}`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={stops.a} />
          <stop offset="1" stopColor={stops.b} />
        </linearGradient>
        <linearGradient id={`ga-${gid}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={stops.a} stopOpacity="0.28" />
          <stop offset="1" stopColor={stops.b} stopOpacity="0.02" />
        </linearGradient>
      </defs>

      <path d={area} fill={`url(#ga-${gid})`} />
      <path d={d} fill="none" stroke={`url(#g-${gid})`} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}


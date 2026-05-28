import React from 'react';

type Props = {
  value: number; // 0..1
};

function clamp01(v: number) {
  return Math.min(1, Math.max(0, v));
}

export function RadialGauge({ value }: Props) {
  const v = clamp01(value);
  const size = 42;
  const r = 16;
  const cx = size / 2;
  const cy = size / 2;
  const c = 2 * Math.PI * r;
  const dash = v * c;
  const gap = c - dash;
  const gid = React.useId().replace(/:/g, '');

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <defs>
        <linearGradient id={`rg-${gid}`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="rgba(0,201,255,0.95)" />
          <stop offset="1" stopColor="rgba(146,254,157,0.95)" />
        </linearGradient>
      </defs>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth="5" />
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke={`url(#rg-${gid})`}
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray={`${dash} ${gap}`}
        transform={`rotate(-90 ${cx} ${cy})`}
      />
    </svg>
  );
}


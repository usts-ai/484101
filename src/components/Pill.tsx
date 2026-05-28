import React from 'react';

type Tone = 'brand' | 'neutral' | 'success' | 'warning' | 'danger';

type Props = {
  label: string;
  tone?: Tone;
  onClick?: () => void;
};

function toneClasses(tone: Tone) {
  switch (tone) {
    case 'brand':
      return 'border-white/15 bg-[linear-gradient(90deg,rgba(0,201,255,0.22),rgba(146,254,157,0.18))] text-white/90';
    case 'success':
      return 'border-white/15 bg-[linear-gradient(90deg,rgba(76,175,80,0.22),rgba(64,224,208,0.14))] text-white/90';
    case 'warning':
      return 'border-white/15 bg-[linear-gradient(90deg,rgba(255,102,0,0.22),rgba(255,82,82,0.10))] text-white/90';
    case 'danger':
      return 'border-white/15 bg-[linear-gradient(90deg,rgba(255,82,82,0.24),rgba(123,31,162,0.12))] text-white/90';
    default:
      return 'border-white/10 bg-white/[0.03] text-white/75 hover:bg-white/[0.06]';
  }
}

export function Pill({ label, tone = 'neutral', onClick }: Props) {
  const clickable = typeof onClick === 'function';
  const Tag: any = clickable ? 'button' : 'span';
  return (
    <Tag
      type={clickable ? 'button' : undefined}
      onClick={onClick}
      className={[
        'inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold',
        'backdrop-blur-md transition-colors',
        clickable ? 'cursor-pointer active:scale-[0.99]' : 'cursor-default',
        toneClasses(tone),
      ].join(' ')}
    >
      {label}
    </Tag>
  );
}


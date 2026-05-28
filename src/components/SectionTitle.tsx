import React from 'react';

type Props = {
  kicker: string;
  title: string;
  subtitle: string;
};

export function SectionTitle({ kicker, title, subtitle }: Props) {
  return (
    <div>
      <div className="text-xs font-semibold tracking-[0.18em] text-white/55">{kicker.toUpperCase()}</div>
      <div className="mt-2 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">{title}</div>
      <div className="mt-2 max-w-2xl text-pretty text-sm leading-relaxed text-white/70 sm:text-base">{subtitle}</div>
    </div>
  );
}


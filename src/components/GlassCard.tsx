import React from 'react';

type Props = React.PropsWithChildren<{
  className?: string;
}>;

export function GlassCard({ className, children }: Props) {
  return (
    <div
      className={[
        'rounded-3xl border border-white/10 bg-white/[0.03] shadow-[0_18px_60px_-28px_rgba(0,0,0,0.75)] backdrop-blur-xl',
        className ?? '',
      ].join(' ')}
    >
      {children}
    </div>
  );
}


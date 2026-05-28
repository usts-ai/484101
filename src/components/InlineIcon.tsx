import React from 'react';

type Name = 'spark' | 'wifi' | 'wifiOff' | 'shuffle' | 'layers' | 'shield' | 'mail' | 'scan';

type Props = {
  name: Name;
  className?: string;
};

export function InlineIcon({ name, className }: Props) {
  const cls = ['h-4 w-4', className ?? ''].join(' ');
  const common = { className: cls, fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

  switch (name) {
    case 'spark':
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M12 2l1.2 6.2L20 10l-6.8 1.8L12 18l-1.2-6.2L4 10l6.8-1.8L12 2z" />
          <path d="M20 14l.6 3.2L24 18l-3.4.8L20 22l-.6-3.2L16 18l3.4-.8L20 14z" />
        </svg>
      );
    case 'wifi':
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M5 9.5a11 11 0 0 1 14 0" />
          <path d="M8.5 13a6 6 0 0 1 7 0" />
          <path d="M11.6 16.1a2.2 2.2 0 0 1 .8-.1c.3 0 .6 0 .9.1" />
          <path d="M12 19.2h0" />
        </svg>
      );
    case 'wifiOff':
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M3 3l18 18" />
          <path d="M5 9.5a11 11 0 0 1 12.2-1.1" />
          <path d="M8.5 13a6 6 0 0 1 5.9-.4" />
          <path d="M11.8 16.1c.2-.1.5-.1.8-.1" />
          <path d="M12 19.2h0" />
        </svg>
      );
    case 'shuffle':
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M16 3h5v5" />
          <path d="M4 20l6-6" />
          <path d="M10 10l4 4" />
          <path d="M21 8c-4 0-6 2-8 4s-4 4-8 4" />
          <path d="M16 21h5v-5" />
        </svg>
      );
    case 'layers':
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M12 3l9 5-9 5-9-5 9-5z" />
          <path d="M21 12l-9 5-9-5" />
          <path d="M21 16l-9 5-9-5" />
        </svg>
      );
    case 'shield':
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M12 2l8 4v7c0 5-3.5 9-8 9s-8-4-8-9V6l8-4z" />
          <path d="M9.5 12.5l1.8 1.8 3.8-4.1" />
        </svg>
      );
    case 'mail':
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M4 6h16v12H4z" />
          <path d="M4 7l8 6 8-6" />
        </svg>
      );
    case 'scan':
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M7 3H5a2 2 0 0 0-2 2v2" />
          <path d="M17 3h2a2 2 0 0 1 2 2v2" />
          <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
          <path d="M17 21h2a2 2 0 0 0 2-2v-2" />
          <path d="M7 12h10" />
        </svg>
      );
    default:
      return null;
  }
}


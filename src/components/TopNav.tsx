import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Pill } from './Pill';
import { InlineIcon } from './InlineIcon';

type TabKey = 'chantiers' | 'checklists' | 'admin';

type Props = {
  tab: TabKey;
  onTabChange: (t: TabKey) => void;
  badge: { label: string; tone: 'success' | 'warning' };
  offlineSimule: boolean;
  onToggleOffline: () => void;
};

function useReducedMotionFlag() {
  return useMemo(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
  }, []);
}

export function TopNav({ tab, onTabChange, badge, offlineSimule, onToggleOffline }: Props) {
  const reducedMotion = useReducedMotionFlag();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="sticky top-0 z-50">
      <motion.div
        className={[
          'mx-auto w-full max-w-6xl px-4 pt-4 sm:px-6',
          scrolled ? 'pb-3' : 'pb-4',
        ].join(' ')}
        initial={reducedMotion ? undefined : { opacity: 0, y: -10 }}
        animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className={[
            'relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl',
            'shadow-[0_18px_60px_-28px_rgba(0,0,0,0.75)]',
            scrolled ? 'bg-white/[0.05]' : '',
          ].join(' ')}
        >
          <div className="absolute inset-0 opacity-[0.28] [background-image:radial-gradient(600px_80px_at_20%_0%,rgba(64,224,208,0.22),transparent_60%),radial-gradient(600px_80px_at_80%_0%,rgba(0,123,255,0.22),transparent_60%)]" />
          <div className="relative flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:justify-between sm:p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/[0.04]">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 20V7l8-4 8 4v13" />
                    <path d="M8 20v-7h8v7" />
                    <path d="M12 9h0" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-semibold tracking-tight">QualiBois</div>
                  <div className="text-[11px] text-white/60">Démo visuelle — contrôle qualité chantier</div>
                </div>
              </div>

              <div className="flex items-center gap-2 sm:hidden">
                <Pill tone={badge.tone} label={badge.label} />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <motion.button
                type="button"
                className={[
                  'relative inline-flex items-center gap-2 rounded-2xl border px-3 py-2 text-xs font-semibold',
                  'transition-colors',
                  tab === 'chantiers' ? 'border-white/20 bg-white/[0.06] text-white' : 'border-white/10 bg-white/[0.03] text-white/75 hover:bg-white/[0.05]',
                ].join(' ')}
                whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                onClick={() => onTabChange('chantiers')}
              >
                <span className="hidden sm:inline">Chantiers</span>
                <span className="sm:hidden">Chantiers</span>
                {tab === 'chantiers' ? (
                  <motion.span className="absolute inset-x-3 -bottom-[9px] h-[2px] rounded-full bg-[linear-gradient(90deg,#00C9FF,#92FE9D)]" layoutId="nav-underline" />
                ) : null}
              </motion.button>

              <motion.button
                type="button"
                className={[
                  'relative inline-flex items-center gap-2 rounded-2xl border px-3 py-2 text-xs font-semibold',
                  'transition-colors',
                  tab === 'checklists' ? 'border-white/20 bg-white/[0.06] text-white' : 'border-white/10 bg-white/[0.03] text-white/75 hover:bg-white/[0.05]',
                ].join(' ')}
                whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                onClick={() => onTabChange('checklists')}
              >
                <span>Check-lists</span>
                {tab === 'checklists' ? (
                  <motion.span className="absolute inset-x-3 -bottom-[9px] h-[2px] rounded-full bg-[linear-gradient(90deg,#00C9FF,#92FE9D)]" layoutId="nav-underline" />
                ) : null}
              </motion.button>

              <motion.button
                type="button"
                className={[
                  'relative inline-flex items-center gap-2 rounded-2xl border px-3 py-2 text-xs font-semibold',
                  'transition-colors',
                  tab === 'admin' ? 'border-white/20 bg-white/[0.06] text-white' : 'border-white/10 bg-white/[0.03] text-white/75 hover:bg-white/[0.05]',
                ].join(' ')}
                whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                onClick={() => onTabChange('admin')}
              >
                <span>Admin</span>
                {tab === 'admin' ? (
                  <motion.span className="absolute inset-x-3 -bottom-[9px] h-[2px] rounded-full bg-[linear-gradient(90deg,#00C9FF,#92FE9D)]" layoutId="nav-underline" />
                ) : null}
              </motion.button>

              <div className="hidden items-center gap-2 sm:flex">
                <Pill tone={badge.tone} label={badge.label} />
              </div>

              <motion.button
                type="button"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-white/85 hover:bg-white/[0.07]"
                whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                onClick={onToggleOffline}
              >
                <InlineIcon name={offlineSimule ? 'wifiOff' : 'wifi'} />
                <span className="hidden sm:inline">{offlineSimule ? 'Hors-ligne' : 'En ligne'}</span>
                <span className="sm:hidden">{offlineSimule ? 'Offline' : 'Online'}</span>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}


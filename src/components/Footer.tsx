import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from './GlassCard';
import { InlineIcon } from './InlineIcon';

function useReducedMotionFlag() {
  if (typeof window === 'undefined') return true;
  return window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
}

type Link = { label: string; hint: string };

const links: { title: string; items: Link[] }[] = [
  {
    title: 'Produit',
    items: [
      { label: 'Tableau de bord', hint: 'Vue chantiers & priorités' },
      { label: 'Check-lists', hint: 'Modèles & validations' },
      { label: 'Mode hors-ligne', hint: 'Cache & reprise' },
    ],
  },
  {
    title: 'Ressources',
    items: [
      { label: 'Guides terrain', hint: 'Bonnes pratiques' },
      { label: 'Modèles qualité', hint: 'Standardisation' },
      { label: 'Journal d’audit', hint: 'Traçabilité' },
    ],
  },
  {
    title: 'Légal',
    items: [
      { label: 'Mentions légales', hint: 'Démo' },
      { label: 'Confidentialité', hint: 'Démo' },
      { label: 'Cookies', hint: 'Démo' },
    ],
  },
];

const socials = [
  { label: 'LinkedIn', key: 'in' },
  { label: 'X', key: 'x' },
  { label: 'GitHub', key: 'gh' },
];

export function Footer() {
  const reducedMotion = useReducedMotionFlag();

  return (
    <footer className="mx-auto w-full max-w-6xl px-4 pb-10 sm:px-6">
      <GlassCard className="overflow-hidden">
        <div className="relative">
          <div className="absolute inset-0 opacity-[0.35] [background-image:radial-gradient(800px_120px_at_20%_0%,rgba(64,224,208,0.18),transparent_60%),radial-gradient(800px_120px_at_80%_0%,rgba(0,123,255,0.18),transparent_60%)]" />

          <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.04]">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 20V7l8-4 8 4v13" />
                    <path d="M8 20v-7h8v7" />
                    <path d="M12 9h0" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-semibold">QualiBois</div>
                  <div className="mt-1 text-xs text-white/60">Prototype frontend — expérience immersive</div>
                </div>
              </div>

              <div className="mt-4 text-sm leading-relaxed text-white/75">
                Une démo orientée terrain: vitesse de lecture, priorisation, et transitions fluides — pensée pour le téléphone.
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                {socials.map((s) => (
                  <motion.button
                    key={s.key}
                    type="button"
                    className="group inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-semibold text-white/80 hover:bg-white/[0.06]"
                    whileHover={reducedMotion ? undefined : { y: -2 }}
                    whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                  >
                    <span className="relative grid h-6 w-6 place-items-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.04]">
                      <span className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100 [background-image:linear-gradient(90deg,rgba(0,201,255,0.25),rgba(146,254,157,0.18))]" />
                      <span className="relative text-[11px]">{s.label.slice(0, 1)}</span>
                    </span>
                    {s.label}
                    <span className="opacity-60 transition-transform group-hover:translate-x-0.5">→</span>
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
              {links.map((col) => (
                <div key={col.title}>
                  <div className="text-xs font-semibold tracking-[0.18em] text-white/55">{col.title.toUpperCase()}</div>
                  <div className="mt-3 grid gap-2">
                    {col.items.map((it) => (
                      <motion.button
                        key={it.label}
                        type="button"
                        className="group w-full text-left"
                        whileHover={reducedMotion ? undefined : { x: 3 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                      >
                        <div className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 group-hover:text-white">
                          <span>{it.label}</span>
                          <span className="text-white/45 transition-transform group-hover:translate-x-0.5">→</span>
                        </div>
                        <div className="mt-0.5 text-xs text-white/55">{it.hint}</div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative border-t border-white/10 px-6 py-5 sm:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-xs text-white/60">© {new Date().getFullYear()} QualiBois — démonstration visuelle, données mockées.</div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-white/65">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1">
                  <InlineIcon name="shield" />
                  Accès par rôles (mock)
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1">
                  <InlineIcon name="layers" />
                  Cache hors-ligne
                </span>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </footer>
  );
}


import React, { useMemo, useState } from 'react';
import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion';
import { TopNav } from '../components/TopNav';
import { Footer } from '../components/Footer';
import { GlassCard } from '../components/GlassCard';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { Sparkline } from '../components/Sparkline';
import { RadialGauge } from '../components/RadialGauge';
import { SectionTitle } from '../components/SectionTitle';
import { Pill } from '../components/Pill';
import { InlineIcon } from '../components/InlineIcon';

type TabKey = 'chantiers' | 'checklists' | 'admin';

type Chantier = {
  id: string;
  nom: string;
  client: string;
  ville: string;
  date: string;
  progression: number;
  mursTotal: number;
  mursValides: number;
  risque: 'faible' | 'moyen' | 'élevé';
};

type ChecklistModele = {
  id: string;
  nom: string;
  version: string;
  sections: number;
  items: number;
  usageHebdo: number;
};

type UserAdmin = {
  id: string;
  nom: string;
  role: 'Contrôle' | 'Chef de chantier' | 'Administration';
  statut: 'Actif' | 'Invité' | 'Suspendu';
  verifieEmail: boolean;
};

const palette = {
  ink: '#0B1220',
  slate: '#0F1B31',
  blue: '#007BFF',
  purple: '#7B1FA2',
  mint: '#40E0D0',
  good: '#4CAF50',
  warn: '#FF6600',
  danger: '#FF5252',
};

const heroImages = [
  {
    src: 'https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?auto=format&fit=crop&w=1600&q=80',
    alt: 'Atelier de préfabrication bois',
  },
  {
    src: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80',
    alt: 'Chantier moderne',
  },
  {
    src: 'https://images.unsplash.com/photo-1581091870627-3af6df7f0c16?auto=format&fit=crop&w=1600&q=80',
    alt: 'Contrôle sur tablette sur site',
  },
];

function clamp01(v: number) {
  return Math.min(1, Math.max(0, v));
}

function riskLabel(r: Chantier['risque']) {
  if (r === 'faible') return 'Risque faible';
  if (r === 'moyen') return 'Risque moyen';
  return 'Risque élevé';
}

function riskTone(r: Chantier['risque']) {
  if (r === 'faible') return 'success';
  if (r === 'moyen') return 'warning';
  return 'danger';
}

export function Dashboard() {
  const [tab, setTab] = useState<TabKey>('chantiers');
  const [selectedChantierId, setSelectedChantierId] = useState<string>('c-02');
  const [offlineSimule, setOfflineSimule] = useState<boolean>(false);

  const chantiers: Chantier[] = useMemo(
    () => [
      {
        id: 'c-01',
        nom: 'Résidence Épicéa',
        client: 'Groupe Arborescence',
        ville: 'Annecy',
        date: 'Jeu. 28 mai',
        progression: 0.78,
        mursTotal: 64,
        mursValides: 52,
        risque: 'moyen',
      },
      {
        id: 'c-02',
        nom: 'Campus Mélèze',
        client: 'Bois & Ville',
        ville: 'Nantes',
        date: 'Aujourd’hui',
        progression: 0.56,
        mursTotal: 48,
        mursValides: 29,
        risque: 'élevé',
      },
      {
        id: 'c-03',
        nom: 'Maison-atelier Aulne',
        client: 'Atelier Nord',
        ville: 'Lille',
        date: 'Mar. 26 mai',
        progression: 0.91,
        mursTotal: 22,
        mursValides: 20,
        risque: 'faible',
      },
    ],
    []
  );

  const checklists: ChecklistModele[] = useMemo(
    () => [
      { id: 'm-01', nom: 'Mur ossature bois — réception', version: 'v2.4', sections: 5, items: 28, usageHebdo: 74 },
      { id: 'm-02', nom: 'Pare-vapeur & étanchéité', version: 'v1.9', sections: 4, items: 21, usageHebdo: 52 },
      { id: 'm-03', nom: 'Pose menuiseries — contrôle', version: 'v3.1', sections: 6, items: 34, usageHebdo: 39 },
    ],
    []
  );

  const users: UserAdmin[] = useMemo(
    () => [
      { id: 'u-01', nom: 'Camille Morel', role: 'Contrôle', statut: 'Actif', verifieEmail: true },
      { id: 'u-02', nom: 'Yanis Dubreuil', role: 'Chef de chantier', statut: 'Actif', verifieEmail: true },
      { id: 'u-03', nom: 'Lina Bernard', role: 'Administration', statut: 'Invité', verifieEmail: false },
      { id: 'u-04', nom: 'Hugo Martin', role: 'Contrôle', statut: 'Suspendu', verifieEmail: true },
    ],
    []
  );

  const selectedChantier = useMemo(
    () => chantiers.find((c) => c.id === selectedChantierId) ?? chantiers[0],
    [chantiers, selectedChantierId]
  );

  const { scrollYProgress } = useScroll();
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const glowX = useMotionValue(0);
  const glowY = useMotionValue(0);
  const glowXSpring = useSpring(glowX, { stiffness: 120, damping: 18 });
  const glowYSpring = useSpring(glowY, { stiffness: 120, damping: 18 });

  const reducedMotion = useMemo(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
  }, []);

  const [activeHero, setActiveHero] = useState<number>(0);
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (reducedMotion) return;
    const idx = Math.floor(clamp01(v) * heroImages.length);
    setActiveHero(Math.min(heroImages.length - 1, Math.max(0, idx)));
  });

  const headerBadge = offlineSimule
    ? { label: 'Mode hors-ligne (cache)', tone: 'warning' as const }
    : { label: 'Connecté (sync prête)', tone: 'success' as const };

  const heroBg = heroImages[activeHero];

  const kpi = useMemo(() => {
    const totalMurs = chantiers.reduce((acc, c) => acc + c.mursTotal, 0);
    const totalValides = chantiers.reduce((acc, c) => acc + c.mursValides, 0);
    const taux = totalMurs === 0 ? 0 : totalValides / totalMurs;
    return {
      totalChantiers: chantiers.length,
      totalMurs,
      totalValides,
      taux,
      latenceSyncMs: offlineSimule ? 0 : 120,
    };
  }, [chantiers, offlineSimule]);

  const onPointerMove: React.PointerEventHandler<HTMLDivElement> = (e) => {
    const r = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    glowX.set(x);
    glowY.set(y);
  };

  return (
    <div
      className="min-h-screen bg-[#070A12] text-white selection:bg-[#40E0D0]/30 selection:text-white"
      onPointerMove={onPointerMove}
      style={
        {
          ['--ink' as any]: palette.ink,
          ['--slate' as any]: palette.slate,
          ['--blue' as any]: palette.blue,
          ['--purple' as any]: palette.purple,
          ['--mint' as any]: palette.mint,
          ['--good' as any]: palette.good,
          ['--warn' as any]: palette.warn,
          ['--danger' as any]: palette.danger,
        } as React.CSSProperties
      }
    >
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <motion.div
          className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle at 30% 30%, rgba(0,123,255,0.55), rgba(123,31,162,0.22), rgba(64,224,208,0.10), transparent 70%)',
            transform: 'translateZ(0)',
            x: useTransform(glowXSpring, [0, 1], [-80, 120]),
            y: useTransform(glowYSpring, [0, 1], [-40, 160]),
            opacity: 0.95,
          }}
        />
        <motion.div
          className="absolute -right-60 top-40 h-[600px] w-[600px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle at 30% 30%, rgba(64,224,208,0.40), rgba(0,123,255,0.18), rgba(255,102,0,0.08), transparent 68%)',
            y: useTransform(glowYSpring, [0, 1], [80, -80]),
            opacity: 0.85,
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(1100px_700px_at_20%_10%,rgba(255,255,255,0.06),transparent_60%),radial-gradient(900px_600px_at_80%_20%,rgba(255,255,255,0.04),transparent_55%)]" />
        <div className="absolute inset-0 opacity-[0.18] [background-image:linear-gradient(to_right,rgba(255,255,255,0.16)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.16)_1px,transparent_1px)] [background-size:64px_64px]" />
      </div>

      <TopNav
        tab={tab}
        onTabChange={setTab}
        badge={headerBadge}
        offlineSimule={offlineSimule}
        onToggleOffline={() => setOfflineSimule((v) => !v)}
      />

      <main className="mx-auto w-full max-w-6xl px-4 pb-14 pt-6 sm:px-6">
        <section className="relative">
          <motion.div
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]"
            initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
            animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute inset-0">
              <motion.img
                src={heroBg.src}
                alt={heroBg.alt}
                className="h-full w-full object-cover opacity-[0.38]"
                style={reducedMotion ? undefined : { y: parallaxY }}
                draggable={false}
              />
              <div className="absolute inset-0 bg-[radial-gradient(900px_420px_at_30%_20%,rgba(0,123,255,0.35),transparent_60%),radial-gradient(800px_420px_at_70%_10%,rgba(64,224,208,0.28),transparent_62%),linear-gradient(to_bottom,rgba(7,10,18,0.20),rgba(7,10,18,0.85))]" />
            </div>

            <div className="relative grid gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <Pill tone="brand" label="Contrôle qualité • préfabrication bois" />
                  <Pill tone={headerBadge.tone} label={headerBadge.label} />
                  <Pill tone="neutral" label="Mock — zéro backend" />
                </div>

                <motion.h1
                  className="mt-5 text-balance text-3xl font-semibold tracking-tight sm:text-4xl"
                  initial={reducedMotion ? undefined : { opacity: 0, y: 10 }}
                  animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ delay: 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  Une interface qui transforme chaque mur en preuve, chaque check-list en confiance.
                </motion.h1>

                <motion.p
                  className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-white/80 sm:text-base"
                  initial={reducedMotion ? undefined : { opacity: 0, y: 10 }}
                  animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ delay: 0.14, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  Tableaux de bord, validation guidée, modèles de check-lists, et un cache hors-ligne pour garder le rythme même
                  quand le réseau disparaît.
                </motion.p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <motion.button
                    type="button"
                    className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-[linear-gradient(90deg,#00C9FF,#92FE9D)] px-4 py-3 text-sm font-semibold text-[#071012] shadow-[0_18px_40px_-18px_rgba(64,224,208,0.55)] transition-transform active:scale-[0.98] sm:px-5"
                    whileHover={reducedMotion ? undefined : { y: -2 }}
                    whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                    onClick={() => setTab('chantiers')}
                  >
                    <InlineIcon name="spark" />
                    Passer en mode chantier
                    <span className="ml-1 inline-block transition-transform group-hover:translate-x-0.5">→</span>
                  </motion.button>

                  <motion.button
                    type="button"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-white/90 backdrop-blur-md transition-colors hover:bg-white/[0.07] active:scale-[0.98] sm:px-5"
                    whileHover={reducedMotion ? undefined : { y: -2 }}
                    whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                    onClick={() => setOfflineSimule((v) => !v)}
                  >
                    <InlineIcon name={offlineSimule ? 'wifiOff' : 'wifi'} />
                    {offlineSimule ? 'Repasser en ligne' : 'Simuler hors-ligne'}
                  </motion.button>
                </div>

                <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <GlassCard className="p-4">
                    <div className="text-xs text-white/60">Chantiers actifs</div>
                    <div className="mt-1 text-2xl font-semibold">
                      <AnimatedNumber value={kpi.totalChantiers} />
                    </div>
                    <div className="mt-2 text-[11px] text-white/55">Vue globale, priorités visibles</div>
                  </GlassCard>
                  <GlassCard className="p-4">
                    <div className="text-xs text-white/60">Murs validés</div>
                    <div className="mt-1 text-2xl font-semibold">
                      <AnimatedNumber value={kpi.totalValides} /> <span className="text-sm text-white/50">/ {kpi.totalMurs}</span>
                    </div>
                    <div className="mt-2">
                      <Sparkline
                        values={[28, 29, 31, 33, 34, 36, 38, 39, 41, 43, 45, 47]}
                        tone="mint"
                      />
                    </div>
                  </GlassCard>
                  <GlassCard className="p-4">
                    <div className="text-xs text-white/60">Taux conformité</div>
                    <div className="mt-1 flex items-center gap-3">
                      <div className="text-2xl font-semibold">
                        <AnimatedNumber value={Math.round(kpi.taux * 100)} />%
                      </div>
                      <RadialGauge value={kpi.taux} />
                    </div>
                    <div className="mt-2 text-[11px] text-white/55">Mesuré sur l’ensemble des contrôles</div>
                  </GlassCard>
                  <GlassCard className="p-4">
                    <div className="text-xs text-white/60">Latence sync</div>
                    <div className="mt-1 text-2xl font-semibold">
                      <AnimatedNumber value={kpi.latenceSyncMs} />
                      <span className="ml-1 text-sm text-white/55">ms</span>
                    </div>
                    <div className="mt-2 text-[11px] text-white/55">{offlineSimule ? 'Cache prioritaire, sync différée' : 'Sync “quasi temps réel”'}</div>
                  </GlassCard>
                </div>
              </div>

              <div className="lg:col-span-5">
                <GlassCard className="h-full p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold">Priorité du moment</div>
                      <div className="mt-1 text-xs text-white/60">Focus sur les murs en risque élevé</div>
                    </div>
                    <Pill tone="danger" label="Attention" />
                  </div>

                  <div className="mt-5 grid gap-3">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="text-sm font-semibold">Anomalies détectées</div>
                        <div className="text-xs text-white/60">sur 24h</div>
                      </div>
                      <div className="mt-2 flex items-end justify-between gap-3">
                        <div className="text-3xl font-semibold text-white">
                          <AnimatedNumber value={offlineSimule ? 3 : 7} />
                        </div>
                        <div className="w-32">
                          <Sparkline
                            values={offlineSimule ? [2, 2, 3, 3, 2, 3, 3, 3, 2, 3, 3, 3] : [4, 5, 4, 6, 7, 6, 8, 9, 8, 7, 8, 7]}
                            tone="danger"
                          />
                        </div>
                      </div>
                      <div className="mt-2 text-[11px] text-white/55">Étiquette auto: étanchéité, menuiseries, pare-vapeur</div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="text-sm font-semibold">Prochaine action</div>
                        <Pill tone="brand" label="Guidée" />
                      </div>
                      <div className="mt-2 text-sm text-white/80">
                        Ouvrir la check-list “Pare-vapeur & étanchéité” sur <span className="font-semibold">Campus Mélèze</span>, mur <span className="font-semibold">M-17</span>.
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <Pill tone="neutral" label="Photo" />
                        <Pill tone="neutral" label="Mesure" />
                        <Pill tone="neutral" label="Validation" />
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="text-sm font-semibold">Sécurité & accès</div>
                        <Pill tone="success" label="JWT (mock)" />
                      </div>
                      <div className="mt-2 text-xs text-white/65">
                        Vérification email, rôles, et traçabilité — démonstration visuelle uniquement.
                      </div>
                      <div className="mt-3 flex items-center gap-2 text-xs text-white/70">
                        <span className="inline-flex h-2 w-2 rounded-full bg-[#40E0D0]" />
                        Sessions chiffrées • jetons rotatifs • accès conditionnel
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </div>
            </div>
          </motion.div>
        </section>

        <section className="mt-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionTitle
              kicker="Navigation fluide"
              title="Vos sections se réorganisent selon l’action"
              subtitle="Une seule page, trois modes, transitions et micro-interactions — le tout 100% mock."
            />

            <div className="flex flex-wrap gap-2">
              <Pill
                tone={tab === 'chantiers' ? 'brand' : 'neutral'}
                label="Chantiers"
                onClick={() => setTab('chantiers')}
              />
              <Pill
                tone={tab === 'checklists' ? 'brand' : 'neutral'}
                label="Check-lists"
                onClick={() => setTab('checklists')}
              />
              <Pill tone={tab === 'admin' ? 'brand' : 'neutral'} label="Administration" onClick={() => setTab('admin')} />
            </div>
          </div>

          <motion.div
            className="mt-6"
            layout
            transition={{ type: 'spring', stiffness: 220, damping: 26 }}
          >
            {tab === 'chantiers' ? (
              <motion.div
                key="tab-chantiers"
                initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
                animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: 14 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-4 lg:grid-cols-12"
              >
                <GlassCard className="lg:col-span-7">
                  <div className="flex items-center justify-between gap-3 border-b border-white/10 p-5">
                    <div>
                      <div className="text-sm font-semibold">Chantiers</div>
                      <div className="mt-1 text-xs text-white/60">Sélectionnez pour afficher la priorisation et la progression</div>
                    </div>
                    <motion.button
                      type="button"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-white/85 hover:bg-white/[0.07]"
                      whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                      onClick={() => {
                        const next = selectedChantierId === 'c-01' ? 'c-02' : selectedChantierId === 'c-02' ? 'c-03' : 'c-01';
                        setSelectedChantierId(next);
                      }}
                    >
                      <InlineIcon name="shuffle" />
                      Prioriser
                    </motion.button>
                  </div>

                  <div className="p-5">
                    <div className="grid gap-3">
                      {chantiers.map((c) => {
                        const isActive = c.id === selectedChantierId;
                        const pct = Math.round(c.progression * 100);
                        return (
                          <motion.button
                            key={c.id}
                            type="button"
                            className={[
                              'group w-full rounded-2xl border text-left transition-colors',
                              isActive ? 'border-white/20 bg-white/[0.06]' : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.05]',
                            ].join(' ')}
                            onClick={() => setSelectedChantierId(c.id)}
                            whileTap={reducedMotion ? undefined : { scale: 0.99 }}
                          >
                            <div className="p-4 sm:p-5">
                              <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                  <div className="flex items-center gap-2">
                                    <div className="text-sm font-semibold">{c.nom}</div>
                                    <Pill tone={riskTone(c.risque)} label={riskLabel(c.risque)} />
                                  </div>
                                  <div className="mt-1 text-xs text-white/60">
                                    {c.client} • {c.ville} • {c.date}
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="text-xs text-white/60">Progression</div>
                                  <div className="text-lg font-semibold">{pct}%</div>
                                </div>
                              </div>

                              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                                <motion.div
                                  className="h-full rounded-full"
                                  style={{
                                    width: `${pct}%`,
                                    background: 'linear-gradient(90deg, rgba(0,201,255,0.95), rgba(146,254,157,0.95))',
                                  }}
                                  initial={reducedMotion ? undefined : { width: 0 }}
                                  animate={reducedMotion ? undefined : { width: `${pct}%` }}
                                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                                />
                              </div>

                              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-white/70">
                                <span className="inline-flex items-center gap-2">
                                  <span className="inline-flex h-1.5 w-1.5 rounded-full bg-white/50" />
                                  Murs: <span className="font-semibold text-white/85">{c.mursValides}</span> / {c.mursTotal}
                                </span>
                                <span className="inline-flex items-center gap-2">
                                  <span className="inline-flex h-1.5 w-1.5 rounded-full bg-white/50" />
                                  Regroupement auto par check-list
                                </span>
                                <span className="inline-flex items-center gap-2">
                                  <span className="inline-flex h-1.5 w-1.5 rounded-full bg-white/50" />
                                  Traçabilité visuelle
                                </span>
                              </div>
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                </GlassCard>

                <GlassCard className="lg:col-span-5">
                  <div className="border-b border-white/10 p-5">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold">Détails du chantier</div>
                        <div className="mt-1 text-xs text-white/60">Vue “pilote” avec signaux forts</div>
                      </div>
                      <Pill tone={riskTone(selectedChantier.risque)} label={riskLabel(selectedChantier.risque)} />
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="text-lg font-semibold">{selectedChantier.nom}</div>
                    <div className="mt-1 text-xs text-white/60">
                      {selectedChantier.client} • {selectedChantier.ville}
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                        <div className="text-xs text-white/60">Murs en attente</div>
                        <div className="mt-1 text-2xl font-semibold">
                          <AnimatedNumber value={selectedChantier.mursTotal - selectedChantier.mursValides} />
                        </div>
                        <div className="mt-2 text-[11px] text-white/55">Capture + validation guidée</div>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                        <div className="text-xs text-white/60">Score de clarté</div>
                        <div className="mt-1 text-2xl font-semibold">
                          <AnimatedNumber value={offlineSimule ? 92 : 88} />%
                        </div>
                        <div className="mt-2 text-[11px] text-white/55">Moins d’ambiguïtés, moins de retours</div>
                      </div>
                    </div>

                    <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="text-sm font-semibold">Timeline des contrôles</div>
                        <div className="text-xs text-white/60">dernières 12h</div>
                      </div>
                      <div className="mt-3">
                        <Sparkline
                          values={offlineSimule ? [3, 4, 4, 5, 4, 5, 5, 6, 5, 6, 6, 7] : [2, 2, 3, 4, 5, 6, 6, 7, 8, 8, 9, 10]}
                          tone="blue"
                          height={44}
                        />
                      </div>
                      <div className="mt-2 text-[11px] text-white/55">
                        Les pics correspondent aux regroupements automatiques par modèle.
                      </div>
                    </div>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                        <div className="flex items-center justify-between gap-2">
                          <div className="text-sm font-semibold">Cache local</div>
                          <InlineIcon name="layers" />
                        </div>
                        <div className="mt-2 text-xs text-white/65">
                          Les données restent disponibles: check-lists, murs, captures et statuts.
                        </div>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                        <div className="flex items-center justify-between gap-2">
                          <div className="text-sm font-semibold">Qualité visuelle</div>
                          <InlineIcon name="shield" />
                        </div>
                        <div className="mt-2 text-xs text-white/65">
                          Signaux, contrastes et hiérarchie — lecture rapide sur téléphone.
                        </div>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ) : tab === 'checklists' ? (
              <motion.div
                key="tab-checklists"
                initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
                animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: 14 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-4 lg:grid-cols-12"
              >
                <GlassCard className="lg:col-span-7">
                  <div className="border-b border-white/10 p-5">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold">Modèles de check-lists</div>
                        <div className="mt-1 text-xs text-white/60">Versions, sections, et utilisation (mock)</div>
                      </div>
                      <Pill tone="brand" label="Templates" />
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="grid gap-3">
                      {checklists.map((m) => (
                        <div key={m.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                              <div className="flex items-center gap-2">
                                <div className="text-sm font-semibold">{m.nom}</div>
                                <Pill tone="neutral" label={m.version} />
                              </div>
                              <div className="mt-1 text-xs text-white/60">
                                {m.sections} sections • {m.items} points de contrôle
                              </div>
                            </div>
                            <div className="w-36">
                              <Sparkline
                                values={[m.usageHebdo - 18, m.usageHebdo - 10, m.usageHebdo - 7, m.usageHebdo - 6, m.usageHebdo - 4, m.usageHebdo - 2, m.usageHebdo]}
                                tone="mint"
                                height={34}
                              />
                              <div className="mt-1 text-right text-[11px] text-white/55">{m.usageHebdo} usages / semaine</div>
                            </div>
                          </div>
                          <div className="mt-3 flex flex-wrap gap-2">
                            <Pill tone="neutral" label="Photos" />
                            <Pill tone="neutral" label="Commentaires" />
                            <Pill tone="neutral" label="Validation par rôle" />
                            <Pill tone="neutral" label="Regroupement auto" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </GlassCard>

                <GlassCard className="lg:col-span-5">
                  <div className="border-b border-white/10 p-5">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold">Lecture “terrain”</div>
                        <div className="mt-1 text-xs text-white/60">Micro-interactions pour aller vite</div>
                      </div>
                      <Pill tone="success" label="Clair" />
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="text-sm font-semibold">Mur M-17</div>
                        <Pill tone="warning" label="À revoir" />
                      </div>
                      <div className="mt-2 text-xs text-white/65">
                        “Pare-vapeur & étanchéité” — 6 points, 1 photo, 2 notes. Regroupé automatiquement.
                      </div>
                      <div className="mt-3 grid grid-cols-3 gap-2">
                        {['Étanchéité', 'Continuité', 'Fixations', 'Joint', 'Angle', 'Repérage'].map((label, i) => (
                          <motion.div
                            key={label}
                            className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-white/80"
                            whileHover={reducedMotion ? undefined : { y: -2 }}
                            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="truncate">{label}</span>
                              <span
                                className={[
                                  'h-1.5 w-1.5 rounded-full',
                                  i % 3 === 0 ? 'bg-[#40E0D0]' : i % 3 === 1 ? 'bg-[#FF6600]' : 'bg-white/45',
                                ].join(' ')}
                              />
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="text-sm font-semibold">Résumé photo (mock)</div>
                        <Pill tone="neutral" label={offlineSimule ? 'En cache' : 'Stockage'} />
                      </div>
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        {[heroImages[0], heroImages[2]].map((im) => (
                          <motion.div
                            key={im.src}
                            className="relative overflow-hidden rounded-2xl border border-white/10"
                            whileHover={reducedMotion ? undefined : { scale: 1.02 }}
                            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                          >
                            <img src={im.src} alt={im.alt} className="h-28 w-full object-cover opacity-[0.78]" draggable={false} />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#070A12]/70 to-transparent" />
                            <div className="absolute bottom-2 left-2 right-2 text-[11px] text-white/80">
                              Capture • {offlineSimule ? 'synchro différée' : 'synchro immédiate'}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ) : (
              <motion.div
                key="tab-admin"
                initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
                animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: 14 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-4 lg:grid-cols-12"
              >
                <GlassCard className="lg:col-span-7">
                  <div className="border-b border-white/10 p-5">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold">Panneau d’administration</div>
                        <div className="mt-1 text-xs text-white/60">Utilisateurs, rôles, et vérification email (mock)</div>
                      </div>
                      <Pill tone="brand" label="Admin" />
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="overflow-hidden rounded-2xl border border-white/10">
                      <div className="grid grid-cols-12 gap-2 bg-white/[0.03] px-4 py-3 text-[11px] font-semibold text-white/70">
                        <div className="col-span-5">Utilisateur</div>
                        <div className="col-span-3">Rôle</div>
                        <div className="col-span-2">Email</div>
                        <div className="col-span-2 text-right">Statut</div>
                      </div>
                      <div className="divide-y divide-white/10 bg-white/[0.02]">
                        {users.map((u) => (
                          <motion.div
                            key={u.id}
                            className="grid grid-cols-12 gap-2 px-4 py-3 text-xs text-white/80"
                            whileHover={reducedMotion ? undefined : { backgroundColor: 'rgba(255,255,255,0.03)' }}
                            transition={{ duration: 0.15 }}
                          >
                            <div className="col-span-5 flex items-center gap-2">
                              <span className="inline-flex h-7 w-7 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[11px] font-semibold">
                                {u.nom.split(' ').map((p) => p.slice(0, 1)).join('')}
                              </span>
                              <span className="truncate font-semibold">{u.nom}</span>
                            </div>
                            <div className="col-span-3 flex items-center gap-2">
                              <span className="truncate">{u.role}</span>
                            </div>
                            <div className="col-span-2 flex items-center gap-2">
                              <span className={u.verifieEmail ? 'text-[#92FE9D]' : 'text-white/55'}>
                                {u.verifieEmail ? 'Vérifié' : 'En attente'}
                              </span>
                            </div>
                            <div className="col-span-2 flex items-center justify-end">
                              <Pill
                                tone={u.statut === 'Actif' ? 'success' : u.statut === 'Invité' ? 'neutral' : 'danger'}
                                label={u.statut}
                              />
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                        <div className="flex items-center justify-between gap-2">
                          <div className="text-sm font-semibold">Vérification email</div>
                          <InlineIcon name="mail" />
                        </div>
                        <div className="mt-2 text-xs text-white/65">Déclenchement visuel de notification — sans envoi réel.</div>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <Pill tone="neutral" label="Invite" />
                          <Pill tone="neutral" label="Relance" />
                          <Pill tone="neutral" label="Désactivation" />
                        </div>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                        <div className="flex items-center justify-between gap-2">
                          <div className="text-sm font-semibold">Audit (mock)</div>
                          <InlineIcon name="scan" />
                        </div>
                        <div className="mt-2 text-xs text-white/65">Traçabilité et journaux — lecture optimisée mobile.</div>
                        <div className="mt-3">
                          <Sparkline values={[12, 13, 12, 14, 18, 16, 22, 21, 19, 25, 24, 28]} tone="purple" height={34} />
                        </div>
                      </div>
                    </div>
                  </div>
                </GlassCard>

                <GlassCard className="lg:col-span-5">
                  <div className="border-b border-white/10 p-5">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold">Santé du système (visuel)</div>
                        <div className="mt-1 text-xs text-white/60">Indicateurs “wow” et lisibles</div>
                      </div>
                      <Pill tone="success" label="Stable" />
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="grid gap-3">
                      {[
                        { label: 'Traitements hors-ligne', value: offlineSimule ? 0.84 : 0.72, tone: 'mint' as const },
                        { label: 'Qualité données', value: 0.91, tone: 'blue' as const },
                        { label: 'Charge UI', value: 0.63, tone: 'purple' as const },
                      ].map((row) => (
                        <div key={row.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                          <div className="flex items-center justify-between gap-3">
                            <div className="text-sm font-semibold">{row.label}</div>
                            <div className="text-xs text-white/60">{Math.round(row.value * 100)}%</div>
                          </div>
                          <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                            <motion.div
                              className="h-full rounded-full"
                              style={{
                                width: `${Math.round(row.value * 100)}%`,
                                background:
                                  row.tone === 'mint'
                                    ? 'linear-gradient(90deg, rgba(0,201,255,0.9), rgba(146,254,157,0.9))'
                                    : row.tone === 'blue'
                                      ? 'linear-gradient(90deg, rgba(0,123,255,0.95), rgba(64,224,208,0.65))'
                                      : 'linear-gradient(90deg, rgba(123,31,162,0.95), rgba(0,123,255,0.55))',
                              }}
                              initial={reducedMotion ? undefined : { width: 0 }}
                              animate={reducedMotion ? undefined : { width: `${Math.round(row.value * 100)}%` }}
                              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                            />
                          </div>
                          <div className="mt-2 text-[11px] text-white/55">
                            {row.label === 'Traitements hors-ligne'
                              ? 'Les tâches sont mises en file et rejouées quand la connexion revient.'
                              : row.label === 'Qualité données'
                                ? 'Contrôles structurés, moins de champs ambigus.'
                                : 'Animations fluides, priorité à la lisibilité.'}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="text-sm font-semibold">Message système</div>
                        <Pill tone={offlineSimule ? 'warning' : 'success'} label={offlineSimule ? 'En file' : 'Synchronisé'} />
                      </div>
                      <div className="mt-2 text-xs text-white/65">
                        {offlineSimule
                          ? 'Connexion instable: vos validations restent disponibles, les synchronisations repartiront automatiquement.'
                          : 'Tout est prêt: validations, modèles et utilisateurs se synchronisent en arrière-plan (mock).'}
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            )}
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}


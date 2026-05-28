import { Link } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import { AlertTriangle, Boxes, ShieldCheck, Sparkles, Wrench } from 'lucide-react';
import { WORKSHOP_REALISM_PACK_SUMMARIES } from '@/data/workshopRealismPacks';

export default function WorkshopDirectory() {
  const totalAssets = WORKSHOP_REALISM_PACK_SUMMARIES.reduce((sum, pack) => sum + pack.assetCount, 0);
  const totalHazards = WORKSHOP_REALISM_PACK_SUMMARIES.reduce((sum, pack) => sum + pack.hazardCount, 0);
  const totalInteractions = WORKSHOP_REALISM_PACK_SUMMARIES.reduce((sum, pack) => sum + pack.interactionCount, 0);

  const summaryCards: Array<{ label: string; value: number; Icon: LucideIcon }> = [
    { label: 'Tools', value: totalAssets, Icon: Boxes },
    { label: 'Hazards', value: totalHazards, Icon: AlertTriangle },
    { label: 'Missions', value: totalInteractions, Icon: Sparkles },
  ];

  return (
    <div className="premium-page min-h-[100dvh] px-4 py-6 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-7xl space-y-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:p-8">
          <div className="absolute -right-28 -top-28 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="absolute -bottom-32 left-16 h-72 w-72 rounded-full bg-amber-400/16 blur-3xl" />
          <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.36em] text-cyan-200/80">UNSTOR realism system</p>
              <h1 className="mt-4 max-w-4xl text-4xl font-black tracking-tight text-white sm:text-5xl">
                Workshop equipment directory for offline practical learning.
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-200/82">
                This directory turns every workshop into a structured training bay: tools, machines, safety hazards, PPE, practical interactions, assessment evidence, and sync-ready offline lesson content are now organized as reusable local data.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {summaryCards.map(({ label, value, Icon }) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-center">
                  <Icon className="mx-auto h-5 w-5 text-cyan-200" />
                  <p className="mt-2 text-2xl font-black text-white">{value}</p>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-300">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {WORKSHOP_REALISM_PACK_SUMMARIES.map((pack) => (
            <article key={pack.trade} className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-950/72 p-5 shadow-2xl backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-200/30">
              <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: `radial-gradient(circle at 18% 20%, ${pack.palette.accent}42, transparent 30%), radial-gradient(circle at 82% 78%, ${pack.palette.hazard}38, transparent 34%)` }} />
              <div className="absolute -right-8 top-8 h-24 w-24 rounded-full blur-2xl transition-transform duration-700 group-hover:scale-150" style={{ backgroundColor: `${pack.palette.accent}30` }} />
              <div className="relative">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.26em] text-cyan-200/80">{pack.trade}</p>
                  <h2 className="mt-2 text-xl font-black tracking-tight text-white">{pack.title}</h2>
                </div>
                <div className="rounded-2xl border border-white/10 p-3" style={{ backgroundColor: `${pack.palette.accent}22` }}>
                  <Wrench className="h-5 w-5" style={{ color: pack.palette.accent }} />
                </div>
              </div>
              <p className="mt-4 min-h-[72px] text-sm leading-relaxed text-slate-200/78">{pack.environmentSummary}</p>
              <div className="mt-5 grid grid-cols-3 gap-2">
                <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-3">
                  <p className="text-lg font-black text-white">{pack.assetCount}</p>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-slate-400">Assets</p>
                </div>
                <div className="rounded-2xl border border-amber-200/15 bg-amber-300/10 p-3">
                  <p className="text-lg font-black text-white">{pack.hazardCount}</p>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-amber-100/80">Hazards</p>
                </div>
                <div className="rounded-2xl border border-emerald-200/15 bg-emerald-300/10 p-3">
                  <p className="text-lg font-black text-white">{pack.interactionCount}</p>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-emerald-100/80">Missions</p>
                </div>
              </div>
              <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.045] p-4">
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-slate-200">
                  <ShieldCheck className="h-4 w-4 text-emerald-200" /> Required PPE
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {pack.requiredPpe.map((item) => (
                    <span key={item} className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-[11px] font-semibold text-slate-100">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-5 rounded-2xl border border-white/10 bg-black/20 p-3">
                <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.18em] text-slate-300">
                  <span>Interaction readiness</span>
                  <span style={{ color: pack.palette.accent }}>Live</span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-fuchsia-400 to-amber-300 transition-all duration-700 group-hover:w-full" style={{ width: `${Math.min(94, 52 + pack.interactionCount * 8)}%` }} />
                </div>
              </div>
              <div className="mt-5 flex gap-3">
                <Link to={`/workshop/${pack.trade}`} className="flex-1 rounded-2xl px-4 py-3 text-center text-sm font-black text-slate-950 shadow-[0_12px_32px_rgba(103,232,249,0.25)] transition hover:scale-[1.02]" style={{ background: `linear-gradient(135deg, ${pack.palette.accent}, #67e8f9, #fbbf24)` }}>
                  Enter moving workshop
                </Link>
                <Link to="/lessons" className="rounded-2xl border border-white/12 bg-white/[0.06] px-4 py-3 text-sm font-bold text-white transition hover:bg-white/[0.1]">
                  Lesson packs
                </Link>
              </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

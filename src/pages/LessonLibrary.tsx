import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight, BookOpenCheck, CheckCircle2, CloudOff, Download, Flame,
  HardHat, ShieldCheck, Sparkles, Wifi
} from 'lucide-react';
import { flagshipLessonPacks } from '@/data/lessonPacks';
import { useCollegeStore } from '@/store/collegeStore';

const flagshipLesson = flagshipLessonPacks[0];

export default function LessonLibrary() {
  const progress = useCollegeStore((s) => s.lessonProgress[flagshipLesson.id]);
  const syncQueue = useCollegeStore((s) => s.syncQueue);
  const isOnline = useCollegeStore((s) => s.syncStatus !== 'offline');
  const downloadLessonPack = useCollegeStore((s) => s.downloadLessonPack);
  const startLesson = useCollegeStore((s) => s.startLesson);

  const completedSteps = progress?.completedStepIds.length ?? 0;
  const totalSteps = flagshipLesson.steps.length;
  const progressPercent = Math.round((completedSteps / totalSteps) * 100);
  const isDownloaded = Boolean(progress?.downloadedAt) || progress?.status === 'downloaded' || progress?.status === 'in_progress' || progress?.status === 'completed';

  return (
    <div className="space-y-8 pb-10">
      <section className="relative overflow-hidden rounded-[2rem] premium-card-strong border border-[#D7A84E]/25 p-6 md:p-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(255,203,102,0.20),transparent_30%),radial-gradient(circle_at_85%_5%,rgba(199,93,38,0.20),transparent_28%)]" />
        <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] items-center">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D7A84E]/25 bg-[#D7A84E]/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-[#FFCB66]">
              <Sparkles className="h-3.5 w-3.5" /> Flagship MVP build
            </div>
            <h1 className="mt-5 font-display text-3xl md:text-5xl text-[#F8F1ED] leading-tight">
              Begin the first real offline practical college lesson.
            </h1>
            <p className="mt-4 max-w-3xl text-[#CDBFB8] font-body leading-7">
              This screen is the first buildable part of the bigger dream: a premium, phone-ready, offline-first vocational college where a learner can download a lesson pack, enter a practical workshop, perform a safe task, capture evidence, and sync progress later when internet returns.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => downloadLessonPack(flagshipLesson.id)}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#D7A84E] px-5 py-3 font-semibold text-[#160D09] shadow-[0_18px_55px_rgba(215,168,78,0.25)] transition hover:scale-[1.02]"
              >
                <Download className="h-4 w-4" /> {isDownloaded ? 'Refresh offline pack' : 'Prepare offline pack'}
              </button>
              <Link
                to={`/lessons/${flagshipLesson.id}`}
                onClick={() => startLesson(flagshipLesson.id)}
                className="inline-flex items-center gap-2 rounded-2xl border border-[#C75D26]/35 bg-[#C75D26]/15 px-5 py-3 font-semibold text-[#F8F1ED] transition hover:bg-[#C75D26]/25"
              >
                Enter practical simulator <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="rounded-[1.7rem] border border-[#F8F1ED]/10 bg-[#090605]/70 p-5 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[#A89388]">Current practical</p>
                <h2 className="mt-1 font-display text-2xl text-[#F8F1ED]">{flagshipLesson.environment}</h2>
              </div>
              <div className="rounded-2xl bg-[#D7A84E]/12 p-3 text-[#FFCB66]">
                <HardHat className="h-7 w-7" />
              </div>
            </div>
            <div className="mt-6 space-y-4">
              <div className="h-3 overflow-hidden rounded-full bg-[#F8F1ED]/8">
                <div className="h-full rounded-full bg-gradient-to-r from-[#C75D26] to-[#FFCB66]" style={{ width: `${progressPercent}%` }} />
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <Metric label="Steps" value={`${completedSteps}/${totalSteps}`} />
                <Metric label="Score" value={`${progress?.score ?? 0}%`} />
                <Metric label="Queue" value={`${syncQueue.length}`} />
              </div>
            </div>
            <div className="mt-5 grid gap-2 text-sm text-[#CDBFB8]">
              <StatusLine icon={<CloudOff className="h-4 w-4" />} label={isDownloaded ? 'Lesson pack available offline' : 'Lesson pack not prepared yet'} active={isDownloaded} />
              <StatusLine icon={<Wifi className="h-4 w-4" />} label={isOnline ? 'Ready to sync when backend is connected' : 'Offline mode active'} active={isOnline} />
              <StatusLine icon={<ShieldCheck className="h-4 w-4" />} label="PPE and safety evidence required" active />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="premium-card rounded-[1.6rem] p-6">
          <p className="text-xs uppercase tracking-[0.22em] text-[#D7A84E]">Offline lesson pack</p>
          <h2 className="mt-2 font-display text-2xl text-[#F8F1ED]">{flagshipLesson.title}</h2>
          <p className="mt-3 text-sm leading-6 text-[#CDBFB8]">{flagshipLesson.summary}</p>
          <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
            <Metric label="Duration" value={`${flagshipLesson.durationMinutes} min`} />
            <Metric label="Offline size" value={`${flagshipLesson.offlineSizeMb} MB`} />
            <Metric label="Level" value="Level 3" />
            <Metric label="Trade" value="Plumbing" />
          </div>
        </div>

        <div className="premium-card rounded-[1.6rem] p-6">
          <p className="text-xs uppercase tracking-[0.22em] text-[#D7A84E]">Learning outcomes</p>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {flagshipLesson.learningOutcomes.map((outcome) => (
              <div key={outcome} className="rounded-2xl border border-[#F8F1ED]/8 bg-[#F8F1ED]/5 p-4 text-sm leading-6 text-[#DCCEC5]">
                <CheckCircle2 className="mb-2 h-4 w-4 text-[#FFCB66]" />
                {outcome}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="premium-card rounded-[1.6rem] p-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#D7A84E]">Practical sequence</p>
            <h2 className="mt-2 font-display text-2xl text-[#F8F1ED]">From briefing to evidence capture</h2>
          </div>
          <p className="text-sm text-[#A89388]">Designed for phone, desktop, projector, and VR-ready layouts.</p>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {flagshipLesson.steps.map((step, index) => {
            const done = progress?.completedStepIds.includes(step.id);
            return (
              <div key={step.id} className="rounded-2xl border border-[#F8F1ED]/8 bg-[#090605]/45 p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-[#D7A84E]/12 px-3 py-1 text-xs font-semibold text-[#FFCB66]">Step {index + 1}</span>
                  {done ? <CheckCircle2 className="h-5 w-5 text-emerald-300" /> : step.safetyRuleIds?.length ? <Flame className="h-5 w-5 text-[#F05F3B]" /> : <BookOpenCheck className="h-5 w-5 text-[#A89388]" />}
                </div>
                <h3 className="mt-3 font-display text-lg text-[#F8F1ED]">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#BDAEA5]">{step.instruction}</p>
                <p className="mt-3 text-xs uppercase tracking-[0.18em] text-[#D7A84E]">{step.points} points</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-[#F8F1ED]/8 bg-[#F8F1ED]/5 px-4 py-3">
      <p className="text-[11px] uppercase tracking-[0.18em] text-[#8E7B70]">{label}</p>
      <p className="mt-1 font-display text-lg text-[#F8F1ED]">{value}</p>
    </div>
  );
}

function StatusLine({ icon, label, active }: { icon: ReactNode; label: string; active: boolean }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-[#F8F1ED]/8 bg-[#F8F1ED]/5 px-3 py-2">
      <span className={active ? 'text-[#FFCB66]' : 'text-[#A89388]'}>{icon}</span>
      <span>{label}</span>
    </div>
  );
}

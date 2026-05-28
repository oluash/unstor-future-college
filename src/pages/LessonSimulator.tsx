import type { ReactNode } from 'react';
import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertTriangle, ArrowLeft, Check, CheckCircle2, ClipboardCheck, Flame,
  Gauge, HardHat, ShieldAlert, ShieldCheck, Sparkles, Wrench
} from 'lucide-react';
import { getLessonPack } from '@/data/lessonPacks';
import { useCollegeStore } from '@/store/collegeStore';
import type { LessonStep } from '@/types/college';

const toolIcon: Record<string, string> = {
  'ppe-goggles': '◉',
  'ppe-heat-gloves': '▣',
  'ppe-boots': '▰',
  'pipe-cutter': '◒',
  'deburring-tool': '◇',
  'emery-cloth': '▧',
  'flux-brush': '♢',
  'lead-free-solder': '●',
  'mapp-torch': '▲',
  'heat-shield': '⬟',
  'water-pressure-gauge': '◎',
};

export default function LessonSimulator() {
  const { lessonId = '' } = useParams();
  const lesson = getLessonPack(lessonId);
  const [selectedToolIds, setSelectedToolIds] = useState<string[]>([]);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [lastTutorMessage, setLastTutorMessage] = useState('Welcome to the plumbing simulator. Begin with the briefing, then prepare your PPE before touching tools.');

  const progress = useCollegeStore((s) => lesson ? s.lessonProgress[lesson.id] : undefined);
  const learnerEvents = useCollegeStore((s) => s.learnerEvents);
  const evidence = useCollegeStore((s) => s.assessmentEvidence);
  const addSafetyIncident = useCollegeStore((s) => s.addSafetyIncident);
  const completeLessonStep = useCollegeStore((s) => s.completeLessonStep);
  const captureAssessmentEvidence = useCollegeStore((s) => s.captureAssessmentEvidence);
  const startLesson = useCollegeStore((s) => s.startLesson);
  const addXP = useCollegeStore((s) => s.addXP);

  const activeStep = lesson?.steps[activeStepIndex];
  const completedStepIds = progress?.completedStepIds ?? [];
  const selectedRequiredTools = useMemo(() => {
    if (!activeStep?.requiredTools?.length) return true;
    return activeStep.requiredTools.every((toolId) => selectedToolIds.includes(toolId));
  }, [activeStep, selectedToolIds]);

  if (!lesson) {
    return (
      <div className="premium-card rounded-[2rem] p-8 text-center">
        <h1 className="font-display text-3xl text-[#F8F1ED]">Lesson not found</h1>
        <p className="mt-3 text-[#CDBFB8]">The requested lesson pack is not available in this offline build.</p>
        <Link to="/lessons" className="mt-5 inline-flex rounded-2xl bg-[#D7A84E] px-5 py-3 font-semibold text-[#160D09]">Return to lessons</Link>
      </div>
    );
  }

  const toggleTool = (toolId: string) => {
    setSelectedToolIds((current) => current.includes(toolId) ? current.filter((id) => id !== toolId) : [...current, toolId]);
  };

  const triggerSafetyFault = (step: LessonStep) => {
    const hazardId = step.safetyRuleIds?.[0];
    const hazard = lesson.hazards.find((item) => item.id === hazardId) ?? lesson.hazards[0];
    addSafetyIncident({
      id: `incident-${Date.now()}`,
      type: hazard.title,
      description: `${hazard.trigger} Prevention: ${hazard.prevention}`,
      severity: hazard.severity,
      timestamp: Date.now(),
      trade: lesson.trade,
      resolved: false,
      penalty: hazard.penalty,
    });
    setLastTutorMessage(`Safety stop: ${hazard.title}. ${hazard.prevention}`);
  };

  const completeStep = () => {
    if (!activeStep) return;
    if (!selectedRequiredTools) {
      triggerSafetyFault(activeStep);
      return;
    }
    completeLessonStep(lesson.id, activeStep.id, activeStep.points);
    setLastTutorMessage(activeStep.tutorTip);
    if (activeStepIndex < lesson.steps.length - 1) setActiveStepIndex(activeStepIndex + 1);
  };

  const captureFinalEvidence = () => {
    const score = Math.min(100, (progress?.score ?? 0) + (completedStepIds.includes('solder-readiness') ? 0 : 20));
    const safetyDeductions = Math.max(0, 100 - score);
    captureAssessmentEvidence({
      lessonId: lesson.id,
      trade: lesson.trade,
      title: 'Copper pipe joint soldering readiness evidence',
      summary: 'Learner completed PPE, tool layout, pipe preparation, flux fit-up, heat-shield placement, and final readiness review in the offline simulator.',
      score,
      maxScore: 100,
      safetyDeductions,
      rubricResults: lesson.rubric.map((item) => ({
        criterion: item.criterion,
        score: Math.max(0, Math.round(item.maxPoints * (score / 100))),
        maxPoints: item.maxPoints,
        note: item.masteryNote,
      })),
    });
    completeLessonStep(lesson.id, 'solder-readiness', 20);
    addXP(120);
    setLastTutorMessage('Evidence captured. This record is saved locally now and queued for future sync when your backend is connected.');
  };

  const latestEvidence = evidence.find((item) => item.lessonId === lesson.id);
  const progressPercent = Math.round((completedStepIds.length / lesson.steps.length) * 100);

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <Link to="/lessons" className="inline-flex items-center gap-2 text-sm font-semibold text-[#FFCB66] hover:text-[#F8F1ED]">
          <ArrowLeft className="h-4 w-4" /> Back to lesson pack
        </Link>
        <button onClick={() => startLesson(lesson.id)} className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#D7A84E]/25 bg-[#D7A84E]/10 px-4 py-2 text-sm font-semibold text-[#FFCB66]">
          <Sparkles className="h-4 w-4" /> Resume offline session
        </button>
      </div>

      <section className="relative overflow-hidden rounded-[2rem] premium-card-strong p-5 md:p-7">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_18%,rgba(255,203,102,0.20),transparent_30%),radial-gradient(circle_at_70%_20%,rgba(67,170,139,0.11),transparent_32%)]" />
        <div className="relative grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-[#D7A84E]">Live practical simulator</p>
            <h1 className="mt-2 font-display text-3xl md:text-5xl text-[#F8F1ED]">{lesson.title}</h1>
            <p className="mt-3 max-w-3xl text-[#CDBFB8] leading-7">{lesson.summary}</p>
            <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
              <Metric icon={<Gauge className="h-4 w-4" />} label="Progress" value={`${progressPercent}%`} />
              <Metric icon={<ClipboardCheck className="h-4 w-4" />} label="Score" value={`${progress?.score ?? 0}/100`} />
              <Metric icon={<ShieldAlert className="h-4 w-4" />} label="Evidence" value={latestEvidence ? 'Captured' : 'Pending'} />
              <Metric icon={<Flame className="h-4 w-4" />} label="Mode" value="Offline" />
            </div>
          </div>

          <div className="rounded-[1.7rem] border border-[#F8F1ED]/10 bg-[#090605]/70 p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-[#D7A84E]/12 p-3 text-[#FFCB66]"><ShieldCheck className="h-7 w-7" /></div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#A89388]">AI tutor guidance</p>
                <p className="mt-1 text-sm leading-6 text-[#F8F1ED]">{lastTutorMessage}</p>
              </div>
            </div>
            <div className="mt-5 h-3 rounded-full bg-[#F8F1ED]/8 overflow-hidden">
              <div className="h-full rounded-full bg-gradient-to-r from-[#43AA8B] via-[#D7A84E] to-[#C75D26]" style={{ width: `${progressPercent}%` }} />
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="premium-card rounded-[1.6rem] p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#D7A84E]">Tool and PPE bay</p>
              <h2 className="mt-1 font-display text-2xl text-[#F8F1ED]">Select equipment</h2>
            </div>
            <HardHat className="h-7 w-7 text-[#FFCB66]" />
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {lesson.tools.map((tool) => {
              const selected = selectedToolIds.includes(tool.id);
              return (
                <button
                  key={tool.id}
                  onClick={() => toggleTool(tool.id)}
                  className={`group rounded-2xl border p-4 text-left transition ${selected ? 'border-[#D7A84E]/60 bg-[#D7A84E]/14 shadow-[0_0_30px_rgba(215,168,78,0.12)]' : 'border-[#F8F1ED]/8 bg-[#F8F1ED]/5 hover:bg-[#F8F1ED]/8'}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#090605]/60 text-lg text-[#FFCB66]">{toolIcon[tool.id] ?? '◆'}</span>
                    {selected ? <CheckCircle2 className="h-5 w-5 text-emerald-300" /> : tool.safetyCritical ? <ShieldAlert className="h-5 w-5 text-[#F05F3B]" /> : <Wrench className="h-5 w-5 text-[#A89388]" />}
                  </div>
                  <p className="mt-3 font-semibold text-[#F8F1ED]">{tool.name}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#8E7B70]">{tool.category.replace('_', ' ')} {tool.required ? '• required' : '• optional'}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="premium-card rounded-[1.6rem] p-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#D7A84E]">Current task</p>
              <h2 className="mt-1 font-display text-3xl text-[#F8F1ED]">{activeStep?.title}</h2>
            </div>
            <span className="rounded-full border border-[#F8F1ED]/10 bg-[#F8F1ED]/5 px-4 py-2 text-sm font-semibold text-[#FFCB66]">
              Step {activeStepIndex + 1} of {lesson.steps.length}
            </span>
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_0.85fr]">
            <div className="rounded-[1.4rem] border border-[#F8F1ED]/8 bg-[#090605]/55 p-5">
              <p className="text-sm leading-7 text-[#DCCEC5]">{activeStep?.instruction}</p>
              <blockquote className="mt-4 rounded-2xl border-l-2 border-[#D7A84E] bg-[#D7A84E]/8 p-4 text-sm leading-6 text-[#FFDE9A]">
                {activeStep?.tutorTip}
              </blockquote>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  onClick={completeStep}
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#D7A84E] px-5 py-3 font-semibold text-[#160D09] transition hover:scale-[1.02]"
                >
                  <Check className="h-4 w-4" /> Complete correct action
                </button>
                <button
                  onClick={() => activeStep && triggerSafetyFault(activeStep)}
                  className="inline-flex items-center gap-2 rounded-2xl border border-[#F05F3B]/30 bg-[#F05F3B]/10 px-5 py-3 font-semibold text-[#FFB19C] transition hover:bg-[#F05F3B]/18"
                >
                  <AlertTriangle className="h-4 w-4" /> Simulate safety fault
                </button>
                {activeStep?.kind === 'assessment' && (
                  <button
                    onClick={captureFinalEvidence}
                    className="inline-flex items-center gap-2 rounded-2xl border border-emerald-300/30 bg-emerald-300/10 px-5 py-3 font-semibold text-emerald-200 transition hover:bg-emerald-300/18"
                  >
                    <ClipboardCheck className="h-4 w-4" /> Capture evidence
                  </button>
                )}
              </div>
              {!selectedRequiredTools && activeStep?.requiredTools?.length ? (
                <p className="mt-4 rounded-xl border border-[#F05F3B]/30 bg-[#F05F3B]/10 px-4 py-3 text-sm text-[#FFB19C]">
                  Select the required PPE/tools before completing this step. If you proceed unsafely, a safety incident will be recorded locally and queued for future sync.
                </p>
              ) : null}
            </div>

            <div className="rounded-[1.4rem] border border-[#F8F1ED]/8 bg-[#F8F1ED]/5 p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#D7A84E]">Pipe bench preview</p>
              <div className="mt-6 flex min-h-48 items-center justify-center rounded-[1.2rem] bg-[radial-gradient(circle_at_center,rgba(255,203,102,0.16),rgba(10,6,5,0.82))] p-5">
                <motion.div animate={{ rotate: selectedRequiredTools ? 0 : -2 }} className="relative h-28 w-full max-w-sm">
                  <div className="absolute left-4 right-4 top-12 h-7 rounded-full bg-gradient-to-r from-[#A85F2F] via-[#E99B55] to-[#7C3F22] shadow-[0_0_38px_rgba(233,155,85,0.25)]" />
                  <div className="absolute left-[45%] top-6 h-20 w-12 rounded-xl border border-[#FFCB66]/50 bg-[#8A4A2B] shadow-inner" />
                  {selectedToolIds.includes('heat-shield') && <div className="absolute right-2 top-2 h-24 w-16 rounded-xl border border-emerald-200/30 bg-emerald-300/12" />}
                  {selectedToolIds.includes('mapp-torch') && <div className="absolute left-3 top-2 h-12 w-7 rounded-full bg-[#355E93] shadow-[0_0_20px_rgba(76,138,219,0.4)]" />}
                </motion.div>
              </div>
              <div className="mt-4 grid gap-2">
                {lesson.hazards.map((hazard) => (
                  <div key={hazard.id} className="rounded-xl border border-[#F8F1ED]/8 bg-[#090605]/50 px-3 py-2 text-xs leading-5 text-[#BDAEA5]">
                    <span className="font-semibold text-[#FFCB66]">{hazard.title}:</span> {hazard.prevention}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-[1fr_1fr]">
        <div className="premium-card rounded-[1.6rem] p-5">
          <p className="text-xs uppercase tracking-[0.22em] text-[#D7A84E]">Completed steps</p>
          <div className="mt-4 space-y-2">
            {lesson.steps.map((step) => (
              <button
                key={step.id}
                onClick={() => setActiveStepIndex(lesson.steps.findIndex((item) => item.id === step.id))}
                className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition ${activeStep?.id === step.id ? 'border-[#D7A84E]/55 bg-[#D7A84E]/12 text-[#F8F1ED]' : 'border-[#F8F1ED]/8 bg-[#F8F1ED]/5 text-[#CDBFB8]'}`}
              >
                <span>{step.title}</span>
                {completedStepIds.includes(step.id) ? <CheckCircle2 className="h-4 w-4 text-emerald-300" /> : <span className="text-[#8E7B70]">{step.points} pts</span>}
              </button>
            ))}
          </div>
        </div>

        <div className="premium-card rounded-[1.6rem] p-5">
          <p className="text-xs uppercase tracking-[0.22em] text-[#D7A84E]">Local evidence and events</p>
          {latestEvidence ? (
            <div className="mt-4 rounded-2xl border border-emerald-300/25 bg-emerald-300/10 p-4">
              <h3 className="font-display text-xl text-[#F8F1ED]">{latestEvidence.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#DCCEC5]">{latestEvidence.summary}</p>
              <p className="mt-3 font-display text-3xl text-emerald-200">{latestEvidence.score}/{latestEvidence.maxScore}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#8E7B70]">Saved locally and queued for future sync</p>
            </div>
          ) : (
            <div className="mt-4 rounded-2xl border border-[#F8F1ED]/8 bg-[#F8F1ED]/5 p-4 text-sm leading-6 text-[#BDAEA5]">
              No evidence has been captured yet. Complete the readiness assessment to generate a local evidence record.
            </div>
          )}
          <div className="mt-4 max-h-56 space-y-2 overflow-y-auto pr-1">
            {learnerEvents.filter((event) => event.lessonId === lesson.id).slice(0, 8).map((event) => (
              <div key={event.id} className="rounded-xl border border-[#F8F1ED]/8 bg-[#090605]/45 px-3 py-2 text-xs text-[#CDBFB8]">
                <span className="font-semibold text-[#FFCB66]">{event.label}</span>
                <span className="ml-2 text-[#8E7B70]">{new Date(event.createdAt).toLocaleTimeString()}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function Metric({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-[#F8F1ED]/8 bg-[#F8F1ED]/5 px-4 py-3">
      <div className="flex items-center gap-2 text-[#FFCB66]">{icon}<span className="text-[11px] uppercase tracking-[0.18em] text-[#8E7B70]">{label}</span></div>
      <p className="mt-1 font-display text-xl text-[#F8F1ED]">{value}</p>
    </div>
  );
}

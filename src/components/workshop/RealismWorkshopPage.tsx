import { useEffect, useMemo, useState } from 'react';
import { Html } from '@react-three/drei';
import WorkshopShell from '@/components/workshop/WorkshopShell';
import RealisticWorkshopScene from '@/components/workshop/RealisticWorkshopScene';
import { loadWorkshopRealismPack } from '@/data/workshopRealismPacks';
import { useCollegeStore } from '@/store/collegeStore';
import type { TradeId, WorkshopAssetDef, WorkshopRealismPack } from '@/types/college';

interface RealismWorkshopPageProps {
  tradeId: TradeId;
}

const severityPenalty = {
  low: 3,
  medium: 6,
  high: 10,
  critical: 16,
};

export default function RealismWorkshopPage({ tradeId }: RealismWorkshopPageProps) {
  const [pack, setPack] = useState<WorkshopRealismPack | undefined>();
  const [isPackLoading, setIsPackLoading] = useState(true);
  const [selectedAsset, setSelectedAsset] = useState<WorkshopAssetDef | null>(null);
  const [simulatorMode, setSimulatorMode] = useState<'orbit' | 'inspect' | 'practice' | 'evidence'>('orbit');
  const [interactionCount, setInteractionCount] = useState(0);
  const [completedMissionStepIds, setCompletedMissionStepIds] = useState<string[]>([]);
  const [missionCompleted, setMissionCompleted] = useState(false);
  const [safetyDeductions, setSafetyDeductions] = useState(0);
  const [stepFaultIds, setStepFaultIds] = useState<string[]>([]);

  useEffect(() => {
    let isMounted = true;
    setIsPackLoading(true);
    setSelectedAsset(null);
    setSimulatorMode('orbit');
    setInteractionCount(0);
    setCompletedMissionStepIds([]);
    setMissionCompleted(false);
    setSafetyDeductions(0);
    setStepFaultIds([]);

    loadWorkshopRealismPack(tradeId).then((loadedPack) => {
      if (!isMounted) return;
      setPack(loadedPack);
      setIsPackLoading(false);
    });

    return () => {
      isMounted = false;
    };
  }, [tradeId]);
  const activeInteraction = pack?.interactions[0];
  const missionSteps = activeInteraction?.missionSteps ?? [];
  const activeStep = missionSteps.find((step) => !completedMissionStepIds.includes(step.id)) ?? missionSteps[missionSteps.length - 1];
  const completedStepCount = missionSteps.filter((step) => completedMissionStepIds.includes(step.id)).length;
  const missionPercent = missionSteps.length > 0 ? Math.round((completedStepCount / missionSteps.length) * 100) : 0;

  const recordLearnerEvent = useCollegeStore((state) => state.recordLearnerEvent);
  const addNotification = useCollegeStore((state) => state.addNotification);
  const addXP = useCollegeStore((state) => state.addXP);
  const queueSync = useCollegeStore((state) => state.queueSync);
  const captureAssessmentEvidence = useCollegeStore((state) => state.captureAssessmentEvidence);
  const addSafetyIncident = useCollegeStore((state) => state.addSafetyIncident);

  const selectedHazards = useMemo(() => {
    if (!pack || !selectedAsset) return [];
    return pack.hazards.filter((hazard) => hazard.triggeredByAssetIds.includes(selectedAsset.id));
  }, [pack, selectedAsset]);

  const workshopLessonId = pack ? `workshop-${pack.trade}-realism-pack` : `workshop-${tradeId}-realism-pack`;
  const selectedAssetSupportsStep = Boolean(
    selectedAsset && activeStep?.requiredAssetIds.some((assetId) => assetId === selectedAsset.id),
  );
  const activeStepNeedsAsset = Boolean(activeStep?.requiredAssetIds.length);
  const canCompleteActiveStep = Boolean(activeStep && (!activeStepNeedsAsset || selectedAssetSupportsStep));
  const suggestedAssets = useMemo(() => {
    if (!pack || !activeStep) return pack?.assets.slice(0, 4) ?? [];
    const required = pack.assets.filter((asset) => activeStep.requiredAssetIds.includes(asset.id));
    return required.length > 0 ? required : pack.assets.slice(0, 4);
  }, [activeStep, pack]);

  const handleAssetSelect = (asset: WorkshopAssetDef) => {
    setSelectedAsset(asset);
    setSimulatorMode('inspect');
    setInteractionCount((count) => count + 1);
    if (!pack) return;
    recordLearnerEvent({
      lessonId: workshopLessonId,
      trade: pack.trade,
      type: 'equipment_selected',
      label: `${asset.name} studied in ${pack.trade} workshop`,
      payload: { assetId: asset.id, category: asset.category, safetyNotes: asset.safetyNotes, requiredFor: asset.requiredFor ?? [] },
    });
  };

  const handleSafetyFault = () => {
    if (!pack || !activeInteraction || !activeStep || stepFaultIds.includes(activeStep.id)) return;
    const relatedHazard = selectedHazards[0] ?? pack.hazards.find((hazard) => activeStep.requiredAssetIds.some((assetId) => hazard.triggeredByAssetIds.includes(assetId)));
    const severity = relatedHazard?.severity ?? 'medium';
    const penalty = severityPenalty[severity];
    const incident = {
      id: `guided-safety-${pack.trade}-${activeStep.id}-${Date.now()}`,
      type: 'guided-workshop-fault',
      description: `${activeStep.title}: ${relatedHazard?.title ?? 'Required preparation was missed before practical work.'}`,
      severity,
      timestamp: Date.now(),
      trade: pack.trade,
      resolved: false,
      penalty,
    };

    setStepFaultIds((ids) => [...ids, activeStep.id]);
    setSafetyDeductions((total) => Math.min(40, total + penalty));
    addSafetyIncident(incident);
    recordLearnerEvent({
      lessonId: workshopLessonId,
      trade: pack.trade,
      type: 'safety_triggered',
      label: `Safety coaching triggered: ${activeStep.title}`,
      payload: {
        interactionId: activeInteraction.id,
        stepId: activeStep.id,
        severity,
        penalty,
        prevention: relatedHazard?.prevention ?? activeStep.safetyFocus,
      },
    });
    addNotification({
      id: `guided-safety-note-${pack.trade}-${Date.now()}`,
      type: 'warning',
      title: 'Tutor safety correction recorded',
      message: `${activeStep.safetyFocus} Deduction: ${penalty} points.`,
      timestamp: new Date().toISOString(),
      read: false,
    });
  };

  const handleStepComplete = () => {
    if (!pack || !activeInteraction || !activeStep || completedMissionStepIds.includes(activeStep.id)) return;
    if (!canCompleteActiveStep) {
      handleSafetyFault();
      return;
    }

    const nextCompleted = [...completedMissionStepIds, activeStep.id];
    setCompletedMissionStepIds(nextCompleted);
    setSimulatorMode('practice');
    setInteractionCount((count) => count + 1);
    addXP(activeStep.points);
    recordLearnerEvent({
      lessonId: workshopLessonId,
      trade: pack.trade,
      type: 'step_completed',
      label: activeStep.title,
      payload: {
        interactionId: activeInteraction.id,
        stepId: activeStep.id,
        selectedAssetId: selectedAsset?.id ?? null,
        points: activeStep.points,
        tutorFeedback: activeStep.tutorFeedback,
      },
    });
    queueSync({
      entity: 'progress',
      action: 'update',
      payload: {
        lessonId: workshopLessonId,
        trade: pack.trade,
        interactionId: activeInteraction.id,
        stepId: activeStep.id,
        completedStepIds: nextCompleted,
        missionPercent: missionSteps.length > 0 ? Math.round((nextCompleted.length / missionSteps.length) * 100) : 100,
      },
    });
  };

  const handleMissionComplete = () => {
    if (!pack || !activeInteraction || missionCompleted) return;
    const allStepPoints = missionSteps.reduce((total, step) => total + step.points, 0);
    const rawScore = activeInteraction.points + allStepPoints;
    const maxScore = activeInteraction.points + allStepPoints;
    const finalScore = Math.max(0, Math.min(maxScore, rawScore - safetyDeductions));
    setMissionCompleted(true);
    setSimulatorMode('evidence');
    addXP(Math.max(0, activeInteraction.points - safetyDeductions));
    captureAssessmentEvidence({
      lessonId: workshopLessonId,
      trade: pack.trade,
      title: `${activeInteraction.title} evidence`,
      summary: `${pack.title}: ${activeInteraction.evidencePrompt}`,
      score: finalScore,
      maxScore,
      safetyDeductions,
      rubricResults: [
        {
          criterion: 'PPE and safety preparation',
          score: stepFaultIds.length === 0 ? 25 : Math.max(8, 25 - safetyDeductions),
          maxPoints: 25,
          note: stepFaultIds.length === 0 ? 'Safe preparation completed before practical work.' : 'Tutor correction required before full safety mastery.',
        },
        {
          criterion: 'Correct tool and equipment selection',
          score: selectedAsset ? 25 : 10,
          maxPoints: 25,
          note: selectedAsset ? `${selectedAsset.name} was inspected and linked to the mission.` : 'No equipment was selected before evidence capture.',
        },
        {
          criterion: 'Guided practical sequence',
          score: missionSteps.length > 0 ? Math.round((completedStepCount / missionSteps.length) * 30) : 20,
          maxPoints: 30,
          note: `${completedStepCount} of ${missionSteps.length} guided mission steps completed locally.`,
        },
        {
          criterion: 'Evidence explanation',
          score: 20,
          maxPoints: 20,
          note: activeInteraction.evidencePrompt,
        },
      ],
    });
    recordLearnerEvent({
      lessonId: workshopLessonId,
      trade: pack.trade,
      type: 'workshop_mission_completed',
      label: activeInteraction.title,
      payload: {
        interactionId: activeInteraction.id,
        assetIds: activeInteraction.assetIds,
        requiredPpe: activeInteraction.requiredPpe,
        completedStepIds: completedMissionStepIds,
        evidencePrompt: activeInteraction.evidencePrompt,
        score: finalScore,
        maxScore,
        safetyDeductions,
      },
    });
    queueSync({
      entity: 'progress',
      action: 'update',
      payload: {
        lessonId: workshopLessonId,
        trade: pack.trade,
        status: 'mission_completed',
        interactionId: activeInteraction.id,
        completedAt: new Date().toISOString(),
        points: finalScore,
        safetyDeductions,
      },
    });
    addNotification({
      id: `workshop-mission-${pack.trade}-${Date.now()}`,
      type: 'success',
      title: 'Workshop assessment evidence captured',
      message: `${activeInteraction.title} is scored locally and queued for future sync.`,
      timestamp: new Date().toISOString(),
      read: false,
    });
  };

  if (isPackLoading) {
    return (
      <div className="flex min-h-[100dvh] items-center justify-center bg-slate-950 text-white">
        <div className="max-w-md rounded-3xl border border-white/10 bg-white/[0.06] p-8 text-center shadow-2xl backdrop-blur-xl">
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">Loading workshop pack</p>
          <h1 className="mt-3 text-2xl font-black">Preparing the selected practical bay.</h1>
          <p className="mt-3 text-sm text-slate-300">Only the active trade data is being loaded for faster offline-first workshop entry.</p>
        </div>
      </div>
    );
  }

  if (!pack) {
    return (
      <div className="flex min-h-[100dvh] items-center justify-center bg-slate-950 text-white">
        <div className="max-w-md rounded-3xl border border-white/10 bg-white/[0.06] p-8 text-center shadow-2xl backdrop-blur-xl">
          <p className="text-xs uppercase tracking-[0.3em] text-amber-200">Workshop pack missing</p>
          <h1 className="mt-3 text-2xl font-black">Realism data is not available yet.</h1>
        </div>
      </div>
    );
  }

  return (
    <WorkshopShell
      tradeId={pack.trade}
      floorColor={pack.palette.floor}
      wallColor={pack.palette.wall}
      hasSky={false}
      fogColor={pack.palette.wall}
      ambientLight={0.42}
      safetyGear={pack.requiredPpe}
    >
      <RealisticWorkshopScene pack={pack} activeAssetId={selectedAsset?.id} onAssetSelect={handleAssetSelect} />

      <group position={[0, 2.35, -3.85]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[4.9, 0.76, 0.08]} />
          <meshStandardMaterial color="#08111F" emissive={pack.palette.accent} emissiveIntensity={0.06} metalness={0.35} roughness={0.28} />
        </mesh>
        <Html transform distanceFactor={5.2} position={[0, 0, 0.08]}>
          <div className="pointer-events-none w-[540px] rounded-2xl border border-white/15 bg-slate-950/85 p-5 text-white shadow-2xl backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.35em] text-cyan-200/80">Guided workshop mission</p>
            <h2 className="mt-1 text-2xl font-black tracking-tight">{pack.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-200/85">{pack.environmentSummary}</p>
            {activeInteraction && (
              <div className="mt-4 rounded-xl border border-cyan-200/15 bg-cyan-300/10 p-3">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-100">Active practical mission</p>
                <p className="mt-1 text-sm font-semibold text-white">{activeInteraction.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-200/80">{activeInteraction.successCriteria}</p>
              </div>
            )}
          </div>
        </Html>
      </group>

      <Html fullscreen>
        <div className="pointer-events-auto fixed bottom-6 right-6 z-20 max-h-[calc(100dvh-3rem)] w-[min(92vw,430px)] overflow-y-auto rounded-3xl border border-white/15 bg-slate-950/84 p-5 text-white shadow-[0_25px_80px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-cyan-200/80">Selected equipment</p>
              <h3 className="mt-1 text-xl font-black tracking-tight">{selectedAsset?.name ?? 'Tap any tool or station'}</h3>
            </div>
            <span className="rounded-full border border-cyan-200/25 bg-cyan-300/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-cyan-100">
              {selectedAsset?.category.replace('_', ' ') ?? 'Ready'}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl border border-fuchsia-200/20 bg-gradient-to-br from-fuchsia-500/15 via-cyan-400/10 to-emerald-400/10 p-3">
            {(['orbit', 'inspect', 'practice'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setSimulatorMode(mode)}
                className={`rounded-xl px-3 py-2 text-[10px] font-black uppercase tracking-[0.14em] transition ${simulatorMode === mode ? 'bg-white text-slate-950 shadow-[0_12px_30px_rgba(255,255,255,0.22)]' : 'border border-white/10 bg-white/5 text-slate-100 hover:bg-white/10'}`}
              >
                {mode === 'orbit' ? 'Scan bay' : mode === 'inspect' ? 'Inspect tool' : 'Run step'}
              </button>
            ))}
            <p className="col-span-3 text-xs leading-relaxed text-slate-100/80">
              Simulator actions: {interactionCount} · Mode: <strong className="text-white">{simulatorMode}</strong>. Tap glowing equipment rings, choose suggested tools, then complete the current practical step.
            </p>
          </div>

          {activeInteraction && (
            <div className="mt-4 rounded-2xl border border-emerald-200/20 bg-emerald-300/10 p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-100">Practice progress</p>
                  <p className="mt-1 text-sm font-bold text-white">{completedStepCount}/{missionSteps.length} mission steps completed</p>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-black text-emerald-100">{missionPercent}%</span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-emerald-300 transition-all" style={{ width: `${missionPercent}%` }} />
              </div>
            </div>
          )}

          {activeStep && (
            <div className="mt-4 rounded-2xl border border-cyan-200/20 bg-cyan-300/10 p-4">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-cyan-100">Tutor-guided next step</p>
              <h4 className="mt-2 text-base font-black text-white">{activeStep.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-100/90">{activeStep.instruction}</p>
              <p className="mt-3 rounded-xl border border-amber-200/20 bg-amber-300/10 p-3 text-xs leading-relaxed text-amber-50/90">
                <strong>Safety focus:</strong> {activeStep.safetyFocus}
              </p>
              {activeStepNeedsAsset && (
                <p className="mt-3 text-xs text-cyan-50/80">
                  Required equipment: {activeStep.requiredAssetIds.map((assetId) => pack.assets.find((asset) => asset.id === assetId)?.name ?? assetId).join(', ')}
                </p>
              )}
              <div className="mt-3 grid grid-cols-2 gap-2">
                {suggestedAssets.map((asset) => (
                  <button
                    key={asset.id}
                    type="button"
                    onClick={() => handleAssetSelect(asset)}
                    className={`rounded-xl border px-3 py-2 text-left text-xs font-bold transition ${selectedAsset?.id === asset.id ? 'border-cyan-200 bg-cyan-200 text-slate-950 shadow-[0_10px_30px_rgba(103,232,249,0.22)]' : 'border-white/10 bg-white/5 text-slate-100 hover:border-cyan-200/40 hover:bg-cyan-300/10'}`}
                  >
                    {asset.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {selectedAsset ? (
            <div className="mt-4 space-y-4">
              <p className="text-sm leading-relaxed text-slate-200/85">{selectedAsset.description}</p>
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-emerald-200">Learning use</p>
                <p className="mt-1 text-sm text-slate-100">{selectedAsset.learningUse}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-amber-200/20 bg-amber-300/10 p-3">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-amber-100">Safety</p>
                  <p className="mt-1 text-xs leading-relaxed text-amber-50/90">{selectedAsset.safetyNotes[0] ?? 'Use under tutor supervision.'}</p>
                </div>
                <div className="rounded-2xl border border-cyan-200/20 bg-cyan-300/10 p-3">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-cyan-100">Practice use</p>
                  <p className="mt-1 text-xs leading-relaxed text-cyan-50/90">{selectedAsset.requiredFor?.join(', ') || 'Workshop orientation'}</p>
                </div>
              </div>
              {selectedHazards.length > 0 && (
                <div className="rounded-2xl border border-red-300/25 bg-red-500/10 p-4">
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-red-100">Hazard awareness</p>
                  {selectedHazards.map((hazard) => (
                    <p key={hazard.id} className="mt-2 text-xs leading-relaxed text-red-50/90">
                      <strong>{hazard.title}:</strong> {hazard.prevention}
                    </p>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <p className="mt-4 text-sm leading-relaxed text-slate-200/80">
              Tap equipment in the scene to study its purpose, safety rules, hazards, and assessment use. Guided mission steps, faults, and evidence are stored locally and queued for future sync.
            </p>
          )}

          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleSafetyFault}
              disabled={!activeStep || stepFaultIds.includes(activeStep.id)}
              className="rounded-2xl border border-amber-200/25 bg-amber-300/10 px-3 py-3 text-xs font-black uppercase tracking-[0.12em] text-amber-100 transition hover:bg-amber-300/20 disabled:cursor-not-allowed disabled:opacity-45"
            >
              Simulate tutor correction
            </button>
            <button
              type="button"
              onClick={handleStepComplete}
              disabled={!activeStep || completedMissionStepIds.includes(activeStep.id) || missionCompleted}
              className="rounded-2xl bg-cyan-300 px-3 py-3 text-xs font-black uppercase tracking-[0.12em] text-slate-950 shadow-[0_14px_36px_rgba(103,232,249,0.24)] transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:bg-slate-500 disabled:text-slate-200"
            >
              {canCompleteActiveStep ? `Complete step +${activeStep?.points ?? 0}` : 'Select required tool'}
            </button>
          </div>

          {activeInteraction && (
            <button
              type="button"
              onClick={handleMissionComplete}
              disabled={missionCompleted || completedStepCount < missionSteps.length}
              className="mt-3 w-full rounded-2xl bg-emerald-300 px-4 py-3 text-sm font-black text-slate-950 shadow-[0_14px_36px_rgba(110,231,183,0.24)] transition hover:bg-emerald-200 disabled:cursor-not-allowed disabled:bg-slate-500 disabled:text-slate-200"
            >
              {missionCompleted ? 'Assessment evidence captured' : `Capture final evidence -${safetyDeductions} safety deductions`}
            </button>
          )}
        </div>
      </Html>
    </WorkshopShell>
  );
}

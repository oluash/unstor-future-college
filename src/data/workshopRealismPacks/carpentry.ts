import type { WorkshopRealismPack } from '@/types/college';
import { guidedMissionSteps, v } from './common';

const CarpentryWorkshopRealismPack: WorkshopRealismPack = {
    trade: 'carpentry',
    title: 'Carpentry & Joinery Workshop Realism Pack',
    environmentSummary: 'A woodshop with timber racks, benches, clamps, hand tools, cutting stations, and finishing area.',
    realismGoal: 'Make learners experience measurement discipline, tool control, grain direction, and safe cutting practices.',
    palette: { floor: '#5B4636', wall: '#3F3128', accent: '#D9A441', hazard: '#F97316' },
    requiredPpe: ['Safety goggles', 'Dust mask', 'Ear protection'],
    assets: [
      { id: 'carpentry-workbench', name: 'Joinery Workbench', category: 'fixture', shape: 'bench', description: 'Solid bench with vice and dog holes.', learningUse: 'Holds timber for marking, sawing, chiseling, and assembly.', safetyNotes: ['Clamp material before cutting.'], position: v(-1.4, 0.62, -1.2), size: v(3.2, 0.75, 1.15), color: '#8B5A2B', accentColor: '#D9A441', metallic: 0.05, roughness: 0.72, interactive: true },
      { id: 'carpentry-timber-rack', name: 'Timber Storage Rack', category: 'material', shape: 'rack', description: 'Rack with softwood and hardwood boards.', learningUse: 'Teaches selection by grain, moisture, and size.', safetyNotes: ['Carry long timber carefully.'], position: v(3.2, 1.2, -2.4), size: v(1.8, 2.0, 0.5), color: '#6B4423', accentColor: '#C08437', metallic: 0.05, roughness: 0.82, interactive: true },
      { id: 'carpentry-hand-saw', name: 'Hand Saw', category: 'hand_tool', shape: 'tool', description: 'Fine-tooth saw for controlled joinery cuts.', learningUse: 'Teaches cutting angle and steady pressure.', safetyNotes: ['Keep off-hand behind blade path.'], position: v(-1.7, 1.05, -1.12), size: v(0.9, 0.2, 0.08), color: '#B0BEC5', accentColor: '#F59E0B', metallic: 0.5, roughness: 0.32, interactive: true },
      { id: 'carpentry-square-tape', name: 'Square & Measuring Tape', category: 'measuring', shape: 'tool', description: 'Measuring set for accurate marking.', learningUse: 'Builds precision before cutting.', safetyNotes: ['Retract tape slowly.'], position: v(-0.4, 1.07, -1.1), size: v(0.55, 0.15, 0.12), color: '#FACC15', accentColor: '#111827', metallic: 0.22, roughness: 0.45, interactive: true },
      { id: 'carpentry-drill-press', name: 'Drill Press', category: 'machine', shape: 'machine', description: 'Guarded drill station for accurate holes.', learningUse: 'Teaches perpendicular drilling and speed control.', safetyNotes: ['Secure workpiece and keep sleeves clear.'], position: v(2.4, 1.15, -1.0), size: v(0.8, 1.9, 0.8), color: '#334155', accentColor: '#22C55E', metallic: 0.45, roughness: 0.38, interactive: true }
    ],
    hazards: [
      { id: 'carpentry-blade-risk', title: 'Blade Path Hazard', severity: 'high', visualCue: 'orange line through cutting zone', prevention: 'Clamp material and keep hands outside the blade path.', triggeredByAssetIds: ['carpentry-hand-saw', 'carpentry-drill-press'] },
      { id: 'carpentry-dust', title: 'Wood Dust Exposure', severity: 'medium', visualCue: 'dust haze near cutting tools', prevention: 'Wear dust mask and keep extraction on.', triggeredByAssetIds: ['carpentry-workbench'] }
    ],
    interactions: [
      { id: 'carpentry-mark-cut-inspect', title: 'Mark, Cut, Drill, and Inspect Timber Joint', description: 'Learner prepares a simple joint with accurate measurements.', assetIds: ['carpentry-workbench', 'carpentry-square-tape', 'carpentry-hand-saw', 'carpentry-drill-press'], requiredPpe: ['Safety goggles', 'Dust mask'], learnerAction: 'Measure twice, mark square, clamp timber, cut safely, drill pilot hole, inspect fit.', successCriteria: 'Cut is square, hole is aligned, and joint fits without visible gap.', evidencePrompt: 'Capture measurement mark and final joint alignment note.', points: 130, missionSteps: guidedMissionSteps('carpentry-mark-cut-inspect', ['carpentry-workbench', 'carpentry-square-tape', 'carpentry-hand-saw', 'carpentry-drill-press'], ['Safety goggles', 'Dust mask'], 'Capture measurement mark and final joint alignment note.', 130) }
    ]
  };

export default CarpentryWorkshopRealismPack;

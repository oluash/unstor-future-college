import type { WorkshopRealismPack } from '@/types/college';
import { guidedMissionSteps, v } from './common';

const FashionWorkshopRealismPack: WorkshopRealismPack = {
    trade: 'fashion',
    title: 'Fashion & Garment Studio Realism Pack',
    environmentSummary: 'A tailoring studio with sewing machines, mannequin, fabric rolls, cutting table, pattern tools, and finishing checks.',
    realismGoal: 'Train measurement accuracy, fabric handling, machine safety, seam control, and garment quality review.',
    palette: { floor: '#3B2F3F', wall: '#4C1D95', accent: '#F0ABFC', hazard: '#FB7185' },
    requiredPpe: ['Closed shoes', 'Finger guard awareness'],
    assets: [
      { id: 'fashion-pattern-table', name: 'Pattern Cutting Table', category: 'fixture', shape: 'bench', description: 'Large table with grid marks and pattern paper.', learningUse: 'Teaches measurement, drafting, and cutting layout.', safetyNotes: ['Keep scissors closed when not used.'], position: v(-1.4, 0.75, -1.15), size: v(3.2, 0.82, 1.35), color: '#F8FAFC', accentColor: '#C084FC', metallic: 0.05, roughness: 0.42, interactive: true },
      { id: 'fashion-fabric-rolls', name: 'Fabric Roll Rack', category: 'material', shape: 'fabric', description: 'Rack with different fabric colours and textures.', learningUse: 'Teaches fabric selection and grain direction.', safetyNotes: ['Store rolls securely.'], position: v(3.0, 1.15, -2.4), size: v(1.4, 1.8, 0.55), color: '#9333EA', accentColor: '#F9A8D4', metallic: 0.02, roughness: 0.76, interactive: true },
      { id: 'fashion-sewing-machine', name: 'Sewing Machine', category: 'machine', shape: 'machine', description: 'Training machine with needle guard and stitch controls.', learningUse: 'Teaches stitch setup and seam control.', safetyNotes: ['Keep fingers away from needle path.'], position: v(0.9, 1.0, -1.1), size: v(0.95, 0.72, 0.45), color: '#F8FAFC', accentColor: '#7C3AED', metallic: 0.32, roughness: 0.38, interactive: true },
      { id: 'fashion-mannequin', name: 'Fitting Mannequin', category: 'fixture', shape: 'fabric', description: 'Adjustable dress form for fitting and draping.', learningUse: 'Teaches fit assessment and garment proportion.', safetyNotes: ['Keep pins accounted for.'], position: v(-3.0, 1.25, -1.7), size: v(0.75, 1.8, 0.55), color: '#F5D0FE', accentColor: '#A855F7', metallic: 0.02, roughness: 0.68, interactive: true },
      { id: 'fashion-measure-scissors', name: 'Measuring Tape & Tailor Scissors', category: 'hand_tool', shape: 'tool', description: 'Essential measurement and cutting tools.', learningUse: 'Teaches body measurement and precise cutting.', safetyNotes: ['Cut away from body.'], position: v(-1.8, 1.16, -1.05), size: v(0.75, 0.12, 0.08), color: '#FDE68A', accentColor: '#111827', metallic: 0.38, roughness: 0.4, interactive: true }
    ],
    hazards: [{ id: 'fashion-needle-cut', title: 'Needle and Cutting Hazard', severity: 'medium', visualCue: 'pink warning glow around needle and scissors', prevention: 'Use finger clearance and close scissors when not cutting.', triggeredByAssetIds: ['fashion-sewing-machine', 'fashion-measure-scissors'] }],
    interactions: [{ id: 'fashion-measure-cut-sew', title: 'Measure, Cut Pattern, Sew Seam, and Fit Check', description: 'Learner completes a garment production mini-cycle.', assetIds: ['fashion-pattern-table', 'fashion-fabric-rolls', 'fashion-sewing-machine', 'fashion-mannequin'], requiredPpe: ['Closed shoes'], learnerAction: 'Measure, draft pattern, align fabric grain, cut safely, sew seam, inspect fit.', successCriteria: 'Measurements match, seam is straight, and fit check passes.', evidencePrompt: 'Capture measurement note and seam-quality result.', points: 135, missionSteps: guidedMissionSteps('fashion-measure-cut-sew', ['fashion-pattern-table', 'fashion-fabric-rolls', 'fashion-sewing-machine', 'fashion-mannequin'], ['Closed shoes'], 'Capture measurement note and seam-quality result.', 135) }]
  };

export default FashionWorkshopRealismPack;

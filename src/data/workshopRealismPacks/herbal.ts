import type { WorkshopRealismPack } from '@/types/college';
import { guidedMissionSteps, v } from './common';

const HerbalWorkshopRealismPack: WorkshopRealismPack = {
    trade: 'herbal',
    title: 'Herbal Medicine Processing Lab Realism Pack',
    environmentSummary: 'A respectful herbal processing lab with plant ID, drying, weighing, extraction, labelling, and hygiene controls.',
    realismGoal: 'Teach careful identification, dosage discipline, contamination prevention, and documentation.',
    palette: { floor: '#2F3A2E', wall: '#394F35', accent: '#86EFAC', hazard: '#F59E0B' },
    requiredPpe: ['Gloves', 'Lab coat', 'Mask'],
    assets: [
      { id: 'herbal-identification-bench', name: 'Plant Identification Bench', category: 'fixture', shape: 'bench', description: 'Bench with labelled plant samples and reference cards.', learningUse: 'Teaches safe plant recognition before processing.', safetyNotes: ['Never process unknown plant material.'], position: v(-1.5, 0.76, -1.1), size: v(2.8, 0.82, 1.1), color: '#3F6212', accentColor: '#86EFAC', metallic: 0.04, roughness: 0.72, interactive: true },
      { id: 'herbal-drying-rack', name: 'Drying Rack', category: 'fixture', shape: 'rack', description: 'Ventilated rack for controlled drying.', learningUse: 'Teaches post-harvest handling and contamination control.', safetyNotes: ['Keep batches labelled and separated.'], position: v(2.8, 1.25, -2.4), size: v(1.2, 2.0, 0.5), color: '#854D0E', accentColor: '#BEF264', metallic: 0.08, roughness: 0.72, interactive: true },
      { id: 'herbal-scale', name: 'Precision Scale', category: 'measuring', shape: 'screen', description: 'Digital scale for safe quantity control.', learningUse: 'Teaches accurate weighing and record keeping.', safetyNotes: ['Calibrate before use.'], position: v(-0.6, 1.08, -1.0), size: v(0.5, 0.2, 0.35), color: '#F8FAFC', accentColor: '#22C55E', metallic: 0.25, roughness: 0.32, interactive: true },
      { id: 'herbal-mortar', name: 'Mortar and Pestle', category: 'hand_tool', shape: 'glassware', description: 'Grinding tool for dried plant preparation.', learningUse: 'Teaches controlled reduction and cleaning between batches.', safetyNotes: ['Clean after every plant type.'], position: v(0.3, 1.05, -1.0), size: v(0.45, 0.25, 0.45), color: '#D1D5DB', accentColor: '#6B7280', metallic: 0.05, roughness: 0.58, interactive: true },
      { id: 'herbal-distillation-set', name: 'Extraction Glassware', category: 'machine', shape: 'glassware', description: 'Simple distillation/extraction demonstration set.', learningUse: 'Teaches safe extraction setup and temperature observation.', safetyNotes: ['Handle glassware carefully and avoid overheating.'], position: v(1.65, 1.1, -1.1), size: v(0.8, 0.9, 0.5), color: '#E0F2FE', accentColor: '#38BDF8', metallic: 0.05, roughness: 0.18, interactive: true }
    ],
    hazards: [{ id: 'herbal-misidentification', title: 'Plant Misidentification Risk', severity: 'high', visualCue: 'amber verification badge on plant samples', prevention: 'Confirm plant identity and label all batches before extraction.', triggeredByAssetIds: ['herbal-identification-bench'] }],
    interactions: [{ id: 'herbal-identify-weigh-extract', title: 'Identify, Weigh, Prepare, and Label Herbal Sample', description: 'Learner follows a safe herbal preparation workflow.', assetIds: ['herbal-identification-bench', 'herbal-scale', 'herbal-mortar', 'herbal-distillation-set'], requiredPpe: ['Gloves', 'Lab coat', 'Mask'], learnerAction: 'Identify plant, weigh sample, grind preparation, set extraction, label batch.', successCriteria: 'Plant identity is confirmed, weight is recorded, equipment is clean, and label is complete.', evidencePrompt: 'Capture plant ID, weight, and batch label details.', points: 135, missionSteps: guidedMissionSteps('herbal-identify-weigh-extract', ['herbal-identification-bench', 'herbal-scale', 'herbal-mortar', 'herbal-distillation-set'], ['Gloves', 'Lab coat', 'Mask'], 'Capture plant ID, weight, and batch label details.', 135) }]
  };

export default HerbalWorkshopRealismPack;

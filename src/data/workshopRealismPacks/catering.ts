import type { WorkshopRealismPack } from '@/types/college';
import { guidedMissionSteps, v } from './common';

const CateringWorkshopRealismPack: WorkshopRealismPack = {
    trade: 'catering',
    title: 'Catering Kitchen Realism Pack',
    environmentSummary: 'A professional training kitchen with prep, cooking, cleaning, temperature control, and food safety stations.',
    realismGoal: 'Make learners practice hygiene, time-temperature control, knife safety, and professional plating.',
    palette: { floor: '#263238', wall: '#F8FAFC', accent: '#F97316', hazard: '#EF4444' },
    requiredPpe: ['Chef coat', 'Hair net', 'Apron', 'Closed shoes'],
    assets: [
      { id: 'catering-hygiene-station', name: 'Handwash & Hygiene Station', category: 'safety', shape: 'cabinet', description: 'Sink with soap, sanitizer, towels, and hygiene checklist.', learningUse: 'Starts every food lesson with hygiene compliance.', safetyNotes: ['Wash hands before food contact.'], position: v(-3.1, 0.95, -2.4), size: v(1.2, 1.25, 0.55), color: '#E0F2FE', accentColor: '#0EA5E9', metallic: 0.2, roughness: 0.38, interactive: true },
      { id: 'catering-prep-table', name: 'Stainless Prep Table', category: 'fixture', shape: 'bench', description: 'Clean preparation table with colour-coded cutting board.', learningUse: 'Teaches mise en place and cross-contamination control.', safetyNotes: ['Keep raw and cooked items separated.'], position: v(-0.9, 0.75, -1.1), size: v(2.5, 0.82, 1.1), color: '#CBD5E1', accentColor: '#F97316', metallic: 0.65, roughness: 0.28, interactive: true },
      { id: 'catering-knife-set', name: 'Chef Knife Set', category: 'hand_tool', shape: 'tool', description: 'Knife kit and sharpening steel.', learningUse: 'Teaches safe grip, claw hand, and controlled cutting.', safetyNotes: ['Carry knife point down.'], position: v(-1.4, 1.22, -1.05), size: v(0.65, 0.12, 0.06), color: '#E5E7EB', accentColor: '#111827', metallic: 0.65, roughness: 0.24, interactive: true },
      { id: 'catering-stove', name: 'Training Stove', category: 'machine', shape: 'stove', description: 'Four-burner stove with visible heat zones.', learningUse: 'Teaches heat management and burn prevention.', safetyNotes: ['Turn handles inward and control flame.'], position: v(1.8, 0.85, -2.2), size: v(1.45, 1.0, 0.8), color: '#111827', accentColor: '#EF4444', metallic: 0.55, roughness: 0.35, interactive: true },
      { id: 'catering-thermometer', name: 'Food Thermometer', category: 'measuring', shape: 'tool', description: 'Probe thermometer for safe cooking verification.', learningUse: 'Teaches temperature-based food safety.', safetyNotes: ['Sanitize probe between uses.'], position: v(0.2, 1.16, -1.05), size: v(0.45, 0.08, 0.06), color: '#F8FAFC', accentColor: '#22C55E', metallic: 0.25, roughness: 0.32, interactive: true }
    ],
    hazards: [{ id: 'catering-cross-contamination', title: 'Cross-Contamination Risk', severity: 'high', visualCue: 'red outline between raw and ready-to-eat zones', prevention: 'Use separate boards, sanitize surfaces, and verify food temperature.', triggeredByAssetIds: ['catering-prep-table', 'catering-knife-set'] }],
    interactions: [{ id: 'catering-hygiene-prep-cook', title: 'Hygiene, Prep, Cook, and Verify Temperature', description: 'Learner completes a safe basic kitchen production flow.', assetIds: ['catering-hygiene-station', 'catering-prep-table', 'catering-knife-set', 'catering-stove', 'catering-thermometer'], requiredPpe: ['Chef coat', 'Hair net', 'Apron'], learnerAction: 'Wash hands, prep safely, cook under control, verify temperature, clean surface.', successCriteria: 'No cross-contamination, correct knife handling, and safe temperature recorded.', evidencePrompt: 'Capture final temperature and hygiene checklist status.', points: 135, missionSteps: guidedMissionSteps('catering-hygiene-prep-cook', ['catering-hygiene-station', 'catering-prep-table', 'catering-knife-set', 'catering-stove', 'catering-thermometer'], ['Chef coat', 'Hair net', 'Apron'], 'Capture final temperature and hygiene checklist status.', 135) }]
  };

export default CateringWorkshopRealismPack;

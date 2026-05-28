import type { WorkshopRealismPack } from '@/types/college';
import { guidedMissionSteps, v } from './common';

const AgricultureWorkshopRealismPack: WorkshopRealismPack = {
    trade: 'agriculture',
    title: 'Smart Agriculture Field Realism Pack',
    environmentSummary: 'A farm practice zone with soil testing, seedling trays, irrigation, compost, and crop observation.',
    realismGoal: 'Teach practical rural agriculture through soil health, planting depth, watering discipline, and record keeping.',
    palette: { floor: '#3F4F2F', wall: '#49683D', accent: '#84CC16', hazard: '#F59E0B' },
    requiredPpe: ['Gloves', 'Boots', 'Sun hat'],
    assets: [
      { id: 'agriculture-soil-bed', name: 'Raised Soil Bed', category: 'fixture', shape: 'soil_bed', description: 'Raised bed with labelled test zones.', learningUse: 'Teaches soil preparation and planting depth.', safetyNotes: ['Use gloves when handling soil.'], position: v(-1.8, 0.3, -1.4), size: v(2.8, 0.45, 1.4), color: '#5D4037', accentColor: '#84CC16', metallic: 0.0, roughness: 0.95, interactive: true },
      { id: 'agriculture-ph-kit', name: 'Soil pH Test Kit', category: 'measuring', shape: 'tool', description: 'Testing tray, colour chart, and soil sample cup.', learningUse: 'Teaches soil diagnosis before planting.', safetyNotes: ['Do not ingest test fluid.'], position: v(-0.65, 0.9, -1.25), size: v(0.55, 0.18, 0.25), color: '#FDE68A', accentColor: '#22C55E', metallic: 0.05, roughness: 0.52, interactive: true },
      { id: 'agriculture-seed-tray', name: 'Seedling Tray', category: 'material', shape: 'plant', description: 'Tray with seedling cells and labels.', learningUse: 'Teaches seed spacing and early growth observation.', safetyNotes: ['Label varieties clearly.'], position: v(0.55, 0.82, -1.25), size: v(0.8, 0.18, 0.45), color: '#14532D', accentColor: '#86EFAC', metallic: 0.0, roughness: 0.75, interactive: true },
      { id: 'agriculture-watering-can', name: 'Watering Can', category: 'hand_tool', shape: 'tool', description: 'Manual watering can for controlled irrigation.', learningUse: 'Teaches water quantity and timing.', safetyNotes: ['Avoid overwatering and slippery paths.'], position: v(1.85, 0.55, -0.75), size: v(0.65, 0.45, 0.45), color: '#0EA5E9', accentColor: '#BAE6FD', metallic: 0.2, roughness: 0.45, interactive: true },
      { id: 'agriculture-irrigation-line', name: 'Drip Irrigation Line', category: 'fixture', shape: 'pipe', description: 'Drip line across crop bed.', learningUse: 'Teaches water-efficient irrigation setup.', safetyNotes: ['Avoid tripping over loose tubing.'], position: v(1.8, 0.38, -1.4), size: v(2.4, 0.08, 0.08), color: '#111827', accentColor: '#38BDF8', metallic: 0.05, roughness: 0.5, interactive: true }
    ],
    hazards: [{ id: 'agriculture-chemical-contact', title: 'Soil Test Chemical Contact', severity: 'medium', visualCue: 'amber label on pH kit', prevention: 'Wear gloves and keep test chemicals away from children.', triggeredByAssetIds: ['agriculture-ph-kit'] }],
    interactions: [{ id: 'agriculture-test-plant-water', title: 'Test Soil, Plant Seedling, and Set Irrigation', description: 'Learner prepares a crop bed from diagnosis to watering.', assetIds: ['agriculture-soil-bed', 'agriculture-ph-kit', 'agriculture-seed-tray', 'agriculture-watering-can'], requiredPpe: ['Gloves', 'Boots'], learnerAction: 'Test pH, prepare soil, plant seedling at correct depth, water carefully, record condition.', successCriteria: 'pH is recorded, seedling spacing is correct, and watering is controlled.', evidencePrompt: 'Capture pH result and crop-bed observation.', points: 125, missionSteps: guidedMissionSteps('agriculture-test-plant-water', ['agriculture-soil-bed', 'agriculture-ph-kit', 'agriculture-seed-tray', 'agriculture-watering-can'], ['Gloves', 'Boots'], 'Capture pH result and crop-bed observation.', 125) }]
  };

export default AgricultureWorkshopRealismPack;

import type { WorkshopRealismPack } from '@/types/college';
import { guidedMissionSteps, v } from './common';

const WeldingWorkshopRealismPack: WorkshopRealismPack = {
    trade: 'welding',
    title: 'Welding Bay Realism Pack',
    environmentSummary: 'A protected welding bay with welding machine, metal table, fume extraction, grinder, PPE, and spark safety.',
    realismGoal: 'Train learners to respect PPE, heat, ventilation, machine settings, and weld quality inspection.',
    palette: { floor: '#2B3036', wall: '#1F2933', accent: '#38BDF8', hazard: '#FF5C35' },
    requiredPpe: ['Welding mask', 'Leather gloves', 'Apron', 'Safety boots'],
    assets: [
      { id: 'welding-machine', name: 'MIG Welding Machine', category: 'machine', shape: 'machine', description: 'Welding unit with current/voltage controls.', learningUse: 'Teaches power settings and safe startup.', safetyNotes: ['Check ground clamp before arc.'], position: v(-2.6, 0.85, -1.2), size: v(0.85, 1.25, 0.75), color: '#0F172A', accentColor: '#38BDF8', metallic: 0.48, roughness: 0.35, interactive: true },
      { id: 'welding-table', name: 'Slatted Metal Welding Table', category: 'fixture', shape: 'bench', description: 'Grounded steel table with clamps and metal plates.', learningUse: 'Teaches alignment, tack welds, and bead control.', safetyNotes: ['Metal remains hot after welding.'], position: v(0, 0.6, -1.15), size: v(2.4, 0.72, 1.2), color: '#475569', accentColor: '#94A3B8', metallic: 0.75, roughness: 0.28, interactive: true },
      { id: 'welding-mask-rack', name: 'Helmet & Gloves Rack', category: 'ppe', shape: 'rack', description: 'Rack with welding mask, gloves, and apron.', learningUse: 'Forces PPE selection before arc simulation.', safetyNotes: ['Never strike arc without mask.'], position: v(2.8, 1.15, -2.4), size: v(1.0, 1.9, 0.4), color: '#111827', accentColor: '#F97316', metallic: 0.18, roughness: 0.5, interactive: true },
      { id: 'welding-grinder', name: 'Angle Grinder', category: 'power_tool', shape: 'tool', description: 'Hand grinder for cleaning and finishing welds.', learningUse: 'Teaches post-weld cleanup and spark awareness.', safetyNotes: ['Use face shield and guard.'], position: v(1.0, 1.0, -1.05), size: v(0.55, 0.22, 0.22), color: '#F59E0B', accentColor: '#111827', metallic: 0.45, roughness: 0.35, interactive: true },
      { id: 'welding-fume-extractor', name: 'Fume Extractor', category: 'safety', shape: 'cylinder', description: 'Adjustable extraction arm above welding table.', learningUse: 'Teaches ventilation setup before welding.', safetyNotes: ['Position extractor close to fume source.'], position: v(-1.0, 2.2, -2.0), size: v(0.6, 2.0, 0.6), color: '#334155', accentColor: '#22C55E', metallic: 0.5, roughness: 0.38, interactive: true }
    ],
    hazards: [
      { id: 'welding-arc-flash', title: 'Arc Flash Hazard', severity: 'critical', visualCue: 'white-blue arc warning bloom', prevention: 'Wear welding mask and warn nearby learners before striking arc.', triggeredByAssetIds: ['welding-machine', 'welding-table'] },
      { id: 'welding-fume', title: 'Welding Fume Exposure', severity: 'high', visualCue: 'smoke plume above weld seam', prevention: 'Start fume extractor and maintain ventilation.', triggeredByAssetIds: ['welding-fume-extractor'] }
    ],
    interactions: [
      { id: 'welding-set-tack-bead', title: 'Set Machine, Tack, Run Bead, and Inspect', description: 'Learner completes a controlled fillet-weld practice.', assetIds: ['welding-machine', 'welding-mask-rack', 'welding-table', 'welding-fume-extractor'], requiredPpe: ['Welding mask', 'Leather gloves', 'Apron'], learnerAction: 'Select PPE, turn on ventilation, set current, tack plates, run bead, inspect finish.', successCriteria: 'Ventilation is active, settings are suitable, bead path is continuous, and slag is cleaned.', evidencePrompt: 'Capture bead quality notes: continuity, heat control, and visible defects.', points: 160, missionSteps: guidedMissionSteps('welding-set-tack-bead', ['welding-machine', 'welding-mask-rack', 'welding-table', 'welding-fume-extractor'], ['Welding mask', 'Leather gloves', 'Apron'], 'Capture bead quality notes: continuity, heat control, and visible defects.', 160) }
    ]
  };

export default WeldingWorkshopRealismPack;

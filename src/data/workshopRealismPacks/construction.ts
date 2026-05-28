import type { WorkshopRealismPack } from '@/types/college';
import { guidedMissionSteps, v } from './common';

const ConstructionWorkshopRealismPack: WorkshopRealismPack = {
    trade: 'construction',
    title: 'Construction Site Skills Realism Pack',
    environmentSummary: 'A controlled masonry and concrete training bay with brick lines, levels, mortar, scaffold safety, and site signage.',
    realismGoal: 'Teach safe site discipline, measurement, alignment, and practical building quality checks.',
    palette: { floor: '#6B5A43', wall: '#4A4037', accent: '#F59E0B', hazard: '#EF4444' },
    requiredPpe: ['Hard hat', 'High-vis vest', 'Safety boots', 'Gloves'],
    assets: [
      { id: 'construction-brick-stack', name: 'Brick Stack', category: 'material', shape: 'box', description: 'Organized brick pallet for masonry practice.', learningUse: 'Teaches material handling and bond planning.', safetyNotes: ['Stack below shoulder height.'], position: v(-3.0, 0.65, -1.8), size: v(1.2, 1.0, 1.0), color: '#B45309', accentColor: '#7C2D12', metallic: 0.02, roughness: 0.85, interactive: true },
      { id: 'construction-mortar-tray', name: 'Mortar Mixing Tray', category: 'fixture', shape: 'box', description: 'Low tray for mixing and controlling mortar consistency.', learningUse: 'Teaches mixing ratio and workability.', safetyNotes: ['Avoid cement contact with skin.'], position: v(-1.4, 0.35, -0.9), size: v(1.4, 0.28, 0.9), color: '#6B7280', accentColor: '#D1D5DB', metallic: 0.2, roughness: 0.66, interactive: true },
      { id: 'construction-trowel-level', name: 'Trowel and Spirit Level', category: 'hand_tool', shape: 'tool', description: 'Core masonry hand tools for laying and checking brickwork.', learningUse: 'Teaches mortar spread, alignment, and level checking.', safetyNotes: ['Carry pointed tools downward.'], position: v(0.0, 0.95, -1.0), size: v(0.7, 0.16, 0.12), color: '#CBD5E1', accentColor: '#22C55E', metallic: 0.45, roughness: 0.38, interactive: true },
      { id: 'construction-wall-line', name: 'Practice Wall Line', category: 'fixture', shape: 'wall_panel', description: 'Part-built brick wall with string line guide.', learningUse: 'Teaches course level and bond accuracy.', safetyNotes: ['Keep walkway clear of loose bricks.'], position: v(1.6, 0.85, -1.6), size: v(2.4, 1.3, 0.32), color: '#92400E', accentColor: '#FBBF24', metallic: 0.02, roughness: 0.8, interactive: true },
      { id: 'construction-safety-sign', name: 'Site Safety Signage', category: 'safety', shape: 'signage', description: 'Mandatory PPE and restricted-area signage.', learningUse: 'Reinforces site rules before activity.', safetyNotes: ['Read before entering active zone.'], position: v(3.4, 1.6, -2.7), size: v(0.9, 1.1, 0.08), color: '#FACC15', accentColor: '#111827', metallic: 0.08, roughness: 0.48, interactive: true }
    ],
    hazards: [{ id: 'construction-falling-material', title: 'Falling / Loose Material', severity: 'high', visualCue: 'red exclusion zone near wall line', prevention: 'Wear hard hat and keep material stacked safely.', triggeredByAssetIds: ['construction-brick-stack', 'construction-wall-line'] }],
    interactions: [{ id: 'construction-lay-level-course', title: 'Mix Mortar, Lay Brick, and Check Level', description: 'Learner lays a short accurate brick course.', assetIds: ['construction-brick-stack', 'construction-mortar-tray', 'construction-trowel-level', 'construction-wall-line'], requiredPpe: ['Hard hat', 'High-vis vest', 'Safety boots'], learnerAction: 'Prepare mortar, spread bed, place brick, tap level, check line.', successCriteria: 'Course is level, aligned, and mortar joint is consistent.', evidencePrompt: 'Capture level reading and wall-line alignment note.', points: 130, missionSteps: guidedMissionSteps('construction-lay-level-course', ['construction-brick-stack', 'construction-mortar-tray', 'construction-trowel-level', 'construction-wall-line'], ['Hard hat', 'High-vis vest', 'Safety boots'], 'Capture level reading and wall-line alignment note.', 130) }]
  };

export default ConstructionWorkshopRealismPack;

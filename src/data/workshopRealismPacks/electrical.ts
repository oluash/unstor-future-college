import type { WorkshopRealismPack } from '@/types/college';
import { guidedMissionSteps, v } from './common';

const ElectricalWorkshopRealismPack: WorkshopRealismPack = {
    trade: 'electrical',
    title: 'Electrical Installation Workshop Realism Pack',
    environmentSummary: 'A supervised wiring lab with breaker panels, lockout tags, sockets, conduit, and test equipment.',
    realismGoal: 'Make every electrical lesson begin with isolation, testing, PPE, and deliberate safe tool choice.',
    palette: { floor: '#202A36', wall: '#2F3A48', accent: '#5CC8FF', hazard: '#FFCC33' },
    requiredPpe: ['Insulated gloves', 'Safety goggles', 'Rubber sole boots'],
    assets: [
      { id: 'electrical-breaker-board', name: 'Breaker Training Board', category: 'fixture', shape: 'wall_panel', description: 'Wall-mounted distribution board with labelled circuits.', learningUse: 'Teaches circuit identification and safe isolation.', safetyNotes: ['Always isolate before opening panel.'], position: v(-2.6, 1.8, -3), size: v(1.4, 1.6, 0.18), color: '#263238', accentColor: '#5CC8FF', metallic: 0.45, roughness: 0.4, interactive: true },
      { id: 'electrical-lockout-kit', name: 'Lockout / Tagout Kit', category: 'safety', shape: 'cabinet', description: 'Padlocks, tags, and warning labels for isolation practice.', learningUse: 'Reinforces zero-energy safety procedure.', safetyNotes: ['Apply before testing live status.'], position: v(-3.7, 1.0, -2.75), size: v(0.75, 1.0, 0.35), color: '#B91C1C', accentColor: '#FACC15', metallic: 0.15, roughness: 0.55, interactive: true },
      { id: 'electrical-multimeter', name: 'Digital Multimeter', category: 'measuring', shape: 'screen', description: 'Voltage, resistance, and continuity testing device.', learningUse: 'Confirms whether a circuit is safe before touch.', safetyNotes: ['Check probe rating before use.'], position: v(-0.75, 1.05, -1.15), size: v(0.42, 0.62, 0.12), color: '#111827', accentColor: '#22C55E', metallic: 0.1, roughness: 0.35, interactive: true },
      { id: 'electrical-socket-box', name: 'Socket Practice Box', category: 'fixture', shape: 'box', description: 'Training socket box with visible terminals.', learningUse: 'Teaches live, neutral, earth routing and terminal tightening.', safetyNotes: ['Never wire while energized.'], position: v(0.95, 1.08, -1.2), size: v(0.75, 0.45, 0.22), color: '#E5E7EB', accentColor: '#0EA5E9', metallic: 0.1, roughness: 0.45, interactive: true },
      { id: 'electrical-cable-reel', name: 'Cable Reel', category: 'material', shape: 'cylinder', description: 'Colour-coded cable reel for practice wiring.', learningUse: 'Teaches wire selection, stripping, and routing.', safetyNotes: ['Avoid trip hazards from loose cable.'], position: v(2.55, 0.65, -1.8), size: v(0.85, 0.85, 0.85), color: '#3B82F6', accentColor: '#F59E0B', metallic: 0.25, roughness: 0.5, interactive: true }
    ],
    hazards: [
      { id: 'electrical-live-circuit', title: 'Possible Live Circuit', severity: 'critical', visualCue: 'yellow warning pulse around breaker and socket', prevention: 'Use lockout and verify zero voltage before contact.', triggeredByAssetIds: ['electrical-breaker-board', 'electrical-socket-box'] }
    ],
    interactions: [
      { id: 'electrical-safe-socket-wire', title: 'Isolate, Test, and Wire a Socket', description: 'Learner performs a safe socket wiring procedure.', assetIds: ['electrical-breaker-board', 'electrical-lockout-kit', 'electrical-multimeter', 'electrical-socket-box'], requiredPpe: ['Insulated gloves', 'Safety goggles'], learnerAction: 'Lock out breaker, test for voltage, wire socket terminals, inspect polarity.', successCriteria: 'Voltage test is safe, conductors are correctly positioned, and polarity inspection passes.', evidencePrompt: 'Capture a wiring inspection record showing live, neutral, and earth placement.', points: 140, missionSteps: guidedMissionSteps('electrical-safe-socket-wire', ['electrical-breaker-board', 'electrical-lockout-kit', 'electrical-multimeter', 'electrical-socket-box'], ['Insulated gloves', 'Safety goggles'], 'Capture a wiring inspection record showing live, neutral, and earth placement.', 140) }
    ]
  };

export default ElectricalWorkshopRealismPack;

import type { WorkshopRealismPack } from '@/types/college';
import { guidedMissionSteps, v } from './common';

const PlumbingWorkshopRealismPack: WorkshopRealismPack = {
    trade: 'plumbing',
    title: 'E-Plumbing Workshop Realism Pack',
    environmentSummary: 'A clean industrial plumbing bay with copper/PVC pipe stations, pressure testing, leak diagnosis, and hot-work safety.',
    realismGoal: 'Learners should feel they are standing at a professional pipe-fitting bench where every tool has a safe practical purpose.',
    palette: { floor: '#263238', wall: '#38444C', accent: '#28B7A8', hazard: '#FFB020' },
    requiredPpe: ['Safety goggles', 'Cut-resistant gloves', 'Safety boots', 'Apron'],
    assets: [
      { id: 'plumbing-pipe-bench', name: 'Pipe-Fitting Bench', category: 'fixture', shape: 'bench', description: 'Heavy bench with vice, pipe slots, and calibration marks.', learningUse: 'Holds pipe while learners measure, cut, deburr, and assemble fittings.', safetyNotes: ['Keep hands clear of clamping point.'], position: v(-2.4, 0.55, -1.3), size: v(3.2, 0.7, 1.1), color: '#37474F', accentColor: '#28B7A8', metallic: 0.35, roughness: 0.48, interactive: true, requiredFor: ['pipe-cut', 'joint-assembly'] },
      { id: 'plumbing-copper-rack', name: 'Copper & PVC Pipe Rack', category: 'material', shape: 'rack', description: 'Vertical rack holding labelled copper and PVC pipe lengths.', learningUse: 'Introduces material selection and diameter recognition.', safetyNotes: ['Lift long pipe with two hands.'], position: v(2.7, 1.2, -2.4), size: v(1.3, 2.2, 0.45), color: '#6D4C41', accentColor: '#D5844A', metallic: 0.2, roughness: 0.55, interactive: true },
      { id: 'plumbing-cutter', name: 'Rotary Pipe Cutter', category: 'hand_tool', shape: 'tool', description: 'Compact cutter with circular blade and tightening knob.', learningUse: 'Teaches controlled circular cutting without crushing pipe.', safetyNotes: ['Do not touch the blade edge.'], position: v(-1.6, 1.05, -1.28), size: v(0.45, 0.18, 0.18), color: '#B0BEC5', accentColor: '#F4511E', metallic: 0.65, roughness: 0.24, interactive: true, requiredFor: ['pipe-cut'] },
      { id: 'plumbing-torch', name: 'Soldering Torch Station', category: 'power_tool', shape: 'cylinder', description: 'Bench-mounted torch station with flame guard and regulator.', learningUse: 'Simulates controlled soldering and heat awareness.', safetyNotes: ['Check ventilation.', 'Keep flame away from insulation.'], position: v(0.45, 1.0, -1.32), size: v(0.35, 0.8, 0.35), color: '#1E293B', accentColor: '#FF7043', metallic: 0.58, roughness: 0.3, interactive: true, requiredFor: ['solder-joint'] },
      { id: 'plumbing-pressure-gauge', name: 'Pressure Test Gauge', category: 'measuring', shape: 'screen', description: 'Analogue gauge and valve block for pressure testing.', learningUse: 'Shows whether the assembled pipe circuit leaks under pressure.', safetyNotes: ['Increase pressure gradually.'], position: v(1.55, 1.15, -1.35), size: v(0.55, 0.45, 0.18), color: '#ECEFF1', accentColor: '#1565C0', metallic: 0.3, roughness: 0.32, interactive: true, requiredFor: ['pressure-test'] },
      { id: 'plumbing-leak-basin', name: 'Leak Detection Basin', category: 'fixture', shape: 'box', description: 'Water basin with drain grid for safe leak testing.', learningUse: 'Allows visual leak detection without flooding the workshop.', safetyNotes: ['Clean spilled water immediately.'], position: v(2.15, 0.42, 1.25), size: v(2.0, 0.55, 1.1), color: '#0F766E', accentColor: '#7DD3FC', metallic: 0.12, roughness: 0.35, interactive: true }
    ],
    hazards: [
      { id: 'plumbing-hot-work', title: 'Open Flame / Hot Pipe', severity: 'high', visualCue: 'amber heat glow around soldering area', prevention: 'Wear gloves, clear flammable material, and use heat shield before soldering.', triggeredByAssetIds: ['plumbing-torch'] },
      { id: 'plumbing-slip', title: 'Wet Floor Slip Hazard', severity: 'medium', visualCue: 'blue reflective water patch near basin', prevention: 'Keep basin area dry and report leaks immediately.', triggeredByAssetIds: ['plumbing-leak-basin'] }
    ],
    interactions: [
      { id: 'plumbing-measure-cut-fit', title: 'Measure, Cut, Fit, and Pressure-Test Pipe', description: 'Complete a realistic pipe repair from measurement to leak verification.', assetIds: ['plumbing-pipe-bench', 'plumbing-cutter', 'plumbing-torch', 'plumbing-pressure-gauge'], requiredPpe: ['Safety goggles', 'Cut-resistant gloves'], learnerAction: 'Select pipe, clamp it, cut square, assemble joint, apply heat safely, and read pressure gauge.', successCriteria: 'Pipe is cut square, joint is sealed, and pressure stays stable for the test interval.', evidencePrompt: 'Capture the final gauge reading and a short note explaining leak-test result.', points: 120, missionSteps: guidedMissionSteps('plumbing-measure-cut-fit', ['plumbing-pipe-bench', 'plumbing-cutter', 'plumbing-torch', 'plumbing-pressure-gauge'], ['Safety goggles', 'Cut-resistant gloves'], 'Capture the final gauge reading and a short note explaining leak-test result.', 120) }
    ]
  };

export default PlumbingWorkshopRealismPack;

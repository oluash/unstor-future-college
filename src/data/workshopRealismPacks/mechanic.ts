import type { WorkshopRealismPack } from '@/types/college';
import { guidedMissionSteps, v } from './common';

const MechanicWorkshopRealismPack: WorkshopRealismPack = {
    trade: 'mechanic',
    title: 'Automotive Mechanic Garage Realism Pack',
    environmentSummary: 'A compact garage with vehicle bay, jack stands, diagnostic scanner, engine service tools, and fluid safety.',
    realismGoal: 'Make learners follow safe vehicle support, diagnosis, tool selection, and evidence-based repair confirmation.',
    palette: { floor: '#2B2F33', wall: '#343A40', accent: '#E11D48', hazard: '#FBBF24' },
    requiredPpe: ['Safety goggles', 'Mechanic gloves', 'Safety boots'],
    assets: [
      { id: 'mechanic-engine-bay', name: 'Training Engine Bay', category: 'machine', shape: 'vehicle', description: 'Front vehicle mock-up with open bonnet and labelled engine zones.', learningUse: 'Teaches inspection and component identification.', safetyNotes: ['Keep hands away from moving belts.'], position: v(0, 0.85, -1.7), size: v(3.2, 1.3, 2.1), color: '#111827', accentColor: '#E11D48', metallic: 0.42, roughness: 0.38, interactive: true },
      { id: 'mechanic-jack-stand', name: 'Jack Stand Pair', category: 'safety', shape: 'tool', description: 'Rated stands for safe lifted-vehicle work.', learningUse: 'Reinforces never working under unsupported vehicles.', safetyNotes: ['Use on level ground only.'], position: v(-2.8, 0.45, 0.3), size: v(0.5, 0.75, 0.5), color: '#F59E0B', accentColor: '#111827', metallic: 0.5, roughness: 0.4, interactive: true },
      { id: 'mechanic-obd-scanner', name: 'OBD Diagnostic Scanner', category: 'digital', shape: 'screen', description: 'Scanner for reading vehicle fault codes.', learningUse: 'Teaches diagnosis before replacing parts.', safetyNotes: ['Do not route cable near pedals during operation.'], position: v(-1.4, 1.0, -0.65), size: v(0.42, 0.55, 0.12), color: '#0F172A', accentColor: '#22C55E', metallic: 0.1, roughness: 0.35, interactive: true },
      { id: 'mechanic-tool-trolley', name: 'Professional Tool Trolley', category: 'fixture', shape: 'cabinet', description: 'Drawer trolley with spanners, sockets, and torque wrench.', learningUse: 'Teaches correct tool choice and organized workflow.', safetyNotes: ['Close drawers after selecting tools.'], position: v(2.9, 0.85, -0.4), size: v(0.95, 1.1, 0.55), color: '#B91C1C', accentColor: '#E5E7EB', metallic: 0.35, roughness: 0.42, interactive: true },
      { id: 'mechanic-fluid-station', name: 'Fluid Safety Station', category: 'consumable', shape: 'cabinet', description: 'Oil, coolant, drain pan, and spill kit.', learningUse: 'Teaches fluid identification and spill management.', safetyNotes: ['Clean spills immediately and label containers.'], position: v(3.4, 0.9, -2.5), size: v(1.0, 1.2, 0.45), color: '#334155', accentColor: '#38BDF8', metallic: 0.18, roughness: 0.5, interactive: true }
    ],
    hazards: [
      { id: 'mechanic-unsupported-vehicle', title: 'Unsupported Vehicle Hazard', severity: 'critical', visualCue: 'red warning under vehicle lift point', prevention: 'Confirm jack stands before under-vehicle inspection.', triggeredByAssetIds: ['mechanic-engine-bay', 'mechanic-jack-stand'] },
      { id: 'mechanic-fluid-spill', title: 'Fluid Slip / Contamination', severity: 'medium', visualCue: 'shiny dark spill patch near fluid station', prevention: 'Use drain pan and spill kit immediately.', triggeredByAssetIds: ['mechanic-fluid-station'] }
    ],
    interactions: [
      { id: 'mechanic-diagnose-secure-repair', title: 'Secure Vehicle, Scan Fault, and Confirm Repair', description: 'Learner follows a diagnosis-first repair procedure.', assetIds: ['mechanic-engine-bay', 'mechanic-jack-stand', 'mechanic-obd-scanner', 'mechanic-tool-trolley'], requiredPpe: ['Safety goggles', 'Mechanic gloves'], learnerAction: 'Secure vehicle, read fault code, choose tool, inspect component, record repair confirmation.', successCriteria: 'Vehicle is supported, code is identified, and repair evidence matches diagnosis.', evidencePrompt: 'Capture the fault code and the final confirmation note.', points: 145, missionSteps: guidedMissionSteps('mechanic-diagnose-secure-repair', ['mechanic-engine-bay', 'mechanic-jack-stand', 'mechanic-obd-scanner', 'mechanic-tool-trolley'], ['Safety goggles', 'Mechanic gloves'], 'Capture the fault code and the final confirmation note.', 145) }
    ]
  };

export default MechanicWorkshopRealismPack;

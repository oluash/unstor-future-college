import type { WorkshopRealismPack } from '@/types/college';
import { guidedMissionSteps, v } from './common';

const IctWorkshopRealismPack: WorkshopRealismPack = {
    trade: 'ict',
    title: 'ICT Hardware & Network Lab Realism Pack',
    environmentSummary: 'A digital repair and networking lab with ESD mat, motherboard, router, switch, laptop, and diagnostic tools.',
    realismGoal: 'Teach learners to diagnose, connect, configure, and protect electronic systems safely.',
    palette: { floor: '#111827', wall: '#1E293B', accent: '#7C3AED', hazard: '#F59E0B' },
    requiredPpe: ['ESD wrist strap', 'Safety glasses'],
    assets: [
      { id: 'ict-esd-bench', name: 'ESD Repair Bench', category: 'fixture', shape: 'bench', description: 'Electronics bench with anti-static mat.', learningUse: 'Teaches safe hardware handling.', safetyNotes: ['Connect wrist strap before touching boards.'], position: v(-1.8, 0.75, -1.15), size: v(2.8, 0.8, 1.1), color: '#1F2937', accentColor: '#7C3AED', metallic: 0.24, roughness: 0.45, interactive: true },
      { id: 'ict-motherboard', name: 'Motherboard Trainer', category: 'digital', shape: 'screen', description: 'Training motherboard with RAM, storage, and labelled ports.', learningUse: 'Teaches component recognition and careful installation.', safetyNotes: ['Handle by edges only.'], position: v(-1.85, 1.05, -1.05), size: v(0.9, 0.55, 0.08), color: '#065F46', accentColor: '#A78BFA', metallic: 0.1, roughness: 0.42, interactive: true },
      { id: 'ict-network-switch', name: 'Network Switch', category: 'digital', shape: 'screen', description: 'Switch with labelled ports and link lights.', learningUse: 'Teaches cabling and network topology.', safetyNotes: ['Route cables to avoid trip hazards.'], position: v(0.35, 1.0, -1.1), size: v(0.85, 0.22, 0.3), color: '#0F172A', accentColor: '#22C55E', metallic: 0.28, roughness: 0.36, interactive: true },
      { id: 'ict-router', name: 'Training Router', category: 'digital', shape: 'box', description: 'Router for wireless and WAN configuration practice.', learningUse: 'Teaches basic network configuration.', safetyNotes: ['Use safe demo credentials only.'], position: v(1.35, 1.0, -1.1), size: v(0.65, 0.18, 0.35), color: '#111827', accentColor: '#38BDF8', metallic: 0.22, roughness: 0.4, interactive: true },
      { id: 'ict-laptop-console', name: 'Laptop Console', category: 'digital', shape: 'screen', description: 'Laptop for diagnostics and configuration.', learningUse: 'Teaches command/configuration verification.', safetyNotes: ['Keep liquids away from electronics.'], position: v(2.5, 1.0, -1.2), size: v(0.9, 0.55, 0.08), color: '#0F172A', accentColor: '#F8FAFC', metallic: 0.35, roughness: 0.28, interactive: true }
    ],
    hazards: [{ id: 'ict-esd-damage', title: 'Electrostatic Discharge Damage', severity: 'high', visualCue: 'purple static warning near motherboard', prevention: 'Use ESD wrist strap and anti-static mat before handling boards.', triggeredByAssetIds: ['ict-esd-bench', 'ict-motherboard'] }],
    interactions: [{ id: 'ict-esd-network-config', title: 'ESD Check, Hardware Inspect, and Network Configure', description: 'Learner handles hardware safely and brings a small network online.', assetIds: ['ict-esd-bench', 'ict-motherboard', 'ict-network-switch', 'ict-router', 'ict-laptop-console'], requiredPpe: ['ESD wrist strap'], learnerAction: 'Connect ESD strap, inspect board, patch network, open console, verify link status.', successCriteria: 'ESD check passes, link lights are active, and network configuration is recorded.', evidencePrompt: 'Capture link status and configuration summary.', points: 145, missionSteps: guidedMissionSteps('ict-esd-network-config', ['ict-esd-bench', 'ict-motherboard', 'ict-network-switch', 'ict-router', 'ict-laptop-console'], ['ESD wrist strap'], 'Capture link status and configuration summary.', 145) }]
  };

export default IctWorkshopRealismPack;

import type { WorkshopMissionStepDef } from '@/types/college';

export const v = (x: number, y: number, z: number) => ({ x, y, z });

export const guidedMissionSteps = (
  interactionId: string,
  assetIds: string[],
  requiredPpe: string[],
  evidencePrompt: string,
  totalPoints: number,
): WorkshopMissionStepDef[] => [
  {
    id: `${interactionId}-ppe-briefing`,
    title: 'PPE and hazard briefing',
    instruction: 'Confirm the protective gear, identify the main hazard in the bay, and explain why the work area is safe to begin.',
    requiredAssetIds: assetIds.slice(0, 1),
    requiredPpe,
    safetyFocus: 'No practical work starts until PPE and hazard awareness are confirmed.',
    tutorFeedback: 'Good workshop discipline begins before touching the first tool. State the hazard, protect yourself, then proceed.',
    evidencePrompt: 'Record the PPE selected and the hazard control used before starting.',
    points: Math.max(10, Math.round(totalPoints * 0.2)),
  },
  {
    id: `${interactionId}-tool-selection`,
    title: 'Select and inspect the right tools',
    instruction: 'Select the required tools or station equipment, inspect visible condition, and check that each item matches the task.',
    requiredAssetIds: assetIds.slice(0, Math.min(2, assetIds.length)),
    requiredPpe,
    safetyFocus: 'Wrong or damaged tools create poor work and preventable injury.',
    tutorFeedback: 'You are learning like a professional: choose deliberately, inspect condition, and only then use the tool.',
    points: Math.max(10, Math.round(totalPoints * 0.25)),
  },
  {
    id: `${interactionId}-guided-practice`,
    title: 'Perform the guided practical task',
    instruction: 'Follow the practical sequence slowly, keep the work area organized, and use each selected item only for its intended purpose.',
    requiredAssetIds: assetIds,
    requiredPpe,
    safetyFocus: 'Maintain control of body position, tool direction, heat, electricity, sharp edges, or contamination depending on the trade.',
    tutorFeedback: 'This is the skill-building step. Accuracy and safety count more than speed.',
    points: Math.max(20, Math.round(totalPoints * 0.35)),
  },
  {
    id: `${interactionId}-inspect-evidence`,
    title: 'Inspect result and capture evidence',
    instruction: 'Compare the finished work against the success criteria and prepare a short assessment record.',
    requiredAssetIds: assetIds.slice(-Math.min(2, assetIds.length)),
    requiredPpe,
    safetyFocus: 'Inspection prevents hidden faults from becoming real workplace risk.',
    tutorFeedback: 'A skilled learner proves the result, explains what was checked, and records evidence for review.',
    evidencePrompt,
    points: Math.max(10, Math.round(totalPoints * 0.2)),
  },
];

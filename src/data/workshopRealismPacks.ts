import type { TradeId, WorkshopRealismPack } from '@/types/college';

export interface WorkshopRealismPackSummary extends Pick<WorkshopRealismPack, 'trade' | 'title' | 'environmentSummary' | 'realismGoal' | 'palette' | 'requiredPpe'> {
  assetCount: number;
  hazardCount: number;
  interactionCount: number;
}

export const WORKSHOP_REALISM_PACK_SUMMARIES: WorkshopRealismPackSummary[] = [
  { trade: 'plumbing', title: 'E-Plumbing Workshop Realism Pack', environmentSummary: 'A clean industrial plumbing bay with copper/PVC pipe stations, pressure testing, leak diagnosis, and hot-work safety.', realismGoal: 'Learners should feel they are standing at a professional pipe-fitting bench where every tool has a safe practical purpose.', palette: {floor: '#263238', wall: '#38444C', accent: '#28B7A8', hazard: '#FFB020'}, requiredPpe: ['Safety goggles', 'Cut-resistant gloves', 'Safety boots', 'Apron'], assetCount: 6, hazardCount: 2, interactionCount: 1 },
  { trade: 'electrical', title: 'Electrical Installation Workshop Realism Pack', environmentSummary: 'A supervised wiring lab with breaker panels, lockout tags, sockets, conduit, and test equipment.', realismGoal: 'Make every electrical lesson begin with isolation, testing, PPE, and deliberate safe tool choice.', palette: {floor: '#202A36', wall: '#2F3A48', accent: '#5CC8FF', hazard: '#FFCC33'}, requiredPpe: ['Insulated gloves', 'Safety goggles', 'Rubber sole boots'], assetCount: 5, hazardCount: 1, interactionCount: 1 },
  { trade: 'carpentry', title: 'Carpentry & Joinery Workshop Realism Pack', environmentSummary: 'A woodshop with timber racks, benches, clamps, hand tools, cutting stations, and finishing area.', realismGoal: 'Make learners experience measurement discipline, tool control, grain direction, and safe cutting practices.', palette: {floor: '#5B4636', wall: '#3F3128', accent: '#D9A441', hazard: '#F97316'}, requiredPpe: ['Safety goggles', 'Dust mask', 'Ear protection'], assetCount: 5, hazardCount: 2, interactionCount: 1 },
  { trade: 'welding', title: 'Welding Bay Realism Pack', environmentSummary: 'A protected welding bay with welding machine, metal table, fume extraction, grinder, PPE, and spark safety.', realismGoal: 'Train learners to respect PPE, heat, ventilation, machine settings, and weld quality inspection.', palette: {floor: '#2B3036', wall: '#1F2933', accent: '#38BDF8', hazard: '#FF5C35'}, requiredPpe: ['Welding mask', 'Leather gloves', 'Apron', 'Safety boots'], assetCount: 5, hazardCount: 2, interactionCount: 1 },
  { trade: 'mechanic', title: 'Automotive Mechanic Garage Realism Pack', environmentSummary: 'A compact garage with vehicle bay, jack stands, diagnostic scanner, engine service tools, and fluid safety.', realismGoal: 'Make learners follow safe vehicle support, diagnosis, tool selection, and evidence-based repair confirmation.', palette: {floor: '#2B2F33', wall: '#343A40', accent: '#E11D48', hazard: '#FBBF24'}, requiredPpe: ['Safety goggles', 'Mechanic gloves', 'Safety boots'], assetCount: 5, hazardCount: 2, interactionCount: 1 },
  { trade: 'construction', title: 'Construction Site Skills Realism Pack', environmentSummary: 'A controlled masonry and concrete training bay with brick lines, levels, mortar, scaffold safety, and site signage.', realismGoal: 'Teach safe site discipline, measurement, alignment, and practical building quality checks.', palette: {floor: '#6B5A43', wall: '#4A4037', accent: '#F59E0B', hazard: '#EF4444'}, requiredPpe: ['Hard hat', 'High-vis vest', 'Safety boots', 'Gloves'], assetCount: 5, hazardCount: 1, interactionCount: 1 },
  { trade: 'catering', title: 'Catering Kitchen Realism Pack', environmentSummary: 'A professional training kitchen with prep, cooking, cleaning, temperature control, and food safety stations.', realismGoal: 'Make learners practice hygiene, time-temperature control, knife safety, and professional plating.', palette: {floor: '#263238', wall: '#F8FAFC', accent: '#F97316', hazard: '#EF4444'}, requiredPpe: ['Chef coat', 'Hair net', 'Apron', 'Closed shoes'], assetCount: 5, hazardCount: 1, interactionCount: 1 },
  { trade: 'agriculture', title: 'Smart Agriculture Field Realism Pack', environmentSummary: 'A farm practice zone with soil testing, seedling trays, irrigation, compost, and crop observation.', realismGoal: 'Teach practical rural agriculture through soil health, planting depth, watering discipline, and record keeping.', palette: {floor: '#3F4F2F', wall: '#49683D', accent: '#84CC16', hazard: '#F59E0B'}, requiredPpe: ['Gloves', 'Boots', 'Sun hat'], assetCount: 5, hazardCount: 1, interactionCount: 1 },
  { trade: 'ict', title: 'ICT Hardware & Network Lab Realism Pack', environmentSummary: 'A digital repair and networking lab with ESD mat, motherboard, router, switch, laptop, and diagnostic tools.', realismGoal: 'Teach learners to diagnose, connect, configure, and protect electronic systems safely.', palette: {floor: '#111827', wall: '#1E293B', accent: '#7C3AED', hazard: '#F59E0B'}, requiredPpe: ['ESD wrist strap', 'Safety glasses'], assetCount: 5, hazardCount: 1, interactionCount: 1 },
  { trade: 'fashion', title: 'Fashion & Garment Studio Realism Pack', environmentSummary: 'A tailoring studio with sewing machines, mannequin, fabric rolls, cutting table, pattern tools, and finishing checks.', realismGoal: 'Train measurement accuracy, fabric handling, machine safety, seam control, and garment quality review.', palette: {floor: '#3B2F3F', wall: '#4C1D95', accent: '#F0ABFC', hazard: '#FB7185'}, requiredPpe: ['Closed shoes', 'Finger guard awareness'], assetCount: 5, hazardCount: 1, interactionCount: 1 },
  { trade: 'herbal', title: 'Herbal Medicine Processing Lab Realism Pack', environmentSummary: 'A respectful herbal processing lab with plant ID, drying, weighing, extraction, labelling, and hygiene controls.', realismGoal: 'Teach careful identification, dosage discipline, contamination prevention, and documentation.', palette: {floor: '#2F3A2E', wall: '#394F35', accent: '#86EFAC', hazard: '#F59E0B'}, requiredPpe: ['Gloves', 'Lab coat', 'Mask'], assetCount: 5, hazardCount: 1, interactionCount: 1 }
];

const WORKSHOP_REALISM_PACK_LOADERS: Partial<Record<TradeId, () => Promise<WorkshopRealismPack>>> = {
  plumbing: () => import('./workshopRealismPacks/plumbing').then((module) => module.default),
  electrical: () => import('./workshopRealismPacks/electrical').then((module) => module.default),
  carpentry: () => import('./workshopRealismPacks/carpentry').then((module) => module.default),
  welding: () => import('./workshopRealismPacks/welding').then((module) => module.default),
  mechanic: () => import('./workshopRealismPacks/mechanic').then((module) => module.default),
  construction: () => import('./workshopRealismPacks/construction').then((module) => module.default),
  catering: () => import('./workshopRealismPacks/catering').then((module) => module.default),
  agriculture: () => import('./workshopRealismPacks/agriculture').then((module) => module.default),
  ict: () => import('./workshopRealismPacks/ict').then((module) => module.default),
  fashion: () => import('./workshopRealismPacks/fashion').then((module) => module.default),
  herbal: () => import('./workshopRealismPacks/herbal').then((module) => module.default),
};

export const loadWorkshopRealismPack = async (trade: TradeId) => {
  const loader = WORKSHOP_REALISM_PACK_LOADERS[trade];
  return loader ? loader() : undefined;
};

export const getWorkshopRealismPackSummary = (trade: TradeId) =>
  WORKSHOP_REALISM_PACK_SUMMARIES.find((pack) => pack.trade === trade);

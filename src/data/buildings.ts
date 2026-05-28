import type { TradeId } from '@/types/college';

export interface BuildingDef {
  tradeId: TradeId;
  name: string;
  position: [number, number, number];
  size: [number, number, number];
  color: string;
  hoverColor: string;
  description: string;
  studentsOnline: number;
}

export const BUILDINGS: BuildingDef[] = [
  { tradeId: 'construction', name: 'Construction Workshop', position: [-8, 0, -6], size: [4, 2.5, 5], color: '#D2691E', hoverColor: '#E8873A', description: 'Bricklaying, masonry, concrete, scaffolding', studentsOnline: 12 },
  { tradeId: 'plumbing', name: 'Plumbing Workshop', position: [-4, 0, -8], size: [3.5, 2.2, 4], color: '#4682B4', hoverColor: '#5BA3D9', description: 'Pipe fitting, drainage, water systems', studentsOnline: 8 },
  { tradeId: 'electrical', name: 'Electrical Workshop', position: [0, 0, -8], size: [4, 2.5, 4.5], color: '#DAA520', hoverColor: '#F0C840', description: 'Wiring, circuits, breaker panels', studentsOnline: 15 },
  { tradeId: 'mechanic', name: 'Mechanic Garage', position: [4, 0, -8], size: [5, 3, 6], color: '#4A4A4A', hoverColor: '#6A6A6A', description: 'Engine repair, diagnostics, lifts', studentsOnline: 10 },
  { tradeId: 'fashion', name: 'Fashion Studio', position: [8, 0, -6], size: [4, 2.2, 4], color: '#DB7093', hoverColor: '#F090B3', description: 'Fabric, sewing, pattern making', studentsOnline: 6 },
  { tradeId: 'welding', name: 'Welding Workshop', position: [8, 0, -2], size: [4, 2.5, 4.5], color: '#B22222', hoverColor: '#D24242', description: 'Arc/MIG/TIG welding, fabrication', studentsOnline: 9 },
  { tradeId: 'agriculture', name: 'Agriculture Farm', position: [6, 0, 3], size: [6, 2, 6], color: '#228B22', hoverColor: '#42AB42', description: 'Crops, irrigation, soil, livestock', studentsOnline: 14 },
  { tradeId: 'carpentry', name: 'Carpentry Workshop', position: [2, 0, 5], size: [4, 2.2, 5], color: '#8B4513', hoverColor: '#AB6533', description: 'Wood cutting, joinery, lathe', studentsOnline: 11 },
  { tradeId: 'ict', name: 'ICT Lab', position: [-2, 0, 5], size: [3.5, 2, 4], color: '#6A5ACD', hoverColor: '#8A7AED', description: 'Circuit boards, soldering, networking', studentsOnline: 18 },
  { tradeId: 'catering', name: 'Catering Kitchen', position: [-6, 0, 3], size: [4, 2.2, 4.5], color: '#F5F5F0', hoverColor: '#FFFFFF', description: 'Food prep, baking, commercial cooking', studentsOnline: 7 },
  { tradeId: 'herbal', name: 'Herbal Medicine Lab', position: [-8, 0, 0], size: [3.5, 2, 4], color: '#2E8B57', hoverColor: '#4EAB77', description: 'Herb processing, extraction, drying', studentsOnline: 5 },
];

export const getBuildingByTradeId = (tradeId: TradeId): BuildingDef | undefined =>
  BUILDINGS.find((b) => b.tradeId === tradeId);

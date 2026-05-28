import { Suspense, lazy } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, AlertTriangle } from 'lucide-react';
import { BUILDINGS } from '@/data/buildings';

// Lazy load all workshops
const workshopMap: Record<string, React.LazyExoticComponent<React.ComponentType>> = {
  construction: lazy(() => import('@/workshops/ConstructionSite')),
  plumbing: lazy(() => import('@/workshops/PlumbingSite')),
  electrical: lazy(() => import('@/workshops/ElectricalWorkshop')),
  mechanic: lazy(() => import('@/workshops/MechanicGarage')),
  fashion: lazy(() => import('@/workshops/FashionStudio')),
  welding: lazy(() => import('@/workshops/WeldingWorkshop')),
  agriculture: lazy(() => import('@/workshops/AgricultureFarm')),
  carpentry: lazy(() => import('@/workshops/CarpentryWorkshop')),
  ict: lazy(() => import('@/workshops/ICTLab')),
  catering: lazy(() => import('@/workshops/CateringKitchen')),
  herbal: lazy(() => import('@/workshops/HerbalMedicineLab')),
  outdoor: lazy(() => import('@/workshops/OutdoorYard')),
};

const validTrades = Object.keys(workshopMap);

function LoadingScreen({ tradeName }: { tradeName: string }) {
  return (
    <div className="min-h-[100dvh] bg-[#1D0800] flex flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <div className="w-12 h-12 border-2 border-[#C75D26] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <h2 className="font-display text-xl text-[#F8F1ED] mb-1">Loading {tradeName}</h2>
        <p className="text-sm text-[#A89388]">Preparing your 3D workspace...</p>
        <div className="w-64 h-1 bg-[#2A1A11] rounded-full mt-4 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 2, ease: 'easeInOut' }}
            className="h-full bg-[#C75D26] rounded-full"
          />
        </div>
      </motion.div>
    </div>
  );
}


export default function Workshop3D() {
  const { tradeId } = useParams<{ tradeId: string }>();
  const navigate = useNavigate();

  const isValid = tradeId && validTrades.includes(tradeId);

  if (!isValid) {
    return (
      <div className="min-h-[100dvh] bg-[#1D0800] flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="w-12 h-12 text-[#F5A623] mx-auto mb-4" />
          <h2 className="font-display text-xl text-[#F8F1ED] mb-2">Workshop Not Found</h2>
          <p className="text-sm text-[#A89388] mb-4">The workshop &quot;{tradeId}&quot; does not exist.</p>
          <button
            onClick={() => navigate('/campus')}
            className="px-4 py-2 bg-[#C75D26] text-white rounded-lg text-sm hover:bg-[#E07B3C] transition-colors flex items-center gap-2 mx-auto"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Campus
          </button>
        </div>
      </div>
    );
  }

  const WorkshopComponent = workshopMap[tradeId];
  const building = BUILDINGS.find((b) => b.tradeId === tradeId);

  return (
    <div className="relative">
      <Suspense fallback={<LoadingScreen tradeName={building?.name || tradeId} />}>
        <WorkshopComponent />
      </Suspense>
    </div>
  );
}

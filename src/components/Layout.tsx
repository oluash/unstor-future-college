import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import AITutor from './AITutor';
import SyncStatusBadge from './SyncStatusBadge';

export default function Layout() {
  return (
    <div className="min-h-[100dvh] premium-page flex flex-col bg-[#120500] text-[#F8F1ED]">
      <Navbar />
      <main className="flex-1 pt-14 safe-area-x">
        <Outlet />
      </main>
      <SyncStatusBadge />
      <AITutor />
    </div>
  );
}

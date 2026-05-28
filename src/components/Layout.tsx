import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import AITutor from './AITutor';
import SyncStatusBadge from './SyncStatusBadge';

export default function Layout() {
  return (
    <div className="min-h-[100dvh] premium-page flex flex-col bg-[#070014] text-[#F8F1ED]">
      <div className="premium-orbital-bg" />
      <Navbar />
      <main className="flex-1 pt-14 safe-area-x">
        <Outlet />
      </main>
      <SyncStatusBadge />
      <AITutor />
    </div>
  );
}

import { Cloud, CloudOff, DatabaseZap } from 'lucide-react';
import { useConnectivitySync } from '@/hooks/useConnectivitySync';

export default function SyncStatusBadge() {
  const { isOnline, pendingCount, syncStatus, lastSyncAt } = useConnectivitySync();
  const isOffline = !isOnline || syncStatus === 'offline';
  const label = isOffline
    ? 'Offline mode'
    : pendingCount > 0
      ? `${pendingCount} pending sync`
      : 'Synced locally';

  return (
    <div className="fixed z-40 right-3 bottom-3 sm:right-5 sm:bottom-5 pointer-events-none">
      <div className={`sim-hud-panel rounded-full px-3 py-2 flex items-center gap-2 text-xs shadow-2xl ${isOffline ? 'text-[#F5A623]' : pendingCount > 0 ? 'text-[#FFCB66]' : 'text-[#4CAF50]'}`}>
        {isOffline ? <CloudOff className="w-3.5 h-3.5" /> : pendingCount > 0 ? <DatabaseZap className="w-3.5 h-3.5" /> : <Cloud className="w-3.5 h-3.5" />}
        <span>{label}</span>
        {lastSyncAt && <span className="hidden sm:inline text-[#A89388]">· {new Date(lastSyncAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>}
      </div>
    </div>
  );
}

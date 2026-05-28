import { useEffect } from 'react';
import { useCollegeStore } from '@/store/collegeStore';

export function useConnectivitySync() {
  const syncQueue = useCollegeStore((state) => state.syncQueue);
  const syncStatus = useCollegeStore((state) => state.syncStatus);
  const lastSyncAt = useCollegeStore((state) => state.lastSyncAt);
  const setSyncStatus = useCollegeStore((state) => state.setSyncStatus);

  useEffect(() => {
    const updateStatus = () => {
      if (!navigator.onLine) {
        setSyncStatus('offline');
        return;
      }
      setSyncStatus(syncQueue.length > 0 ? 'idle' : 'synced');
    };

    updateStatus();
    window.addEventListener('online', updateStatus);
    window.addEventListener('offline', updateStatus);
    return () => {
      window.removeEventListener('online', updateStatus);
      window.removeEventListener('offline', updateStatus);
    };
  }, [setSyncStatus, syncQueue.length]);

  return {
    isOnline: typeof navigator === 'undefined' ? true : navigator.onLine,
    pendingCount: syncQueue.filter((item) => item.status !== 'synced').length,
    syncStatus,
    lastSyncAt,
  };
}

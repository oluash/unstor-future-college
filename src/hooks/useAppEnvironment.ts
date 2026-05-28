import { useEffect } from 'react';
import { useCollegeStore } from '@/store/collegeStore';

export function useAppEnvironment() {
  const settings = useCollegeStore((state) => state.settings);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.deviceMode = settings.deviceMode;
    root.dataset.graphicsQuality = settings.graphicsQuality;
    root.dataset.textSize = settings.textSize;
    root.dataset.highContrast = String(settings.highContrast);
    root.dataset.reducedMotion = String(settings.reducedMotion);

    return () => {
      delete root.dataset.deviceMode;
      delete root.dataset.graphicsQuality;
      delete root.dataset.textSize;
      delete root.dataset.highContrast;
      delete root.dataset.reducedMotion;
    };
  }, [settings.deviceMode, settings.graphicsQuality, settings.textSize, settings.highContrast, settings.reducedMotion]);
}

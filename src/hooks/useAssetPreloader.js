import { useState, useEffect } from 'react';
import { HERO_ASSETS } from '../data/assets';

export function useAssetPreloader() {
  const [loaded, setLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const criticalUrls = [
      HERO_ASSETS.doors.url,
      HERO_ASSETS.aerialRooftop.url
    ];

    let loadedCount = 0;
    const total = criticalUrls.length;

    // Failsafe timeout: never block the user for more than 2 seconds
    const failsafeTimeout = setTimeout(() => {
      if (isMounted) {
        setLoaded(true);
      }
    }, 2000);

    const onAssetLoaded = () => {
      loadedCount++;
      if (loadedCount >= total && isMounted) {
        clearTimeout(failsafeTimeout);
        setLoaded(true);
      }
    };

    const onAssetError = () => {
      // Even on error, proceed gracefully with fallback renders
      loadedCount++;
      if (isMounted) {
        setLoadError(true);
        if (loadedCount >= total) {
          clearTimeout(failsafeTimeout);
          setLoaded(true);
        }
      }
    };

    criticalUrls.forEach((url) => {
      const img = new Image();
      img.src = url;
      img.onload = onAssetLoaded;
      img.onerror = onAssetError;
    });

    return () => {
      isMounted = false;
      clearTimeout(failsafeTimeout);
    };
  }, []);

  return { loaded, loadError };
}

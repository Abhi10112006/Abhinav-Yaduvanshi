import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type HeroMaterialMode = 'daylight' | 'prism' | 'obsidian';

interface OpticalState {
  blurPx: number;
  setBlurPx: (value: number) => void;
  refractionStrength: number;
  setRefractionStrength: (value: number) => void;
  causticsEnabled: boolean;
  setCausticsEnabled: (enabled: boolean) => void;
  heroMode: HeroMaterialMode;
  setHeroMode: (mode: HeroMaterialMode) => void;
  toastMessage: string | null;
  showToast: (message: string) => void;
}

const OpticalContext = createContext<OpticalState | null>(null);

export function OpticalProvider({ children }: { children: ReactNode }) {
  const [blurPx, setBlurPx] = useState(22);
  const [refractionStrength, setRefractionStrength] = useState(100);
  const [causticsEnabled, setCausticsEnabled] = useState(true);
  const [heroMode, setHeroMode] = useState<HeroMaterialMode>('daylight');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync live optical parameters to CSS custom properties for instant site-wide feedback
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--glass-blur', `${blurPx}px`);
    root.style.setProperty('--glass-saturate', `${125 + Math.round(refractionStrength * 0.6)}%`);
    root.style.setProperty('--glass-refract-opacity', (refractionStrength / 100).toFixed(2));
  }, [blurPx, refractionStrength]);

  const showToast = (message: string) => {
    setToastMessage(message);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const id = window.setTimeout(() => setToastMessage(null), 2400);
    return () => window.clearTimeout(id);
  }, [toastMessage]);

  const value = useMemo(
    () => ({
      blurPx,
      setBlurPx,
      refractionStrength,
      setRefractionStrength,
      causticsEnabled,
      setCausticsEnabled,
      heroMode,
      setHeroMode,
      toastMessage,
      showToast,
    }),
    [blurPx, refractionStrength, causticsEnabled, heroMode, toastMessage]
  );

  return <OpticalContext.Provider value={value}>{children}</OpticalContext.Provider>;
}

export function useOptical() {
  const ctx = useContext(OpticalContext);
  if (!ctx) throw new Error('useOptical must be used inside OpticalProvider');
  return ctx;
}

import React, { createContext, useContext, useEffect, useState } from 'react';
import { DEFAULT_SEASON, isSeasonId, type SeasonId } from '@/lib/seasons';

const STORAGE_KEY = 'ntg-season';

interface SeasonContextType {
  season: SeasonId;
  setSeason: (season: SeasonId) => void;
}

const SeasonContext = createContext<SeasonContextType | undefined>(undefined);

function readStoredSeason(): SeasonId {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored && isSeasonId(stored) ? stored : DEFAULT_SEASON;
  } catch {
    // localStorage unavailable (private mode, disabled storage) — fall back silently
    return DEFAULT_SEASON;
  }
}

export const useSeason = () => {
  const context = useContext(SeasonContext);
  if (context === undefined) {
    throw new Error('useSeason must be used within a SeasonProvider');
  }
  return context;
};

export const SeasonProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Stamp the attribute during the initializer (before first paint) so returning
  // visitors never flash the default autumn theme while the effect below catches up.
  const [season, setSeason] = useState<SeasonId>(() => {
    const initial = readStoredSeason();
    document.documentElement.dataset.season = initial;
    return initial;
  });

  useEffect(() => {
    document.documentElement.dataset.season = season;
    try {
      window.localStorage.setItem(STORAGE_KEY, season);
    } catch {
      // Season still applies for this session even if it can't persist
    }
  }, [season]);

  return (
    <SeasonContext.Provider value={{ season, setSeason }}>{children}</SeasonContext.Provider>
  );
};

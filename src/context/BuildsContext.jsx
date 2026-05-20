import React, { createContext, useContext, useMemo, useState, useEffect } from 'react';
import { loadJSON, saveJSON } from '../utils/storage';

const BuildsContext = createContext(null);
const STORAGE_KEY = 'gt650_builds';

const DEFAULT_BUILD = {
  color: '#1a1a1a',
  accent: '#be0f0f',
  exhaust: 'stock',
  seat: 'stock',
  wheels: 'spoked',
};

export function BuildsProvider({ children }) {
  const [savedBuilds, setSavedBuilds] = useState(() => loadJSON(STORAGE_KEY, []));
  const [currentBuild, setCurrentBuild] = useState(DEFAULT_BUILD);

  useEffect(() => {
    saveJSON(STORAGE_KEY, savedBuilds);
  }, [savedBuilds]);

  const saveBuild = (name) => {
    const build = { id: crypto.randomUUID(), name, config: { ...currentBuild }, savedAt: Date.now() };
    setSavedBuilds((prev) => [build, ...prev]);
    return build;
  };

  const deleteBuild = (id) => setSavedBuilds((prev) => prev.filter((b) => b.id !== id));

  const value = useMemo(
    () => ({
      currentBuild,
      setCurrentBuild,
      savedBuilds,
      saveBuild,
      deleteBuild,
      DEFAULT_BUILD,
    }),
    [currentBuild, savedBuilds]
  );

  return <BuildsContext.Provider value={value}>{children}</BuildsContext.Provider>;
}

export function useBuilds() {
  const ctx = useContext(BuildsContext);
  if (!ctx) throw new Error('useBuilds must be used within BuildsProvider');
  return ctx;
}

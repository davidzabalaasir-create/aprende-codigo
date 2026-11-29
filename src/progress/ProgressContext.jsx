import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import {
  emptyProgress,
  loadProgress,
  recordQuizResult,
  saveProgress,
} from './progressStore.js';

const ProgressContext = createContext(null);

function getStorage() {
  try {
    return window.localStorage;
  } catch {
    return null; // p. ej. navegación privada con el almacenamiento bloqueado
  }
}

/** Guarda en el navegador qué lecciones se han completado y su mejor puntuación. */
export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState(() => loadProgress(getStorage()));

  const update = useCallback((next) => {
    setProgress((previous) => {
      const value = typeof next === 'function' ? next(previous) : next;
      if (value !== previous) saveProgress(getStorage(), value);
      return value;
    });
  }, []);

  const value = useMemo(
    () => ({
      progress,
      recordResult: (key, score, total) => update((previous) => recordQuizResult(previous, key, score, total)),
      resetProgress: () => update(emptyProgress()),
    }),
    [progress, update]
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) throw new Error('useProgress debe usarse dentro de <ProgressProvider>');
  return context;
}

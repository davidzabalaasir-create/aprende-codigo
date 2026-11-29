import { useEffect, useState } from 'react';
import meta from './examplesMeta.json';

/** Datos generados por scripts/importar-ejemplos.mjs. */
export const EXAMPLES_TOTAL = meta.total;
export const EXAMPLE_CATEGORIES = meta.categories;

// Rutas relativas al documento: funcionan en la raíz o en una subruta (GitHub Pages).
function examplesBaseUrl() {
  return new URL('ejemplos/', document.baseURI).href;
}

export function exampleFolderUrl(folder) {
  return new URL(`${folder}/`, examplesBaseUrl()).href;
}

let indexPromise = null;

/** Descarga el índice una sola vez y lo comparte entre vistas. */
function loadIndex() {
  indexPromise ??= fetch(new URL('indice.json', examplesBaseUrl()))
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .catch((error) => {
      indexPromise = null;
      throw error;
    });
  return indexPromise;
}

export function useExamplesIndex() {
  const [state, setState] = useState({ status: 'loading', items: [] });

  useEffect(() => {
    let active = true;
    loadIndex()
      .then((items) => active && setState({ status: 'ready', items }))
      .catch(() => active && setState({ status: 'error', items: [] }));
    return () => {
      active = false;
    };
  }, []);

  return state;
}

/** Descarga el documento de un ejemplo (HTML con su CSS incrustado). */
export async function fetchExampleDocument(folder) {
  const response = await fetch(new URL('ejemplo.html', exampleFolderUrl(folder)));
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.text();
}

/** Normaliza para buscar sin distinguir mayúsculas ni tildes. */
export function normalizeText(text) {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();
}

export function filterExamples(items, query, category) {
  const words = normalizeText(query).split(/\s+/).filter(Boolean);
  return items.filter((item) => {
    if (category && item.category !== category) return false;
    const haystack = normalizeText(`${item.name} ${item.category} ${item.tip} ${item.folder}`);
    return words.every((word) => haystack.includes(word));
  });
}

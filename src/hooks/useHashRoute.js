import { useEffect, useState } from 'react';

/**
 * Convierte el hash en una ruta, sin recargar la página:
 *   #/curso/3          → { view: 'lesson', courseId, lessonNumber }
 *   #/ejemplos         → { view: 'examples' }
 *   #/ejemplos/Carpeta → { view: 'example', folder }
 * Devuelve null si el hash no tiene ninguno de esos formatos.
 */
export function parseHash(hash) {
  if (/^#\/ejemplos\/?$/.test(hash)) return { view: 'examples' };
  const example = hash.match(/^#\/ejemplos\/([\w-]+)\/?$/);
  if (example) return { view: 'example', folder: example[1] };
  const lesson = hash.match(/^#\/([\w-]+)\/(\d+)\/?$/);
  return lesson ? { view: 'lesson', courseId: lesson[1], lessonNumber: Number(lesson[2]) } : null;
}

export function useHashRoute() {
  const [route, setRoute] = useState(() => parseHash(window.location.hash));

  useEffect(() => {
    const handleChange = () => setRoute(parseHash(window.location.hash));
    window.addEventListener('hashchange', handleChange);
    return () => window.removeEventListener('hashchange', handleChange);
  }, []);

  return route;
}

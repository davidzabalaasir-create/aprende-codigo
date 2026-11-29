import { useCallback, useEffect, useRef, useState } from 'react';

/** Tiempo máximo que puede ejecutarse el código antes de detenerlo. */
export const JS_TIMEOUT_MS = 3000;

const ERROR_HINTS = {
  ReferenceError: 'Estás usando una variable o función que no existe (revisa el nombre y las mayúsculas).',
  SyntaxError: 'Hay un error de escritura: revisa paréntesis, llaves, comillas y comas.',
  TypeError: 'Estás usando un valor de una forma que no admite (por ejemplo, llamar a algo que no es una función).',
};

function hintFor(text) {
  const name = Object.keys(ERROR_HINTS).find((key) => text.includes(key));
  return name ? ERROR_HINTS[name] : null;
}

/**
 * Ejecuta código JavaScript en un Web Worker nuevo en cada ejecución y
 * acumula las líneas de salida para la consola simulada.
 */
export function useJsRunner() {
  const [entries, setEntries] = useState([]);
  const [status, setStatus] = useState('idle'); // idle | running | done | timeout
  const workerRef = useRef(null);
  const timerRef = useRef(null);
  const nextId = useRef(0);

  const stop = useCallback(() => {
    clearTimeout(timerRef.current);
    workerRef.current?.terminate();
    workerRef.current = null;
  }, []);

  useEffect(() => stop, [stop]);

  const append = useCallback((entry) => {
    // Se copia el id ahora: el actualizador de estado se ejecuta más tarde,
    // cuando nextId ya puede haber cambiado por otros mensajes del mismo lote.
    nextId.current += 1;
    const id = nextId.current;
    setEntries((previous) => [...previous, { id, ...entry }]);
  }, []);

  const run = useCallback(
    (code) => {
      stop();
      setEntries([]);
      setStatus('running');

      const worker = new Worker(new URL('./jsWorker.js', import.meta.url), { type: 'module' });
      workerRef.current = worker;
      let finished = false;

      worker.onmessage = ({ data }) => {
        if (workerRef.current !== worker) return; // mensaje de una ejecución anterior
        if (data.type === 'console') append({ level: data.level, text: data.text });
        if (data.type === 'clear') setEntries([]);
        if (data.type === 'error') {
          const where = data.line ? ` (línea ${data.line})` : '';
          append({ level: 'error', text: `${data.text}${where}`, hint: hintFor(data.text) });
        }
        if (data.type === 'done') {
          finished = true;
          setStatus('done');
        }
      };

      worker.onerror = (event) => {
        event.preventDefault();
        append({ level: 'error', text: event.message || 'No se pudo ejecutar el código.' });
        finished = true;
        setStatus('done');
      };

      // Tras el límite se detiene el worker. Si el código síncrono no había
      // terminado, probablemente hay un bucle infinito.
      timerRef.current = setTimeout(() => {
        if (workerRef.current !== worker) return;
        stop();
        if (!finished) {
          append({
            level: 'error',
            text: `Ejecución detenida: el código tardó más de ${JS_TIMEOUT_MS / 1000} segundos.`,
            hint: '¿Hay un bucle infinito? Comprueba que la condición del bucle llegue a ser falsa.',
          });
          setStatus('timeout');
        }
      }, JS_TIMEOUT_MS);

      worker.postMessage({ code });
    },
    [append, stop]
  );

  return { entries, status, run };
}

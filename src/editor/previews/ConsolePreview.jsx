import { useEffect } from 'react';
import { useJsRunner } from '../runners/useJsRunner.js';

const LEVEL_LABELS = { log: '', info: 'Info', warn: 'Aviso', error: 'Error' };

/** Consola simulada que muestra la salida de console.log y los errores. */
export function ConsolePreview({ code, runCount }) {
  const { entries, status, run } = useJsRunner();

  useEffect(() => {
    run(code);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runCount]);

  return (
    <div className="preview preview--console">
      <div className="console" role="log" aria-live="polite" aria-label="Salida de la consola">
        {entries.length === 0 && status !== 'running' && (
          <p className="console__empty">La consola está vacía. Usa console.log() para mostrar valores.</p>
        )}
        {entries.map((entry) => (
          <div key={entry.id} className={`console__line console__line--${entry.level}`}>
            <span className="console__prompt" aria-hidden="true">
              {entry.level === 'error' ? '✖' : entry.level === 'warn' ? '⚠' : '›'}
            </span>
            <div>
              {LEVEL_LABELS[entry.level] && <span className="visually-hidden">{LEVEL_LABELS[entry.level]}: </span>}
              <pre className="console__text">{entry.text}</pre>
              {entry.hint && <p className="console__hint">Pista: {entry.hint}</p>}
            </div>
          </div>
        ))}
      </div>
      <p className="hint">
        {status === 'running' ? 'Ejecutando…' : 'Esta consola muestra lo que escribe console.log().'}
      </p>
    </div>
  );
}

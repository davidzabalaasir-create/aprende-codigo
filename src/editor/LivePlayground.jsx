import { useEffect, useId, useState } from 'react';
import { CodeEditor } from './CodeEditor.jsx';
import { ConsolePreview } from './previews/ConsolePreview.jsx';
import { HtmlPreview } from './previews/HtmlPreview.jsx';
import { SqlResultPreview } from './previews/SqlResultPreview.jsx';

/** Cada tipo de curso tiene su propia vista previa. */
const PREVIEWS = {
  html: { component: HtmlPreview, title: 'Vista previa', autoRun: true },
  js: { component: ConsolePreview, title: 'Consola', autoRun: false },
  sql: { component: SqlResultPreview, title: 'Resultado', autoRun: false },
};

const AUTO_RUN_DELAY_MS = 500;

/**
 * Editor en vivo en dos columnas: código a la izquierda y resultado a la derecha.
 * La vista previa recibe el código "enviado" y un contador de ejecuciones.
 */
export function LivePlayground({ runtime, language, initialCode, title = 'Pruébalo tú', baseHref }) {
  const preview = PREVIEWS[runtime];
  const autoRunId = useId();
  const [code, setCode] = useState(initialCode);
  const [submitted, setSubmitted] = useState({ code: initialCode, runCount: 0 });
  const [autoRun, setAutoRun] = useState(preview.autoRun);

  const run = () => setSubmitted((previous) => ({ code, runCount: previous.runCount + 1 }));
  const reset = () => {
    setCode(initialCode);
    setSubmitted((previous) => ({ code: initialCode, runCount: previous.runCount + 1 }));
  };

  // Vista previa instantánea (solo HTML/CSS): ejecuta al dejar de escribir.
  useEffect(() => {
    if (!autoRun || code === submitted.code) return undefined;
    const timer = setTimeout(
      () => setSubmitted((previous) => ({ code, runCount: previous.runCount + 1 })),
      AUTO_RUN_DELAY_MS
    );
    return () => clearTimeout(timer);
  }, [autoRun, code, submitted.code]);

  const Preview = preview.component;

  return (
    <section className="playground" aria-labelledby={`${autoRunId}-titulo`}>
      <div className="playground__header">
        <h2 id={`${autoRunId}-titulo`}>{title}</h2>
        <div className="playground__actions">
          {preview.autoRun && (
            <label className="checkbox">
              <input type="checkbox" checked={autoRun} onChange={(event) => setAutoRun(event.target.checked)} />
              Actualizar al escribir
            </label>
          )}
          <button type="button" className="button button--secondary" onClick={reset}>
            Restablecer
          </button>
          <button type="button" className="button button--primary" onClick={run}>
            ▶ Ejecutar
          </button>
        </div>
      </div>

      <div className="playground__columns">
        <CodeEditor value={code} onChange={setCode} onRun={run} language={language} />
        <div className="playground__output">
          <h3 className="panel-title">{preview.title}</h3>
          <Preview code={submitted.code} runCount={submitted.runCount} baseHref={baseHref} />
        </div>
      </div>
    </section>
  );
}

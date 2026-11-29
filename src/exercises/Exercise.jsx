import { useId, useState } from 'react';
import { LivePlayground } from '../editor/LivePlayground.jsx';
import { HtmlPreview } from '../editor/previews/HtmlPreview.jsx';

/**
 * Ejercicio práctico: enunciado, editor con el código inicial y la
 * solución, que se muestra bajo demanda para compararla.
 */
export function Exercise({ exercise, runtime, language }) {
  const id = useId();
  const [showSolution, setShowSolution] = useState(false);
  const solutionId = `${id}-solucion`;

  return (
    <section className="exercise" aria-labelledby={`${id}-titulo`}>
      <h2 id={`${id}-titulo`}>Ejercicio práctico</h2>
      <p className="exercise__statement">{exercise.statement}</p>

      <LivePlayground
        runtime={runtime}
        language={language}
        initialCode={exercise.starterCode}
        title="Tu solución"
      />

      <button
        type="button"
        className="button button--secondary exercise__toggle"
        aria-expanded={showSolution}
        aria-controls={solutionId}
        onClick={() => setShowSolution((visible) => !visible)}
      >
        {showSolution ? 'Ocultar solución' : 'Ver solución'}
      </button>

      <div id={solutionId} hidden={!showSolution}>
        {showSolution && (
          <div className="playground__columns exercise__solution">
            <div>
              <h3 className="panel-title">Código de la solución</h3>
              <pre className="code-block exercise__code" tabIndex={0}>
                <code>{exercise.solutionCode}</code>
              </pre>
            </div>
            <div className="playground__output">
              <h3 className="panel-title">Resultado de la solución</h3>
              <HtmlPreview code={exercise.solutionCode} runCount={0} title="Vista previa de la solución" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

import { buildHtmlDocument } from '../runners/buildHtmlDocument.js';

/**
 * Renderiza el documento en un iframe aislado. El sandbox no permite
 * scripts ni envíos de formularios: la vista previa solo muestra HTML y CSS.
 * allow-same-origin es seguro porque no hay allow-scripts (nada puede
 * ejecutarse dentro), y hace falta para que carguen las imágenes de los
 * ejemplos: el navegador bloquea esas peticiones desde un origen opaco.
 * `code` es el código enviado al pulsar Ejecutar; la key fuerza a recargar
 * el iframe aunque el código no haya cambiado.
 */
export function HtmlPreview({ code, runCount, baseHref, title = 'Vista previa del resultado' }) {
  return (
    <div className="preview preview--html">
      <iframe
        key={runCount}
        className="preview__frame"
        title={title}
        srcDoc={buildHtmlDocument(code, baseHref)}
        sandbox="allow-same-origin allow-popups allow-popups-to-escape-sandbox"
      />
    </div>
  );
}

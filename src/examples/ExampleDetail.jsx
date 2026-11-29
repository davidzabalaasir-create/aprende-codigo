import { useEffect, useRef, useState } from 'react';
import { LivePlayground } from '../editor/LivePlayground.jsx';
import { exampleFolderUrl, fetchExampleDocument, useExamplesIndex } from './useExamplesCatalog.js';

/** Un ejemplo abierto en el editor en vivo. */
export function ExampleDetail({ folder }) {
  const headingRef = useRef(null);
  const { status: indexStatus, items } = useExamplesIndex();
  const [documentState, setDocumentState] = useState({ status: 'loading', code: '' });
  const item = items.find((entry) => entry.folder === folder);

  useEffect(() => {
    let active = true;
    fetchExampleDocument(folder)
      .then((code) => active && setDocumentState({ status: 'ready', code }))
      .catch(() => active && setDocumentState({ status: 'error', code: '' }));
    return () => {
      active = false;
    };
  }, [folder]);

  useEffect(() => {
    if (item) document.title = `${item.name} · Ejemplos · Aprende Código`;
  }, [item]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    headingRef.current?.focus({ preventScroll: true });
  }, [folder]);

  const notFound = documentState.status === 'error' || (indexStatus === 'ready' && !item);

  return (
    <article className="lesson">
      <p className="lesson__breadcrumb">
        <a href="#/ejemplos">← Volver a los ejemplos</a>
        {item && <> · {item.category}</>}
      </p>
      <h1 ref={headingRef} tabIndex={-1}>
        {item?.name ?? (notFound ? 'Ejemplo no encontrado' : 'Cargando ejemplo…')}
      </h1>

      {notFound && (
        <p>
          No existe ningún ejemplo con ese nombre. <a href="#/ejemplos">Vuelve a la biblioteca</a> para buscar otro.
        </p>
      )}

      {item?.tip && (
        <section className="lesson__intro" aria-label="Explicación">
          <p>{item.tip}</p>
          <p className="hint">
            Cambia valores en el código (colores, tamaños, propiedades…) y observa el resultado. Las imágenes del
            ejemplo se cargan desde su carpeta.
          </p>
        </section>
      )}

      {documentState.status === 'ready' && !notFound && (
        <LivePlayground
          runtime="html"
          language="HTML"
          initialCode={documentState.code}
          title="Edita el ejemplo"
          baseHref={exampleFolderUrl(folder)}
        />
      )}
    </article>
  );
}

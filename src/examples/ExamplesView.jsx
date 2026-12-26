import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { EXAMPLE_CATEGORIES, EXAMPLES_TOTAL, filterExamples, useExamplesIndex } from './useExamplesCatalog.js';

const PAGE_SIZE = 30;

function resultsLabel(count) {
  return count === 1 ? '1 ejemplo encontrado' : `${count} ejemplos encontrados`;
}

/** Biblioteca de ejemplos: búsqueda por texto, filtro por categoría y paginación. */
export function ExamplesView() {
  const id = useId();
  const headingRef = useRef(null);
  const { status, items } = useExamplesIndex();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [visible, setVisible] = useState(PAGE_SIZE);

  useEffect(() => {
    document.title = 'Ejemplos HTML y CSS · Aprende Código';
    window.scrollTo({ top: 0 });
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  // Una búsqueda nueva vuelve a la primera página.
  const changeFilter = (setFilter) => (event) => {
    setFilter(event.target.value);
    setVisible(PAGE_SIZE);
  };

  const results = useMemo(() => filterExamples(items, query, category), [items, query, category]);
  const shown = results.slice(0, visible);

  return (
    <section className="examples" aria-labelledby={`${id}-titulo`}>
      <h1 id={`${id}-titulo`} ref={headingRef} tabIndex={-1}>
        Ejemplos HTML y CSS
      </h1>
      <p className="lesson__intro-text">
        {EXAMPLES_TOTAL} ejemplos listos para estudiar y modificar. Busca una propiedad o un tema, abre el ejemplo y
        edítalo en el editor en vivo.
      </p>

      <form className="examples__filters" role="search" onSubmit={(event) => event.preventDefault()}>
        <div className="field">
          <label htmlFor={`${id}-buscar`}>Buscar</label>
          <input
            id={`${id}-buscar`}
            type="search"
            value={query}
            placeholder="Ej.: flex centrado, hover, tabla…"
            onChange={changeFilter(setQuery)}
          />
        </div>
        <div className="field">
          <label htmlFor={`${id}-categoria`}>Categoría</label>
          <select id={`${id}-categoria`} value={category} onChange={changeFilter(setCategory)}>
            <option value="">Todas las categorías</option>
            {EXAMPLE_CATEGORIES.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>
      </form>

      <p className="examples__count" role="status" aria-live="polite">
        {status === 'loading' && 'Cargando ejemplos…'}
        {status === 'error' && 'No se pudieron cargar los ejemplos. Recarga la página para intentarlo de nuevo.'}
        {status === 'ready' && resultsLabel(results.length)}
      </p>

      {status === 'ready' && (
        <>
          <ul className="examples__grid">
            {shown.map((item) => (
              <li key={item.folder}>
                <a className="example-card" href={`#/ejemplos/${item.folder}`}>
                  <span className="example-card__category">{item.category}</span>
                  <span className="example-card__name">{item.name}</span>
                  <span className="example-card__tip">{item.tip}</span>
                </a>
              </li>
            ))}
          </ul>
          {visible < results.length && (
            <button
              type="button"
              className="button button--secondary examples__more"
              onClick={() => setVisible((count) => count + PAGE_SIZE)}
            >
              Ver más ({results.length - visible} restantes)
            </button>
          )}
        </>
      )}
    </section>
  );
}

import { useEffect } from 'react';
import { SAMPLE_DATABASE_SCHEMA } from '../../content/sampleDatabase.js';
import { useSqlRunner } from '../runners/useSqlRunner.js';

function formatCell(value) {
  if (value === null) return 'NULL';
  if (value instanceof Uint8Array) return `[${value.length} bytes]`;
  return String(value);
}

function rowCountLabel(count) {
  return count === 1 ? '1 fila' : `${count} filas`;
}

function summarize(results, error) {
  if (error) return `Error: ${error.message}`;
  if (results.length === 0) return 'No se ejecutó ninguna sentencia.';
  const parts = results.map((result) =>
    result.kind === 'rows' ? rowCountLabel(result.rows.length) : `${result.changes} filas modificadas`
  );
  return `${results.length === 1 ? 'Sentencia ejecutada' : `${results.length} sentencias ejecutadas`}: ${parts.join(', ')}.`;
}

function ResultTable({ result, index }) {
  return (
    <div className="sql-result">
      <div className="table-scroll" tabIndex={0} role="region" aria-label={`Resultado ${index + 1}`}>
        <table className="data-table">
          <caption>
            <code>{result.sql}</code>
            <span className="sql-result__count">{rowCountLabel(result.rows.length)}</span>
          </caption>
          <thead>
            <tr>
              {result.columns.map((column, columnIndex) => (
                <th key={`${column}-${columnIndex}`} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {result.rows.length === 0 ? (
              <tr>
                <td colSpan={result.columns.length} className="data-table__empty">
                  La consulta no devolvió filas.
                </td>
              </tr>
            ) : (
              result.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex} className={typeof cell === 'number' ? 'is-number' : undefined}>
                      {formatCell(cell)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** Muestra el resultado de cada sentencia SQL como una tabla. */
export function SqlResultPreview({ code, runCount }) {
  const { status, results, error, run } = useSqlRunner();

  useEffect(() => {
    run(code);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runCount]);

  return (
    <div className="preview preview--sql">
      <details className="schema">
        <summary>Tablas disponibles</summary>
        <ul>
          {SAMPLE_DATABASE_SCHEMA.map((table) => (
            <li key={table.table}>
              <strong>{table.table}</strong> ({table.rows} filas): {table.columns.join(', ')}
            </li>
          ))}
        </ul>
      </details>

      <p className="visually-hidden" role="status" aria-live="polite">
        {status === 'done' ? summarize(results, error) : ''}
      </p>

      {status === 'running' && results.length === 0 && <p className="hint">Ejecutando consulta…</p>}

      {results.map((result, index) =>
        result.kind === 'rows' ? (
          <ResultTable key={index} result={result} index={index} />
        ) : (
          <p key={index} className="sql-changes">
            <code>{result.sql}</code> — {result.changes} filas modificadas.
          </p>
        )
      )}

      {error && (
        <div className="sql-error">
          <p>
            <strong>Error de SQL:</strong> {error.message}
          </p>
          {error.original && error.original !== error.message && (
            <p className="hint">Mensaje original: {error.original}</p>
          )}
        </div>
      )}

      {status === 'done' && !error && results.length === 0 && (
        <p className="hint">Escribe una consulta, por ejemplo: SELECT * FROM clientes;</p>
      )}
    </div>
  );
}

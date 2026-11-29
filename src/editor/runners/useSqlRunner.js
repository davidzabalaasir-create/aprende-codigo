import { useCallback, useState } from 'react';
import initSqlJs from 'sql.js';
import wasmUrl from 'sql.js/dist/sql-wasm.wasm?url';
import { executeSql } from './executeSql.js';

// sql.js se carga una sola vez y se comparte entre todas las lecciones.
let sqlPromise = null;
function loadSql() {
  sqlPromise ??= initSqlJs({ locateFile: () => wasmUrl }).catch((error) => {
    sqlPromise = null;
    throw error;
  });
  return sqlPromise;
}

/** Ejecuta consultas SQL sobre la base de datos de ejemplo en memoria. */
export function useSqlRunner() {
  const [output, setOutput] = useState({ status: 'idle', results: [], error: null });

  const run = useCallback(async (code) => {
    setOutput((previous) => ({ ...previous, status: 'running' }));
    try {
      const SQL = await loadSql();
      const { results, error } = executeSql(SQL, code);
      setOutput({ status: 'done', results, error });
    } catch {
      setOutput({
        status: 'done',
        results: [],
        error: { message: 'No se pudo cargar el motor de SQL. Recarga la página e inténtalo de nuevo.' },
      });
    }
  }, []);

  return { ...output, run };
}

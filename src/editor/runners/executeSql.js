import { SAMPLE_DATABASE_SQL } from '../../content/sampleDatabase.js';

const ERROR_TRANSLATIONS = [
  [/no such table: (\S+)/i, (m) => `La tabla "${m[1]}" no existe. Las tablas disponibles son clientes, productos y pedidos.`],
  [/no such column: (\S+)/i, (m) => `La columna "${m[1]}" no existe en las tablas de la consulta.`],
  [/near "(.+?)": syntax error/i, (m) => `Error de sintaxis cerca de "${m[1]}". Revisa comas, comillas y el orden de las cláusulas.`],
  [/incomplete input/i, () => 'La sentencia está incompleta. ¿Falta cerrar un paréntesis o una comilla?'],
  [/ambiguous column name: (\S+)/i, (m) => `La columna "${m[1]}" existe en varias tablas: indica de cuál con alias.columna.`],
  [/misuse of aggregate/i, () => 'Uso incorrecto de una función de agregación: para filtrar grupos usa HAVING en lugar de WHERE.'],
  [/UNIQUE constraint failed: (\S+)/i, (m) => `Ya existe una fila con ese valor en ${m[1]}.`],
  [/NOT NULL constraint failed: (\S+)/i, (m) => `La columna ${m[1]} no puede quedar vacía.`],
];

/** Traduce los mensajes de error más comunes de SQLite al español. */
export function translateSqlError(message) {
  for (const [pattern, translate] of ERROR_TRANSLATIONS) {
    const match = message.match(pattern);
    if (match) return translate(match);
  }
  return message;
}

/** Crea una base de datos nueva en memoria con los datos de ejemplo. */
export function createSampleDatabase(SQL) {
  const db = new SQL.Database();
  db.exec(SAMPLE_DATABASE_SQL);
  return db;
}

/**
 * Ejecuta todas las sentencias del código, una a una, sobre una base de
 * datos recién creada. Devuelve un resultado por sentencia:
 *   { kind: 'rows', sql, columns, rows }  para consultas
 *   { kind: 'changes', sql, changes }     para INSERT/UPDATE/DELETE/CREATE…
 * y, si alguna falla, se detiene y devuelve el error traducido.
 */
export function executeSql(SQL, code) {
  const db = createSampleDatabase(SQL);
  const results = [];
  let error = null;
  try {
    for (const statement of db.iterateStatements(code)) {
      const sql = statement.getSQL().trim();
      const columns = statement.getColumnNames();
      if (columns.length > 0) {
        const rows = [];
        while (statement.step()) rows.push(statement.get());
        results.push({ kind: 'rows', sql, columns, rows });
      } else {
        statement.step();
        results.push({ kind: 'changes', sql, changes: db.getRowsModified() });
      }
      statement.free();
    }
  } catch (caught) {
    const original = caught?.message ?? String(caught);
    error = { message: translateSqlError(original), original };
  } finally {
    db.close();
  }
  return { results, error };
}

/**
 * Convierte cualquier valor de JavaScript en texto legible, de forma parecida
 * a como lo muestra la consola del navegador. Se usa dentro del Web Worker.
 */
export function formatValue(value, { depth = 0, seen = new WeakSet(), topLevel = true } = {}) {
  if (typeof value === 'string') return topLevel ? value : `"${value}"`;
  if (value === null) return 'null';
  if (value === undefined) return 'undefined';
  if (typeof value === 'number' || typeof value === 'boolean' || typeof value === 'bigint') {
    return typeof value === 'bigint' ? `${value}n` : String(value);
  }
  if (typeof value === 'symbol') return value.toString();
  if (typeof value === 'function') return `ƒ ${value.name || '(anónima)'}()`;

  if (value instanceof Error) return `${value.name}: ${value.message}`;
  if (value instanceof Date) return value.toISOString();
  if (value instanceof RegExp) return String(value);

  if (seen.has(value)) return '[Circular]';
  if (depth > 3) return Array.isArray(value) ? '[…]' : '{…}';
  seen.add(value);

  const nested = { depth: depth + 1, seen, topLevel: false };
  let result;
  if (Array.isArray(value)) {
    result = `[${value.map((item) => formatValue(item, nested)).join(', ')}]`;
  } else if (value instanceof Map) {
    const entries = [...value].map(([k, v]) => `${formatValue(k, nested)} => ${formatValue(v, nested)}`);
    result = `Map(${value.size}) {${entries.length ? ` ${entries.join(', ')} ` : ''}}`;
  } else if (value instanceof Set) {
    const items = [...value].map((item) => formatValue(item, nested));
    result = `Set(${value.size}) {${items.length ? ` ${items.join(', ')} ` : ''}}`;
  } else {
    const entries = Object.entries(value).map(([key, item]) => `${key}: ${formatValue(item, nested)}`);
    result = entries.length ? `{ ${entries.join(', ')} }` : '{}';
  }
  seen.delete(value);
  return result;
}

export function formatArguments(args) {
  return args.map((arg) => formatValue(arg)).join(' ');
}

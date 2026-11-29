/**
 * Web Worker que ejecuta el código JavaScript de la persona usuaria.
 * Corre en un hilo aparte: un bucle infinito no bloquea la página y el
 * hilo principal puede detenerlo con worker.terminate().
 */
import { formatArguments, formatValue } from './formatValue.js';

const LEVELS = ['log', 'info', 'warn', 'error'];

function send(message) {
  self.postMessage(message);
}

for (const level of LEVELS) {
  console[level] = (...args) => send({ type: 'console', level, text: formatArguments(args) });
}
console.table = (data) => send({ type: 'console', level: 'log', text: formatValue(data) });
console.clear = () => send({ type: 'clear' });

/** Intenta extraer la línea del error a partir de la traza (Chrome, Edge, Firefox, Safari). */
function extractLine(error) {
  const stack = String(error?.stack ?? '');
  const match = stack.match(/<anonymous>:(\d+):\d+/) || stack.match(/> eval:(\d+):\d+/) || stack.match(/eval code:(\d+):\d+/);
  return match ? Number(match[1]) : null;
}

function reportError(error, prefix = '') {
  const name = error?.name ?? 'Error';
  const message = error?.message ?? String(error);
  send({ type: 'error', text: `${prefix}${name}: ${message}`, line: extractLine(error) });
}

self.addEventListener('unhandledrejection', (event) => {
  event.preventDefault();
  reportError(event.reason, 'Promesa rechazada · ');
});

self.onmessage = (event) => {
  const { code } = event.data;
  try {
    // eval indirecto: el código se ejecuta en el ámbito global del worker.
    (0, eval)(code);
  } catch (error) {
    reportError(error);
  }
  send({ type: 'done' });
};

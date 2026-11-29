import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildHtmlDocument } from '../src/editor/runners/buildHtmlDocument.js';
import { filterExamples, normalizeText } from '../src/examples/useExamplesCatalog.js';
import meta from '../src/examples/examplesMeta.json';
import {
  PROGRESS_STORAGE_KEY,
  countCompleted,
  emptyProgress,
  lessonKey,
  loadProgress,
  recordQuizResult,
  saveProgress,
} from '../src/progress/progressStore.js';

function memoryStorage(initial = {}) {
  const data = { ...initial };
  return {
    getItem: (key) => (key in data ? data[key] : null),
    setItem: (key, value) => {
      data[key] = String(value);
    },
    data,
  };
}

describe('progreso guardado', () => {
  it('empieza vacío y tolera datos dañados o sin almacenamiento', () => {
    expect(loadProgress(memoryStorage())).toEqual(emptyProgress());
    expect(loadProgress(memoryStorage({ [PROGRESS_STORAGE_KEY]: '{roto' }))).toEqual(emptyProgress());
    expect(loadProgress(memoryStorage({ [PROGRESS_STORAGE_KEY]: '{"version":9}' }))).toEqual(emptyProgress());
    expect(loadProgress(null)).toEqual(emptyProgress());
    const throwing = { getItem: () => { throw new Error('bloqueado'); }, setItem: () => { throw new Error('lleno'); } };
    expect(loadProgress(throwing)).toEqual(emptyProgress());
    expect(() => saveProgress(throwing, emptyProgress())).not.toThrow();
  });

  it('guarda la mejor puntuación y la recupera', () => {
    const key = lessonKey('sql', 'join');
    let progress = recordQuizResult(emptyProgress(), key, 2, 3, new Date('2026-01-01'));
    progress = recordQuizResult(progress, key, 1, 3);
    expect(progress.lessons[key]).toEqual({ bestScore: 2, total: 3, completedAt: '2026-01-01T00:00:00.000Z' });
    progress = recordQuizResult(progress, key, 3, 3);
    expect(progress.lessons[key].bestScore).toBe(3);

    const storage = memoryStorage();
    saveProgress(storage, progress);
    expect(loadProgress(storage)).toEqual(progress);
    expect(countCompleted(progress, 'sql', [{ id: 'join' }, { id: 'where' }])).toBe(1);
  });
});

describe('biblioteca de ejemplos', () => {
  const publicDir = join(__dirname, '..', 'public', 'ejemplos');
  const index = JSON.parse(readFileSync(join(publicDir, 'indice.json'), 'utf8'));

  it('el índice coincide con los metadatos y no tiene carpetas repetidas', () => {
    expect(index.length).toBe(meta.total);
    expect(new Set(index.map((item) => item.folder)).size).toBe(index.length);
    expect(new Set(index.map((item) => item.category))).toEqual(new Set(meta.categories));
  });

  it('cada ejemplo tiene su documento sin scripts y sus imágenes existen', () => {
    for (const item of index) {
      const file = join(publicDir, item.folder, 'ejemplo.html');
      expect(existsSync(file), item.folder).toBe(true);
      const html = readFileSync(file, 'utf8');
      expect(html, item.folder).toMatch(/<style>/);
      expect(html, item.folder).not.toMatch(/<script[\s>]/i);
      expect(html, item.folder).not.toMatch(/href=["']estilo\.css/);
      for (const [, src] of html.matchAll(/src=["']([^"':]+\.(?:svg|png|jpe?g|gif|webp))["']/gi)) {
        expect(existsSync(join(publicDir, item.folder, src)), `${item.folder}/${src}`).toBe(true);
      }
    }
  });

  it('busca sin distinguir tildes ni mayúsculas y filtra por categoría', () => {
    const items = [
      { folder: 'A', name: 'Menú horizontal', category: 'Menús', tip: 'Enlaces en fila' },
      { folder: 'B', name: 'Caja centrada', category: 'Cajas', tip: 'margin auto' },
    ];
    expect(normalizeText('MENÚ')).toBe('menu');
    expect(filterExamples(items, 'menu fila', '').map((i) => i.folder)).toEqual(['A']);
    expect(filterExamples(items, '', 'Cajas').map((i) => i.folder)).toEqual(['B']);
    expect(filterExamples(items, '', '')).toHaveLength(2);
  });

  it('añade <base> para cargar las imágenes relativas del ejemplo', () => {
    const doc = buildHtmlDocument('<html><head><title>x</title></head><body></body></html>', 'http://x/ejemplos/A/');
    expect(doc).toContain('<head><base href="http://x/ejemplos/A/">');
    expect(buildHtmlDocument('<p>hola</p>', 'http://x/')).toContain('<base href="http://x/">');
    expect(buildHtmlDocument('<p>hola</p>')).not.toContain('<base');
  });
});

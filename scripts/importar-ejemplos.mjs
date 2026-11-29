#!/usr/bin/env node
/**
 * Importa la colección de ejemplos HTML/CSS a la app.
 *
 * Uso:  npm run importar-ejemplos -- "D:\Ejemplos_1000_HTML_CSS"
 *
 * Lee <origen>/catalogo.js (const CATALOG = [...]) y la carpeta <origen>/Ejemplos, y genera:
 *   public/ejemplos/indice.json            → lista ligera {folder, name, category, tip} para el buscador
 *   public/ejemplos/<carpeta>/ejemplo.html → documento con el CSS incrustado, listo para el editor
 *   public/ejemplos/<carpeta>/*.svg|png…   → imágenes que usa el ejemplo
 *   src/examples/examplesMeta.json         → total y categorías (se incluye en el bundle)
 */
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUTPUT_DIR = join(ROOT, 'public', 'ejemplos');
const META_FILE = join(ROOT, 'src', 'examples', 'examplesMeta.json');
const ASSET_EXTENSIONS = /\.(svg|png|jpe?g|gif|webp)$/i;
const SAFE_FOLDER = /^[\w-]+$/;

function fail(message) {
  console.error(`Error: ${message}`);
  process.exit(1);
}

function readCatalog(sourceDir) {
  const file = join(sourceDir, 'catalogo.js');
  if (!existsSync(file)) fail(`no se encuentra ${file}`);
  const text = readFileSync(file, 'utf8').trim();
  const json = text.replace(/^const\s+CATALOG\s*=\s*/, '').replace(/;\s*$/, '');
  try {
    return JSON.parse(json);
  } catch (error) {
    fail(`catalogo.js no contiene un array JSON válido (${error.message})`);
  }
}

/** Sustituye el <link> a estilo.css por un <style> con su contenido. */
function inlineStylesheet(html, css) {
  const style = `<style>\n${css.trim()}\n</style>`;
  const linkPattern = /<link[^>]+href=["']estilo\.css["'][^>]*>/i;
  if (linkPattern.test(html)) return html.replace(linkPattern, () => style);
  return html.replace(/<\/head>/i, () => `${style}\n</head>`);
}

function main() {
  const sourceArg = process.argv[2];
  if (!sourceArg) fail('indica la carpeta de la colección: npm run importar-ejemplos -- "<ruta>"');
  const sourceDir = resolve(sourceArg);
  const examplesDir = join(sourceDir, 'Ejemplos');
  if (!existsSync(examplesDir)) fail(`no existe la carpeta ${examplesDir}`);

  const catalog = readCatalog(sourceDir);
  rmSync(OUTPUT_DIR, { recursive: true, force: true });
  mkdirSync(OUTPUT_DIR, { recursive: true });

  const index = [];
  const seen = new Set();
  for (const entry of catalog) {
    const { folder, name, category, tip } = entry;
    if (!SAFE_FOLDER.test(folder)) fail(`nombre de carpeta no válido: ${folder}`);
    if (seen.has(folder)) fail(`carpeta repetida en el catálogo: ${folder}`);
    seen.add(folder);

    const folderDir = join(examplesDir, folder);
    const htmlFile = join(folderDir, 'index.html');
    const cssFile = join(folderDir, 'estilo.css');
    if (!existsSync(htmlFile) || !existsSync(cssFile)) fail(`faltan index.html o estilo.css en ${folder}`);

    const html = readFileSync(htmlFile, 'utf8');
    if (/<script[\s>]/i.test(html)) fail(`${folder} contiene <script>; los ejemplos deben ser solo HTML y CSS`);
    const document = inlineStylesheet(html, readFileSync(cssFile, 'utf8'));

    const target = join(OUTPUT_DIR, folder);
    mkdirSync(target, { recursive: true });
    writeFileSync(join(target, 'ejemplo.html'), document);
    for (const file of readdirSync(folderDir)) {
      if (ASSET_EXTENSIONS.test(file)) cpSync(join(folderDir, file), join(target, file));
    }

    index.push({ folder, name, category, tip: tip ?? '' });
  }

  index.sort((a, b) => a.category.localeCompare(b.category, 'es') || a.name.localeCompare(b.name, 'es'));
  const categories = [...new Set(index.map((item) => item.category))].sort((a, b) => a.localeCompare(b, 'es'));

  writeFileSync(join(OUTPUT_DIR, 'indice.json'), JSON.stringify(index));
  writeFileSync(META_FILE, `${JSON.stringify({ total: index.length, categories }, null, 2)}\n`);
  console.log(`Importados ${index.length} ejemplos en ${categories.length} categorías → public/ejemplos/`);
}

main();

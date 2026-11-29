/**
 * Prepara el código HTML para la vista previa. Si la persona escribe solo un
 * fragmento (sin <html>), se envuelve en un documento completo con UTF-8.
 * Con `baseHref`, las rutas relativas (p. ej. imagen.svg) se resuelven
 * desde esa carpeta: se usa en la biblioteca de ejemplos.
 */
export function buildHtmlDocument(code, baseHref) {
  const base = baseHref ? `<base href="${baseHref}">` : '';
  if (/<html[\s>]/i.test(code)) {
    if (!base) return code;
    return /<head[^>]*>/i.test(code)
      ? code.replace(/<head[^>]*>/i, (head) => `${head}${base}`)
      : code.replace(/<html[^>]*>/i, (html) => `${html}<head>${base}</head>`);
  }
  return `<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">${base}</head>
<body>
${code}
</body>
</html>`;
}

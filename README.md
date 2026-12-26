# Aprende Código

Aplicación web de una sola página, al estilo de W3Schools, para aprender **HTML y CSS**, **CSS avanzado**, **JavaScript** y **SQL** desde cero. Tiene 4 cursos de 5 lecciones progresivas y una **biblioteca de ejemplos** HTML/CSS que se pueden buscar y editar en vivo.

**🌐 Web:** https://davidzabalaasir-create.github.io/aprende-codigo/

![Lección de HTML con la explicación, un ejemplo y el editor en vivo](.github/captura.webp)

Cada lección incluye:

1. Una **explicación breve** y un **ejemplo mínimo**.
2. Un **editor de código en vivo** en dos columnas: el código a la izquierda y el resultado a la derecha. El botón **Ejecutar** (o <kbd>Ctrl</kbd>/<kbd>Cmd</kbd> + <kbd>Enter</kbd>) actualiza el resultado.
   - **HTML y CSS:** vista previa en un `iframe` aislado. Se actualiza también al dejar de escribir y se puede estrechar arrastrando su esquina para probar las media queries.
   - **JavaScript:** consola simulada. El código se ejecuta en un **Web Worker**, así que un bucle infinito no congela la página: se detiene a los 3 segundos. Los errores se muestran con su número de línea y una pista en español.
   - **SQL:** consultas reales con **SQLite (sql.js, WebAssembly)** sobre una base de datos de ejemplo en memoria (`clientes`, `productos`, `pedidos`). Cada sentencia muestra su propia tabla de resultados y los errores habituales se traducen al español. Cada ejecución parte de los datos originales.
3. Un **mini cuestionario** de 3 preguntas, con retroalimentación inmediata tras cada respuesta y la puntuación final.

### Además

- **Curso «CSS avanzado»:** unidades y Flexbox, menús desplegables, formularios, transiciones y animaciones, y diseño responsive con media queries. Cada lección trae un **ejercicio práctico** con su editor y un botón «Ver solución» para comparar tu resultado.
- **Biblioteca de ejemplos** (`#/ejemplos`): búsqueda sin tildes ni mayúsculas, filtro por categoría y carga por páginas. Cada ejemplo se abre en el editor en vivo con sus imágenes.
- **Progreso guardado:** al terminar un cuestionario, la lección queda marcada (✔) con tu mejor puntuación y el menú muestra «x/5» por curso. Se guarda en el navegador (`localStorage`) y se puede borrar desde el menú.
- **Modo oscuro:** botón en la cabecera. La primera vez sigue la preferencia del sistema y después recuerda tu elección.

## Tecnología

- **React 18** con **Vite 8** (JavaScript + JSX), sin router externo. Las lecciones se navegan con rutas hash (`#/sql/3`): no se recarga la página, funcionan los botones Atrás/Adelante y el build estático se puede servir desde cualquier carpeta.
- **sql.js** para SQL y **Vitest** para los tests.
- CSS plano con variables. No hay ninguna librería de interfaz.

## Requisitos

- Node.js 22.12 o superior y npm.

## Instalación y ejecución

```bash
npm install        # instala las dependencias
npm run dev        # servidor de desarrollo en http://localhost:5173
```

### Build de producción (estático)

```bash
npm run build      # genera la carpeta dist/
npm run preview    # sirve dist/ en http://localhost:4173 para probarla
```

El contenido de `dist/` es estático: se puede publicar en cualquier hosting (GitHub Pages, Netlify, Vercel, un servidor Apache o Nginx…). Debe servirse por HTTP. Abrir `index.html` con doble clic no funciona porque el navegador bloquea el Worker y el archivo `.wasm` en `file://`.

### Publicar en GitHub Pages

El workflow `.github/workflows/deploy.yml` ejecuta el linter y los tests, genera el build y lo publica en GitHub Pages con cada push a `main`. Para activarlo: **Settings → Pages → Source: GitHub Actions**. GitHub Pages en repositorios privados requiere un plan de pago (Pro, Team o Enterprise); con un repositorio público es gratis.

### Actualizar la biblioteca de ejemplos

Los ejemplos vienen de la colección `ejemplos-html-css` (carpeta con `catalogo.js` y `Ejemplos/`). Para volver a importarlos:

```bash
npm run importar-ejemplos -- "D:\Ejemplos_1000_HTML_CSS"
```

El script genera `public/ejemplos/indice.json` (índice ligero), un `ejemplo.html` por carpeta con el CSS incrustado, las imágenes de cada ejemplo y `src/examples/examplesMeta.json`. Rechaza cualquier ejemplo que contenga `<script>`.

### Tests y linter

```bash
npm test           # tests con Vitest
npm run lint       # ESLint (eslint.config.js)
```

El workflow `.github/workflows/ci.yml` ejecuta el linter, los tests y el build en cada pull request.

Los tests comprueban que hay 4 cursos con 5 lecciones y 3 preguntas válidas cada una, que **todas las consultas SQL de ejemplo se ejecutan sin errores** sobre los datos de ejemplo, que **todos los ejemplos de JavaScript se ejecutan sin lanzar excepciones**, y también el enrutado, la traducción de errores y el formateo de la consola.

## Estructura del proyecto

```
src/
  main.jsx, App.jsx          Punto de entrada y estructura general
  content/                   Solo datos: el contenido de las lecciones
    courses.js               Índice de cursos y utilidades de navegación
    htmlCss.js               Curso de HTML y CSS
    cssAvanzado.js           Curso de CSS avanzado (con ejercicios)
    javascript.js            Curso de JavaScript
    sql.js                   Curso de SQL
    sampleDatabase.js        Tablas y datos de ejemplo para SQL
  editor/                    Lógica del editor en vivo
    LivePlayground.jsx       Las dos columnas: editor + vista previa
    CodeEditor.jsx           Área de texto accesible
    previews/                HtmlPreview, ConsolePreview, SqlResultPreview
    runners/                 Ejecutores: Web Worker de JS, motor SQL, formateo
  quiz/                      Lógica del cuestionario
    useQuiz.js               Estado con useReducer (respuestas y puntuación)
    Quiz.jsx, QuizQuestion.jsx
  exercises/Exercise.jsx     Ejercicio práctico con solución
  examples/                  Biblioteca de ejemplos (índice, buscador y detalle)
  progress/                  Progreso guardado (lógica pura + contexto de React)
  layout/                    AppHeader, Sidebar, LessonView
  hooks/                     useHashRoute (rutas) y useTheme (modo oscuro)
  styles/global.css          Estilos, temas claro/oscuro, responsive y accesibilidad
public/ejemplos/             Ejemplos importados (generado por el script)
scripts/importar-ejemplos.mjs
tests/                       Tests del contenido, ejecutores, progreso y ejemplos
.github/workflows/ci.yml     Linter, tests y build en cada pull request
.github/workflows/deploy.yml Publicación en GitHub Pages
```

### Añadir o editar lecciones

Cada lección es un objeto en `src/content/<curso>.js`:

```js
{
  id: 'identificador-unico',
  title: 'Título',
  explanation: 'Párrafo de explicación…',
  example: 'Código mínimo que se muestra en la explicación',
  starterCode: 'Código inicial del editor',
  quiz: [{ question, options: [4 opciones], correctIndex, explanation }], // 3 preguntas
  exercise: { statement, starterCode, solutionCode }, // opcional
}
```

Después de editar el contenido, ejecuta `npm test` para comprobar que los ejemplos siguen funcionando.

## Accesibilidad

- Enlace «Saltar al contenido», un landmark para cada zona (`header`, `nav`, `main`), `aria-current` en la lección activa y foco en el título al cambiar de lección.
- El editor tiene una etiqueta asociada y no atrapa la tecla Tab.
- El cuestionario usa `fieldset`/`legend` y radios nativos. La retroalimentación y la puntuación se anuncian con `role="status"` y `aria-live`, y correcto e incorrecto se indican con texto e icono, no solo con color.
- La salida de la consola usa `role="log"` y las tablas SQL llevan `caption` y `th scope="col"`.
- Colores con contraste AA, foco visible y soporte de `prefers-reduced-motion`.
- Diseño responsive: por debajo de 900 px el menú lateral pasa a ser un panel desplegable (se cierra con <kbd>Esc</kbd>) y, por debajo de 1100 px, el editor y el resultado se apilan en vertical.

## Licencia

© 2026 David Zabala. Publicado bajo licencia [MIT](LICENSE).

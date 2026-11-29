/**
 * Curso de HTML y CSS.
 * Solo contiene datos: cada lección se apoya en la anterior y
 * mantiene el mismo tema (una pequeña página personal).
 */

const IMAGEN_EJEMPLO =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='120'%3E%3Crect width='220' height='120' rx='12' fill='%23046b3c'/%3E%3Ctext x='110' y='68' font-family='sans-serif' font-size='22' text-anchor='middle' fill='white'%3EMi foto%3C/text%3E%3C/svg%3E";

export const htmlCssCourse = {
  id: 'html-css',
  title: 'HTML y CSS',
  runtime: 'html',
  editorLanguage: 'HTML',
  lessons: [
    {
      id: 'estructura-html',
      title: 'Estructura de un documento HTML',
      explanation:
        'HTML (HyperText Markup Language) es el lenguaje que describe el contenido de una página web. Se escribe con etiquetas entre los signos < y >: la mayoría tiene una etiqueta de apertura y otra de cierre, como <p> y </p>. Todo documento empieza con <!DOCTYPE html> y tiene dos partes: <head>, con información para el navegador (como el título de la pestaña), y <body>, con lo que ve la persona usuaria. Dentro de <body> usamos encabezados de <h1> (el más importante) a <h6>, y párrafos con <p>.',
      example: `<!DOCTYPE html>
<html lang="es">
  <head>
    <title>Mi página</title>
  </head>
  <body>
    <h1>Hola, mundo</h1>
    <p>Mi primer párrafo.</p>
  </body>
</html>`,
      starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Mi primera página</title>
</head>
<body>
  <h1>¡Hola, mundo!</h1>
  <p>Esta es mi primera página web.</p>

  <h2>Sobre mí</h2>
  <p>Estoy aprendiendo <strong>HTML</strong> paso a paso.</p>
  <p>Cada lección añade algo <em>nuevo</em> a esta página.</p>
</body>
</html>`,
      quiz: [
        {
          question: '¿En qué parte del documento va el contenido visible de la página?',
          options: ['En <head>', 'En <body>', 'En <title>', 'En <!DOCTYPE html>'],
          correctIndex: 1,
          explanation: 'Todo lo que la persona ve en la ventana del navegador se escribe dentro de <body>.',
        },
        {
          question: '¿Qué etiqueta representa el encabezado más importante?',
          options: ['<h6>', '<head>', '<h1>', '<header>'],
          correctIndex: 2,
          explanation: 'Los encabezados van de <h1> (el más importante) a <h6> (el menos importante).',
        },
        {
          question: '¿Cómo se cierra correctamente un párrafo?',
          options: ['<p/>', '<\\p>', '</p>', '<close p>'],
          correctIndex: 2,
          explanation: 'La etiqueta de cierre repite el nombre con una barra: </p>.',
        },
      ],
    },
    {
      id: 'enlaces-imagenes-listas',
      title: 'Enlaces, imágenes y listas',
      explanation:
        'Las etiquetas pueden llevar atributos que añaden información, con la forma nombre="valor". Un enlace se crea con <a> y su atributo href indica a dónde lleva. Una imagen se inserta con <img>, que no tiene etiqueta de cierre: src indica el archivo y alt describe la imagen para quien no puede verla, algo esencial para la accesibilidad. Las listas pueden ser sin orden (<ul>) o numeradas (<ol>), y cada elemento va dentro de <li>.',
      example: `<a href="https://developer.mozilla.org/es/">Ir a MDN</a>

<img src="foto.png" alt="Descripción de la foto">

<ul>
  <li>HTML</li>
  <li>CSS</li>
</ul>`,
      starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Mi página personal</title>
</head>
<body>
  <h1>¡Hola, soy Ana!</h1>
  <img src="${IMAGEN_EJEMPLO}" alt="Rectángulo verde con el texto Mi foto">

  <h2>Lo que estoy aprendiendo</h2>
  <ul>
    <li>HTML</li>
    <li>CSS</li>
    <li>JavaScript</li>
  </ul>

  <h2>Mis pasos para estudiar</h2>
  <ol>
    <li>Leer la explicación</li>
    <li>Probar el código</li>
    <li>Responder el cuestionario</li>
  </ol>

  <p>
    Aprendo con la
    <a href="https://developer.mozilla.org/es/" target="_blank" rel="noopener noreferrer">documentación de MDN</a>.
  </p>
</body>
</html>`,
      quiz: [
        {
          question: '¿Qué atributo indica el destino de un enlace <a>?',
          options: ['src', 'href', 'link', 'alt'],
          correctIndex: 1,
          explanation: 'href (hypertext reference) contiene la dirección a la que lleva el enlace.',
        },
        {
          question: '¿Para qué sirve el atributo alt de una imagen?',
          options: [
            'Para cambiar su tamaño',
            'Para describir la imagen a quien no puede verla',
            'Para indicar la ruta del archivo',
            'Para añadir un borde',
          ],
          correctIndex: 1,
          explanation: 'alt ofrece un texto alternativo que leen los lectores de pantalla y que se muestra si la imagen no carga.',
        },
        {
          question: '¿Qué etiqueta crea una lista numerada?',
          options: ['<ul>', '<li>', '<ol>', '<list>'],
          correctIndex: 2,
          explanation: '<ol> (ordered list) numera sus elementos; <ul> usa viñetas.',
        },
      ],
    },
    {
      id: 'introduccion-css',
      title: 'Introducción a CSS: selectores y colores',
      explanation:
        'CSS (Cascading Style Sheets) controla el aspecto de la página: colores, tipografía, tamaños y posiciones. Una regla CSS tiene un selector, que elige qué elementos se estilizan, y un bloque de declaraciones propiedad: valor; entre llaves. Puedes seleccionar por etiqueta (p), por clase (.destacado, que se asigna con class="destacado") o por identificador (#titulo, con id="titulo"). Por ahora escribiremos el CSS dentro de una etiqueta <style> en el <head>.',
      example: `<style>
  p { color: navy; }
  .destacado { background-color: yellow; }
  #titulo { font-size: 32px; }
</style>`,
      starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Mi página con estilo</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background-color: #f4f7f5;
      color: #1f2933;
    }

    #titulo {
      color: #046b3c;
      font-size: 36px;
    }

    h2 {
      color: #0b4f8a;
    }

    .destacado {
      background-color: #fff3b0;
      font-weight: bold;
    }
  </style>
</head>
<body>
  <h1 id="titulo">¡Hola, soy Ana!</h1>
  <p>Estoy aprendiendo a dar <span class="destacado">estilo</span> a mis páginas.</p>

  <h2>Lo que estoy aprendiendo</h2>
  <ul>
    <li>HTML</li>
    <li class="destacado">CSS</li>
    <li>JavaScript</li>
  </ul>
</body>
</html>`,
      quiz: [
        {
          question: '¿Qué selector elige los elementos con class="aviso"?',
          options: ['#aviso', '.aviso', 'aviso', '*aviso'],
          correctIndex: 1,
          explanation: 'Las clases se seleccionan con un punto delante: .aviso.',
        },
        {
          question: '¿Qué propiedad cambia el color del texto?',
          options: ['background-color', 'font-color', 'color', 'text-style'],
          correctIndex: 2,
          explanation: 'color define el color del texto; background-color define el del fondo.',
        },
        {
          question: '¿Cómo se escribe correctamente una declaración CSS?',
          options: ['color = red', 'color: red;', 'color(red)', '<color>red</color>'],
          correctIndex: 1,
          explanation: 'Una declaración es propiedad: valor; y va dentro de las llaves de una regla.',
        },
      ],
    },
    {
      id: 'modelo-de-caja',
      title: 'El modelo de caja',
      explanation:
        'En CSS cada elemento es una caja rectangular formada por cuatro capas: el contenido; el relleno (padding), que es el espacio interior entre el contenido y el borde; el borde (border); y el margen (margin), que es el espacio exterior que separa la caja de las demás. Con width y height defines el tamaño. Si añades box-sizing: border-box, ese tamaño incluye el relleno y el borde, lo que hace los cálculos mucho más fáciles.',
      example: `.caja {
  width: 200px;
  padding: 16px;
  border: 2px solid green;
  margin: 24px;
  box-sizing: border-box;
}`,
      starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Modelo de caja</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background-color: #f4f7f5;
      color: #1f2933;
    }

    .tarjeta {
      box-sizing: border-box;
      width: 280px;
      padding: 20px;
      border: 3px solid #046b3c;
      border-radius: 12px;
      margin: 24px;
      background-color: white;
    }

    .tarjeta h2 {
      margin-top: 0;
      color: #046b3c;
    }
  </style>
</head>
<body>
  <div class="tarjeta">
    <h2>HTML</h2>
    <p>Estructura el contenido de la página.</p>
  </div>

  <div class="tarjeta">
    <h2>CSS</h2>
    <p>Prueba a cambiar el padding, el border y el margin.</p>
  </div>
</body>
</html>`,
      quiz: [
        {
          question: '¿Qué propiedad crea espacio entre el contenido y el borde?',
          options: ['margin', 'padding', 'border', 'gap'],
          correctIndex: 1,
          explanation: 'padding es el relleno interior; margin es el espacio exterior.',
        },
        {
          question: '¿Qué hace box-sizing: border-box?',
          options: [
            'Elimina el borde',
            'Hace que width incluya el relleno y el borde',
            'Añade un borde automático',
            'Centra la caja',
          ],
          correctIndex: 1,
          explanation: 'Con border-box, el ancho declarado ya incluye padding y border.',
        },
        {
          question: '¿Qué capa del modelo de caja queda más hacia fuera?',
          options: ['El contenido', 'El relleno', 'El borde', 'El margen'],
          correctIndex: 3,
          explanation: 'El orden de dentro hacia fuera es: contenido, padding, border y margin.',
        },
      ],
    },
    {
      id: 'flexbox-responsive',
      title: 'Flexbox y diseño responsive',
      explanation:
        'Flexbox permite colocar elementos en fila o en columna y repartir el espacio entre ellos. Basta con poner display: flex en el contenedor; después, gap separa los hijos, justify-content los alinea en el eje principal y flex-wrap: wrap deja que bajen de línea si no caben. Para que la página se adapte a pantallas pequeñas usamos media queries: @media (max-width: 600px) { ... } aplica sus reglas solo cuando la ventana mide 600 píxeles o menos. En el editor usamos 400 px: arrastra la esquina inferior derecha de la vista previa para estrecharla y verás cómo las tarjetas se colocan en columna.',
      example: `.contenedor {
  display: flex;
  gap: 16px;
}

@media (max-width: 600px) {
  .contenedor { flex-direction: column; }
}`,
      starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Flexbox</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background-color: #f4f7f5;
      color: #1f2933;
      margin: 16px;
    }

    .contenedor {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
      justify-content: center;
    }

    .tarjeta {
      box-sizing: border-box;
      flex: 1 1 160px;
      padding: 16px;
      border: 2px solid #046b3c;
      border-radius: 12px;
      background-color: white;
    }

    @media (max-width: 400px) {
      .contenedor {
        flex-direction: column;
      }
      .tarjeta {
        border-color: #0b4f8a;
      }
    }
  </style>
</head>
<body>
  <h1>Lo que estoy aprendiendo</h1>
  <div class="contenedor">
    <div class="tarjeta"><h2>HTML</h2><p>Estructura.</p></div>
    <div class="tarjeta"><h2>CSS</h2><p>Estilo.</p></div>
    <div class="tarjeta"><h2>JavaScript</h2><p>Interacción.</p></div>
  </div>
</body>
</html>`,
      quiz: [
        {
          question: '¿Qué declaración convierte un contenedor en flexible?',
          options: ['flex: on;', 'display: flex;', 'position: flex;', 'layout: flexbox;'],
          correctIndex: 1,
          explanation: 'display: flex activa Flexbox en el contenedor y afecta a sus hijos directos.',
        },
        {
          question: '¿Qué propiedad separa los elementos de un contenedor flex?',
          options: ['gap', 'margin-flex', 'space', 'padding-between'],
          correctIndex: 0,
          explanation: 'gap añade un espacio uniforme entre los hijos sin necesidad de márgenes.',
        },
        {
          question: '¿Cuándo se aplican las reglas de @media (max-width: 600px)?',
          options: [
            'Siempre',
            'Cuando la ventana mide 600 px o menos',
            'Cuando la ventana mide más de 600 px',
            'Solo al imprimir',
          ],
          correctIndex: 1,
          explanation: 'max-width: 600px significa "hasta 600 píxeles de ancho".',
        },
      ],
    },
  ],
};

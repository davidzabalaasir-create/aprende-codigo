/**
 * Curso de CSS avanzado.
 * Continúa el curso de HTML y CSS con los temas de maquetación de clase:
 * Flexbox, menús desplegables, formularios, transiciones y animaciones, y diseño responsive.
 * Cada lección incluye además un ejercicio práctico con su solución.
 */

export const cssAvanzadoCourse = {
  id: 'css-avanzado',
  title: 'CSS avanzado',
  runtime: 'html',
  editorLanguage: 'HTML',
  lessons: [
    {
      id: 'unidades-flexbox',
      title: 'Unidades y maquetación con Flexbox',
      explanation:
        'Antes de maquetar conviene elegir bien las unidades: px es un tamaño fijo, em es relativo al tamaño de letra del elemento padre y rem es relativo al del elemento raíz (html), que en casi todos los navegadores vale 16px. Para colocar bloques semánticos como <header>, <nav>, <main> o <footer> usamos Flexbox: se pone display: flex en la caja padre y sus hijos directos (no los nietos) se colocan en fila. justify-content reparte los hijos en el eje principal (horizontal por defecto), align-items los alinea en el eje secundario (vertical) y flex-direction: column cambia la fila por una columna. Con flex: 1 un hijo ocupa todo el espacio libre.',
      example: `nav ul {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 70px;
}`,
      starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Cabecera con Flexbox</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { font-size: 16px; }
    body { font-family: Arial, sans-serif; max-width: 900px; margin: 0 auto; }

    nav ul {
      display: flex;
      justify-content: space-between; /* prueba: flex-start, center, space-around */
      align-items: center;            /* prueba: flex-start, flex-end */
      height: 70px;
      padding: 0 1rem;
      list-style: none;
      background-color: rgb(215, 208, 208);
    }

    .logo {
      font-size: 1.5rem;              /* 1.5rem = 24px */
      font-weight: bold;
      color: rgb(26, 68, 138);
    }

    nav a {
      padding: 0.5rem 0.75rem;
      border-radius: 6px;
      color: rgb(26, 68, 138);
      font-weight: bold;
      text-decoration: none;
    }

    nav a:hover {
      background-color: rgb(26, 68, 138);
      color: white;
    }

    main {
      display: flex;
      gap: 1rem;
      padding: 1rem;
    }

    main section { flex: 1; padding: 1rem; background: #eef3ff; }
    main aside { width: 200px; padding: 1rem; background: #fff4d6; }
  </style>
</head>
<body>
  <header>
    <nav>
      <ul>
        <li class="logo">MiWeb</li>
        <li><a href="#">Inicio</a></li>
        <li><a href="#">Cursos</a></li>
        <li><a href="#">Contacto</a></li>
      </ul>
    </nav>
  </header>
  <main>
    <section>
      <h1>Contenido principal</h1>
      <p>Esta sección tiene flex: 1 y ocupa todo el espacio libre.</p>
    </section>
    <aside>Barra lateral de 200px</aside>
  </main>
</body>
</html>`,
      quiz: [
        {
          question: 'Si el html tiene font-size: 16px, ¿cuánto mide 2rem?',
          options: ['2px', '16px', '32px', 'Depende del elemento padre'],
          correctIndex: 2,
          explanation: 'rem se calcula sobre el tamaño de letra del elemento raíz: 2 × 16px = 32px.',
        },
        {
          question: '¿A qué elemento se le pone display: flex para colocar varios <li> en fila?',
          options: ['A cada <li>', 'Al <ul> que los contiene', 'Al <body>', 'A los enlaces <a>'],
          correctIndex: 1,
          explanation: 'Flexbox se activa en la caja padre y afecta a sus hijos directos.',
        },
        {
          question: '¿Qué propiedad centra verticalmente los hijos de una fila flex?',
          options: ['justify-content: center', 'align-items: center', 'vertical-align: middle', 'text-align: center'],
          correctIndex: 1,
          explanation: 'En una fila, align-items controla el eje secundario, que es el vertical.',
        },
      ],
      exercise: {
        statement:
          'Crea un pie de página (<footer>) con tres columnas en fila: «Sobre nosotros», «Enlaces» y «Redes». Las tres deben tener el mismo ancho, estar separadas 20px y quedar alineadas arriba. Pista: display: flex, gap y flex: 1.',
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Ejercicio: pie de página</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 0; }
    footer { background: #1a448a; color: white; padding: 20px; }
    /* Escribe aquí tu CSS */
  </style>
</head>
<body>
  <footer>
    <div class="columna"><h2>Sobre nosotros</h2><p>Aprendemos a maquetar con Flexbox.</p></div>
    <div class="columna"><h2>Enlaces</h2><p>Inicio · Cursos · Contacto</p></div>
    <div class="columna"><h2>Redes</h2><p>Síguenos para más ejemplos.</p></div>
  </footer>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Solución: pie de página</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 0; }
    footer { background: #1a448a; color: white; padding: 20px; }

    footer {
      display: flex;
      gap: 20px;
      align-items: flex-start;
    }

    .columna {
      flex: 1;
      padding: 10px;
      border-top: 3px solid #ffd166;
    }

    .columna h2 { font-size: 1.1rem; margin-top: 0; }
  </style>
</head>
<body>
  <footer>
    <div class="columna"><h2>Sobre nosotros</h2><p>Aprendemos a maquetar con Flexbox.</p></div>
    <div class="columna"><h2>Enlaces</h2><p>Inicio · Cursos · Contacto</p></div>
    <div class="columna"><h2>Redes</h2><p>Síguenos para más ejemplos.</p></div>
  </footer>
</body>
</html>`,
      },
    },
    {
      id: 'menus-desplegables',
      title: 'Menús desplegables',
      explanation:
        'Un menú desplegable se construye con una lista (<ul>) cuyos <li> pueden contener otra lista: el submenú. El menú principal se coloca en fila con Flexbox y los enlaces se convierten en bloques (display: block) para poder darles padding. El submenú se oculta con display: none y se muestra cuando el puntero pasa por encima de su <li> padre (li:hover > ul). Para colocarlo justo debajo, el <li> padre lleva position: relative y el submenú position: absolute con top: 100% (la altura completa del padre) y left: 0. Añadir :focus-within hace que el submenú también se abra al navegar con el teclado.',
      example: `.menu li { position: relative; }
.submenu { display: none; position: absolute; top: 100%; left: 0; }
.menu li:hover > .submenu,
.menu li:focus-within > .submenu { display: block; }`,
      starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Menú desplegable</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: Arial, sans-serif; background: #eef1f5; min-height: 320px; }
    ul { list-style: none; }
    a { text-decoration: none; }

    .menu {
      display: flex;
      justify-content: space-around;
      max-width: 700px;
      margin: 20px auto 0;
      background: #1a448a;
      border-radius: 8px;
    }

    .menu > li { position: relative; }

    .menu a {
      display: block;
      padding: 14px 20px;
      color: white;
      font-weight: bold;
    }

    .menu a:hover,
    .menu a:focus { background: #0f2c5c; }

    .submenu {
      display: none;
      position: absolute;
      top: 100%;
      left: 0;
      min-width: 180px;
      background: white;
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
      border-radius: 0 0 8px 8px;
      overflow: hidden;
    }

    .submenu a { color: #1a448a; font-weight: normal; }
    .submenu a:hover,
    .submenu a:focus { background: #dbe6fb; }

    .menu li:hover > .submenu,
    .menu li:focus-within > .submenu { display: block; }
  </style>
</head>
<body>
  <nav>
    <ul class="menu">
      <li><a href="#">Inicio</a></li>
      <li>
        <a href="#">Cursos ▾</a>
        <ul class="submenu">
          <li><a href="#">HTML</a></li>
          <li><a href="#">CSS</a></li>
          <li><a href="#">JavaScript</a></li>
        </ul>
      </li>
      <li>
        <a href="#">Asistencia ▾</a>
        <ul class="submenu">
          <li><a href="#">Horarios</a></li>
          <li><a href="#">Faltas</a></li>
        </ul>
      </li>
      <li><a href="#">Contacto</a></li>
    </ul>
  </nav>
</body>
</html>`,
      quiz: [
        {
          question: '¿Qué posición lleva el submenú para colocarse debajo de su <li> padre?',
          options: ['position: static', 'position: relative', 'position: absolute', 'position: sticky'],
          correctIndex: 2,
          explanation: 'El submenú es absolute y se coloca respecto al <li> padre, que es relative.',
        },
        {
          question: '¿Qué hace top: 100% en el submenú?',
          options: [
            'Lo coloca encima del padre',
            'Lo baja exactamente la altura del padre',
            'Le da la altura de la ventana',
            'Lo centra verticalmente',
          ],
          correctIndex: 1,
          explanation: 'El 100% se refiere a la altura del padre posicionado, así que el submenú empieza justo debajo.',
        },
        {
          question: '¿Por qué se añade li:focus-within > .submenu?',
          options: [
            'Para que funcione en móviles antiguos',
            'Para abrir el submenú al navegar con el teclado',
            'Para animar el submenú',
            'Para ocultar el submenú',
          ],
          correctIndex: 1,
          explanation: ':focus-within se activa cuando el foco está dentro del <li>, por ejemplo al pulsar Tab.',
        },
      ],
      exercise: {
        statement:
          'Convierte este menú vertical en un menú lateral desplegable: el submenú de «Productos» debe estar oculto y aparecer a la DERECHA de su opción (no debajo) al pasar el ratón o al llegar con el teclado. Pista: top: 0 y left: 100%.',
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Ejercicio: menú lateral</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: Arial, sans-serif; padding: 20px; min-height: 260px; }
    ul { list-style: none; }
    .menu { width: 180px; background: #046b3c; }
    .menu a { display: block; padding: 12px 16px; color: white; text-decoration: none; }
    .menu a:hover, .menu a:focus { background: #03542f; }
    /* Escribe aquí tu CSS para el submenú */
  </style>
</head>
<body>
  <nav>
    <ul class="menu">
      <li><a href="#">Inicio</a></li>
      <li>
        <a href="#">Productos ▸</a>
        <ul class="submenu">
          <li><a href="#">Portátiles</a></li>
          <li><a href="#">Monitores</a></li>
          <li><a href="#">Teclados</a></li>
        </ul>
      </li>
      <li><a href="#">Contacto</a></li>
    </ul>
  </nav>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Solución: menú lateral</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: Arial, sans-serif; padding: 20px; min-height: 260px; }
    ul { list-style: none; }
    .menu { width: 180px; background: #046b3c; }
    .menu a { display: block; padding: 12px 16px; color: white; text-decoration: none; }
    .menu a:hover, .menu a:focus { background: #03542f; }

    .menu li { position: relative; }

    .submenu {
      display: none;
      position: absolute;
      top: 0;
      left: 100%;
      width: 170px;
      background: #0b4f8a;
    }

    .menu li:hover > .submenu,
    .menu li:focus-within > .submenu { display: block; }
  </style>
</head>
<body>
  <nav>
    <ul class="menu">
      <li><a href="#">Inicio</a></li>
      <li>
        <a href="#">Productos ▸</a>
        <ul class="submenu">
          <li><a href="#">Portátiles</a></li>
          <li><a href="#">Monitores</a></li>
          <li><a href="#">Teclados</a></li>
        </ul>
      </li>
      <li><a href="#">Contacto</a></li>
    </ul>
  </nav>
</body>
</html>`,
      },
    },
    {
      id: 'formularios',
      title: 'Formularios',
      explanation:
        'Los formularios recogen datos de la persona usuaria. Todo va dentro de <form>, cuyo atributo action indica a dónde se envían los datos y method cómo (post o get). Cada campo debe tener un <label> asociado: su atributo for coincide con el id del campo, y así al pulsar el texto se activa el campo, algo clave para la accesibilidad. <input> cambia según su type (text, email, password, number, date, checkbox, radio, file…), <textarea> sirve para textos largos y <select> con <option> crea listas desplegables. Atributos como required, min, max, maxlength o pattern validan los datos antes de enviarlos, y <fieldset> con <legend> agrupa campos relacionados bajo un título. En esta vista previa los formularios no se envían: son solo de práctica.',
      example: `<form action="guardar.php" method="post">
  <label for="email">Correo</label>
  <input type="email" id="email" name="email" required>
  <button type="submit">Enviar</button>
</form>`,
      starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Formulario de inscripción</title>
  <style>
    body { font-family: Arial, sans-serif; background: #f4f7f5; padding: 16px; }
    form { max-width: 480px; margin: auto; background: white; padding: 20px; border-radius: 10px; }
    fieldset { border: 2px solid #046b3c; border-radius: 8px; margin-bottom: 16px; padding: 12px 16px; }
    legend { color: #046b3c; font-weight: bold; padding: 0 6px; }
    label { display: block; margin: 10px 0 4px; }
    input[type="text"], input[type="email"], input[type="number"], select, textarea {
      width: 100%; padding: 8px; border: 1px solid #9aa5a0; border-radius: 6px; box-sizing: border-box;
    }
    input:focus, select:focus, textarea:focus { outline: 3px solid #0b57d0; }
    input:invalid:not(:placeholder-shown) { border-color: #a61b1b; }
    .opcion { display: inline-flex; gap: 6px; margin-right: 14px; }
    .opcion label { display: inline; margin: 0; }
    button { background: #046b3c; color: white; border: none; padding: 10px 18px; border-radius: 6px; font-size: 1rem; }
  </style>
</head>
<body>
  <form action="#" method="post">
    <fieldset>
      <legend>Datos personales</legend>
      <label for="nombre">Nombre</label>
      <input type="text" id="nombre" name="nombre" placeholder="Tu nombre" required>

      <label for="email">Correo electrónico</label>
      <input type="email" id="email" name="email" placeholder="tu@correo.com" required>

      <label for="edad">Edad</label>
      <input type="number" id="edad" name="edad" min="12" max="99">
    </fieldset>

    <fieldset>
      <legend>Curso</legend>
      <label for="curso">¿Qué quieres aprender?</label>
      <select id="curso" name="curso">
        <option value="html">HTML y CSS</option>
        <option value="js" selected>JavaScript</option>
        <option value="sql">SQL</option>
      </select>

      <p>Modalidad:</p>
      <span class="opcion"><input type="radio" id="presencial" name="modalidad" value="presencial" checked><label for="presencial">Presencial</label></span>
      <span class="opcion"><input type="radio" id="online" name="modalidad" value="online"><label for="online">Online</label></span>

      <label for="comentario">Comentarios</label>
      <textarea id="comentario" name="comentario" rows="3"></textarea>

      <p><span class="opcion"><input type="checkbox" id="novedades" name="novedades"><label for="novedades">Quiero recibir novedades</label></span></p>
    </fieldset>

    <button type="submit">Enviar inscripción</button>
    <button type="reset">Borrar</button>
  </form>
</body>
</html>`,
      quiz: [
        {
          question: '¿Cómo se asocia un <label> con su campo?',
          options: [
            'Con el mismo name en ambos',
            'El for del label coincide con el id del campo',
            'Poniendo el label después del campo',
            'Con el atributo link',
          ],
          correctIndex: 1,
          explanation: 'for="email" en el label y id="email" en el input los conectan.',
        },
        {
          question: '¿Qué atributo obliga a rellenar un campo antes de enviar?',
          options: ['readonly', 'required', 'disabled', 'placeholder'],
          correctIndex: 1,
          explanation: 'required impide enviar el formulario mientras el campo esté vacío.',
        },
        {
          question: 'En un grupo de botones radio, ¿qué deben compartir para que solo se pueda elegir uno?',
          options: ['El mismo id', 'El mismo value', 'El mismo name', 'La misma clase'],
          correctIndex: 2,
          explanation: 'Los radios con el mismo name forman un grupo y solo uno puede estar marcado.',
        },
      ],
      exercise: {
        statement:
          'Crea un formulario de contacto con Flexbox: cada fila tiene la etiqueta a la izquierda (ancho fijo de 140px) y el campo a la derecha ocupando el resto. Debe tener nombre (obligatorio), correo (type="email", obligatorio), asunto (select con 3 opciones), mensaje (textarea) y un botón «Enviar».',
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Ejercicio: formulario de contacto</title>
  <style>
    body { font-family: Arial, sans-serif; background: #6495be; padding: 20px; color: white; }
    form { max-width: 520px; margin: auto; }
    /* Escribe aquí tu CSS */
  </style>
</head>
<body>
  <form action="#" method="post">
    <h1>Formulario de contacto</h1>
    <!-- Escribe aquí las filas del formulario -->
  </form>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Solución: formulario de contacto</title>
  <style>
    body { font-family: Arial, sans-serif; background: #6495be; padding: 20px; color: white; }
    form { max-width: 520px; margin: auto; }

    .fila {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      margin-bottom: 12px;
    }

    .fila label { flex: 0 0 140px; padding-top: 6px; }

    .fila input,
    .fila select,
    .fila textarea {
      flex: 1;
      padding: 6px;
      border: 1px solid white;
      border-radius: 4px;
      font: inherit;
    }

    button {
      margin-left: 150px;
      padding: 8px 16px;
      border: 2px solid white;
      border-radius: 6px;
      background: transparent;
      color: white;
      font-weight: bold;
    }

    button:hover, button:focus { background: white; color: #1a448a; }
  </style>
</head>
<body>
  <form action="#" method="post">
    <h1>Formulario de contacto</h1>
    <div class="fila">
      <label for="nombre">Nombre*</label>
      <input type="text" id="nombre" name="nombre" required>
    </div>
    <div class="fila">
      <label for="correo">Correo*</label>
      <input type="email" id="correo" name="correo" placeholder="ej. hola@contacto.net" required>
    </div>
    <div class="fila">
      <label for="asunto">Asunto</label>
      <select id="asunto" name="asunto">
        <option>Información</option>
        <option>Pedido</option>
        <option>Otros</option>
      </select>
    </div>
    <div class="fila">
      <label for="mensaje">Mensaje</label>
      <textarea id="mensaje" name="mensaje" rows="4"></textarea>
    </div>
    <button type="submit">Enviar</button>
  </form>
</body>
</html>`,
      },
    },
    {
      id: 'transiciones-animaciones',
      title: 'Transiciones y animaciones',
      explanation:
        'Las transiciones suavizan el cambio entre dos estados de un elemento. Necesitan un disparador como :hover, :focus o :active, y se escriben con transition: propiedad duración función retraso, por ejemplo transition: background-color 0.5s ease 0s. Suelen combinarse con transform, que mueve (translate), gira (rotate), escala (scale) o inclina (skew) sin afectar al resto de la página. Las animaciones van más allá: no necesitan disparador, pueden tener varios pasos definidos con @keyframes (from, to o porcentajes) y se controlan con animation-name, animation-duration, animation-iteration-count (por ejemplo infinite) o animation-direction. Es buena práctica respetar a quien prefiere menos movimiento con @media (prefers-reduced-motion: reduce).',
      example: `.boton { transition: transform 0.3s ease; }
.boton:hover { transform: scale(1.1); }

@keyframes latido {
  from { transform: scale(1); }
  to   { transform: scale(1.2); }
}
.corazon { animation: latido 0.8s infinite alternate; }`,
      starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Transiciones y animaciones</title>
  <style>
    body { font-family: Arial, sans-serif; display: flex; flex-wrap: wrap; gap: 30px; padding: 30px; align-items: center; }

    /* 1. Transición: pasa el ratón o tabula hasta el botón */
    .boton {
      padding: 14px 24px;
      border: none;
      border-radius: 8px;
      background-color: #c62828;
      color: white;
      font-size: 1rem;
      transition: background-color 0.6s ease, transform 0.3s ease;
    }
    .boton:hover,
    .boton:focus {
      background-color: #1a448a;
      transform: translateY(-6px) scale(1.05);
    }

    /* 2. Animación con varios pasos */
    @keyframes rebote {
      0%   { transform: translateY(0); }
      50%  { transform: translateY(-40px); }
      100% { transform: translateY(0); }
    }
    .pelota {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: #046b3c;
      animation: rebote 1s ease-in-out infinite;
    }

    /* 3. Animación de giro (cargador) */
    @keyframes girar {
      to { transform: rotate(360deg); }
    }
    .cargador {
      width: 46px;
      height: 46px;
      border: 6px solid #d7dde4;
      border-top-color: #1a448a;
      border-radius: 50%;
      animation: girar 1s linear infinite;
    }

    @media (prefers-reduced-motion: reduce) {
      .pelota, .cargador { animation: none; }
    }
  </style>
</head>
<body>
  <button class="boton">Pásame el ratón</button>
  <div class="pelota" aria-hidden="true"></div>
  <div class="cargador" aria-label="Cargando" role="img"></div>
</body>
</html>`,
      quiz: [
        {
          question: '¿Cuál es la principal diferencia entre una transición y una animación?',
          options: [
            'La transición necesita un disparador y solo va de un estado a otro',
            'La animación solo funciona con :hover',
            'La transición puede repetirse infinitamente',
            'No hay diferencia',
          ],
          correctIndex: 0,
          explanation: 'Las transiciones necesitan un evento (:hover, :focus…) y tienen inicio y fin; las animaciones usan @keyframes y pueden repetirse solas.',
        },
        {
          question: '¿Qué escribe transition para que el color de fondo cambie en 2 segundos?',
          options: ['transition: 2s background-color;', 'transition: background-color 2s;', 'animation: background-color 2s;', 'transform: 2s;'],
          correctIndex: 1,
          explanation: 'El orden es propiedad y después duración: transition: background-color 2s.',
        },
        {
          question: '¿Qué valor hace que una animación se repita sin parar?',
          options: ['animation-direction: alternate', 'animation-iteration-count: infinite', 'animation-fill-mode: forwards', 'animation-delay: 0s'],
          correctIndex: 1,
          explanation: 'animation-iteration-count: infinite repite la animación indefinidamente.',
        },
      ],
      exercise: {
        statement:
          'Crea una tarjeta de producto que, al pasar el ratón (o al recibir el foco), suba 10px, aumente su sombra y gire ligeramente su icono 15 grados, todo con una transición de 0.4s. Además, añade una etiqueta «¡Oferta!» que parpadee suavemente con una animación infinita (opacidad de 1 a 0.4).',
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Ejercicio: tarjeta animada</title>
  <style>
    body { font-family: Arial, sans-serif; background: #eef1f5; padding: 40px; }
    .tarjeta { width: 220px; padding: 20px; background: white; border-radius: 12px; text-align: center; }
    .icono { font-size: 3rem; display: inline-block; }
    .oferta { display: inline-block; background: #c62828; color: white; padding: 4px 10px; border-radius: 20px; }
    /* Escribe aquí tu CSS */
  </style>
</head>
<body>
  <article class="tarjeta" tabindex="0">
    <span class="oferta">¡Oferta!</span>
    <p class="icono" aria-hidden="true">🎧</p>
    <h2>Auriculares</h2>
    <p>59,95 €</p>
  </article>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Solución: tarjeta animada</title>
  <style>
    body { font-family: Arial, sans-serif; background: #eef1f5; padding: 40px; }
    .tarjeta { width: 220px; padding: 20px; background: white; border-radius: 12px; text-align: center; }
    .icono { font-size: 3rem; display: inline-block; }
    .oferta { display: inline-block; background: #c62828; color: white; padding: 4px 10px; border-radius: 20px; }

    .tarjeta {
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
      transition: transform 0.4s ease, box-shadow 0.4s ease;
    }
    .tarjeta:hover,
    .tarjeta:focus {
      transform: translateY(-10px);
      box-shadow: 0 14px 28px rgba(0, 0, 0, 0.25);
    }

    .icono { transition: transform 0.4s ease; }
    .tarjeta:hover .icono,
    .tarjeta:focus .icono { transform: rotate(15deg); }

    @keyframes parpadeo {
      from { opacity: 1; }
      to { opacity: 0.4; }
    }
    .oferta { animation: parpadeo 0.9s ease-in-out infinite alternate; }

    @media (prefers-reduced-motion: reduce) {
      .oferta { animation: none; }
      .tarjeta, .icono { transition: none; }
    }
  </style>
</head>
<body>
  <article class="tarjeta" tabindex="0">
    <span class="oferta">¡Oferta!</span>
    <p class="icono" aria-hidden="true">🎧</p>
    <h2>Auriculares</h2>
    <p>59,95 €</p>
  </article>
</body>
</html>`,
      },
    },
    {
      id: 'responsive-media-queries',
      title: 'Diseño responsive con media queries',
      explanation:
        'Una web responsive se adapta a cualquier pantalla: móvil, tablet u ordenador. Hay tres conceptos clave. El viewport es la zona visible de la página; con <meta name="viewport" content="width=device-width, initial-scale=1"> en el <head> la página usa el ancho real del dispositivo en lugar de verse diminuta. Los breakpoints son los anchos (por ejemplo 576px, 768px o 992px) en los que decidimos cambiar el diseño. Y las media queries son las reglas que se aplican a partir de esos anchos: con el enfoque mobile-first se escribe primero el CSS para móvil y después @media (min-width: 768px) { ... } para pantallas más grandes. Arrastra la esquina de la vista previa para ver cómo cambia el diseño.',
      example: `.tarjetas { display: flex; flex-direction: column; }

@media (min-width: 600px) {
  .tarjetas { flex-direction: row; }
}`,
      starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Página responsive</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: Arial, sans-serif; }
    header { background: #1a448a; color: white; padding: 1rem; text-align: center; }
    h1 { margin: 0; font-size: 1.4rem; }

    /* Móvil (por defecto): todo en una columna */
    .contenedor { display: flex; flex-direction: column; gap: 1rem; padding: 1rem; }
    .tarjeta { background: #eef3ff; padding: 1rem; border-radius: 8px; }
    aside { background: #fff4d6; padding: 1rem; border-radius: 8px; }
    body { background: #f4f7f5; }

    /* Tablet: a partir de 576px, dos tarjetas por fila */
    @media (min-width: 576px) {
      .tarjetas { display: flex; flex-wrap: wrap; gap: 1rem; }
      .tarjeta { flex: 1 1 calc(50% - 1rem); }
      h1 { font-size: 1.8rem; }
    }

    /* Ordenador: a partir de 768px, barra lateral a la derecha */
    @media (min-width: 768px) {
      .contenedor { flex-direction: row; }
      main { flex: 3; }
      aside { flex: 1; }
      body { background: #e3f2ea; }
    }
  </style>
</head>
<body>
  <header><h1>Mi web responsive</h1></header>
  <div class="contenedor">
    <main>
      <div class="tarjetas">
        <article class="tarjeta"><h2>HTML</h2><p>Estructura.</p></article>
        <article class="tarjeta"><h2>CSS</h2><p>Estilo.</p></article>
        <article class="tarjeta"><h2>Flexbox</h2><p>Maquetación.</p></article>
        <article class="tarjeta"><h2>Responsive</h2><p>Adaptación.</p></article>
      </div>
    </main>
    <aside>Barra lateral: debajo en móvil, a la derecha en ordenador.</aside>
  </div>
</body>
</html>`,
      quiz: [
        {
          question: '¿Para qué sirve <meta name="viewport" content="width=device-width, initial-scale=1">?',
          options: [
            'Para cargar más rápido la página',
            'Para que la página use el ancho real del dispositivo sin alejarse',
            'Para bloquear el zoom',
            'Para cambiar la fuente en móviles',
          ],
          correctIndex: 1,
          explanation: 'Sin esa línea, el móvil muestra la página como si fuera de escritorio y todo se ve diminuto.',
        },
        {
          question: 'Con @media (min-width: 768px), ¿cuándo se aplican las reglas?',
          options: ['En pantallas de 768px o más', 'En pantallas de menos de 768px', 'Solo en móviles', 'Solo al imprimir'],
          correctIndex: 0,
          explanation: 'min-width significa «a partir de» ese ancho.',
        },
        {
          question: '¿Qué significa diseñar «mobile-first»?',
          options: [
            'Hacer solo la versión móvil',
            'Escribir primero el CSS para móvil y añadir media queries para pantallas mayores',
            'Usar solo max-width',
            'Ocultar contenido en móvil',
          ],
          correctIndex: 1,
          explanation: 'Se parte del diseño más sencillo (móvil) y se amplía con min-width.',
        },
      ],
      exercise: {
        statement:
          'Haz una galería de 6 cajas que muestre 1 columna en móvil, 2 columnas a partir de 576px y 3 columnas a partir de 992px. El menú de la cabecera debe estar en columna en móvil y en fila a partir de 576px. Usa el enfoque mobile-first.',
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ejercicio: galería responsive</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: Arial, sans-serif; }
    nav ul { list-style: none; margin: 0; padding: 0; background: #046b3c; }
    nav a { display: block; padding: 12px; color: white; text-decoration: none; }
    .caja { background: #0b4f8a; color: white; height: 90px; display: flex; align-items: center; justify-content: center; border-radius: 8px; }
    /* Escribe aquí tu CSS mobile-first */
  </style>
</head>
<body>
  <nav><ul><li><a href="#">Inicio</a></li><li><a href="#">Galería</a></li><li><a href="#">Contacto</a></li></ul></nav>
  <div class="galeria">
    <div class="caja">1</div><div class="caja">2</div><div class="caja">3</div>
    <div class="caja">4</div><div class="caja">5</div><div class="caja">6</div>
  </div>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Solución: galería responsive</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: Arial, sans-serif; }
    nav ul { list-style: none; margin: 0; padding: 0; background: #046b3c; }
    nav a { display: block; padding: 12px; color: white; text-decoration: none; }
    .caja { background: #0b4f8a; color: white; height: 90px; display: flex; align-items: center; justify-content: center; border-radius: 8px; }

    /* Móvil: menú en columna y una caja por fila */
    nav ul { display: flex; flex-direction: column; }
    .galeria { display: flex; flex-wrap: wrap; gap: 12px; padding: 12px; }
    .caja { flex: 1 1 100%; }

    /* A partir de 576px: menú en fila y 2 columnas */
    @media (min-width: 576px) {
      nav ul { flex-direction: row; justify-content: center; }
      .caja { flex-basis: calc(50% - 12px); }
    }

    /* A partir de 992px: 3 columnas */
    @media (min-width: 992px) {
      .caja { flex-basis: calc(33.333% - 12px); }
    }
  </style>
</head>
<body>
  <nav><ul><li><a href="#">Inicio</a></li><li><a href="#">Galería</a></li><li><a href="#">Contacto</a></li></ul></nav>
  <div class="galeria">
    <div class="caja">1</div><div class="caja">2</div><div class="caja">3</div>
    <div class="caja">4</div><div class="caja">5</div><div class="caja">6</div>
  </div>
</body>
</html>`,
      },
    },
  ],
};

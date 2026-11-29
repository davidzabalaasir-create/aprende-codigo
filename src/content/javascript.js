/**
 * Curso de JavaScript.
 * El código se ejecuta en un Web Worker y su salida se muestra en una consola simulada,
 * por eso los ejemplos usan console.log en lugar de manipular la página.
 */

export const javascriptCourse = {
  id: 'javascript',
  title: 'JavaScript',
  runtime: 'js',
  editorLanguage: 'JavaScript',
  lessons: [
    {
      id: 'variables-tipos',
      title: 'Variables y tipos de datos',
      explanation:
        'JavaScript es el lenguaje que da comportamiento a las páginas web. Una variable es un nombre que guarda un valor: con const declaras una variable que no se puede reasignar y con let una que sí puede cambiar. Los tipos de datos básicos son los textos (string, entre comillas), los números (number) y los valores lógicos (boolean: true o false). Con console.log() muestras valores en la consola, y con typeof averiguas el tipo de un valor. Las plantillas de texto, escritas entre comillas invertidas, insertan variables con ${...}.',
      example: `const nombre = "Ana";
let edad = 25;
console.log(nombre, edad);
console.log(typeof edad); // "number"`,
      starterCode: `const nombre = "Ana";
let edad = 25;
const esEstudiante = true;

console.log("Nombre:", nombre);
console.log("Edad:", edad);
console.log("¿Estudia?", esEstudiante);

console.log(typeof nombre, typeof edad, typeof esEstudiante);

// let permite cambiar el valor
edad = edad + 1;
console.log(\`El año que viene \${nombre} tendrá \${edad} años.\`);`,
      quiz: [
        {
          question: '¿Qué palabra declara una variable que NO se puede reasignar?',
          options: ['let', 'var', 'const', 'fixed'],
          correctIndex: 2,
          explanation: 'const crea una variable cuyo valor no puede volver a asignarse.',
        },
        {
          question: '¿Qué muestra console.log(typeof "42")?',
          options: ['number', 'string', 'boolean', 'text'],
          correctIndex: 1,
          explanation: 'Aunque contiene dígitos, "42" va entre comillas, así que es un string.',
        },
        {
          question: 'Si const nombre = "Luis", ¿qué produce `Hola, ${nombre}`?',
          options: ['Hola, ${nombre}', 'Hola, nombre', 'Hola, Luis', 'Un error'],
          correctIndex: 2,
          explanation: 'Las plantillas de texto sustituyen ${nombre} por el valor de la variable.',
        },
      ],
    },
    {
      id: 'operadores-condicionales',
      title: 'Operadores y condicionales',
      explanation:
        'Con las variables de la lección anterior ya puedes hacer cálculos y tomar decisiones. Los operadores aritméticos son +, -, *, / y % (resto de una división). Los de comparación devuelven true o false: === (igual en valor y tipo), !==, >, <, >= y <=. Los lógicos combinan condiciones: && (y), || (o) y ! (no). Con if ejecutas un bloque solo si se cumple una condición; else if añade más casos y else recoge todo lo demás.',
      example: `const nota = 7;
if (nota >= 5) {
  console.log("Aprobado");
} else {
  console.log("Suspenso");
}`,
      starterCode: `const precio = 40;
const cantidad = 3;
const total = precio * cantidad;
console.log("Total:", total);
console.log("¿Es par la cantidad?", cantidad % 2 === 0);

const nota = 7.5;

if (nota >= 9) {
  console.log("Sobresaliente");
} else if (nota >= 7) {
  console.log("Notable");
} else if (nota >= 5) {
  console.log("Aprobado");
} else {
  console.log("Suspenso");
}

const edad = 20;
const tieneEntrada = true;
if (edad >= 18 && tieneEntrada) {
  console.log("Puede entrar al concierto");
}`,
      quiz: [
        {
          question: '¿Cuál es el resultado de 10 % 3?',
          options: ['3', '1', '3.33', '0'],
          correctIndex: 1,
          explanation: '% devuelve el resto de la división: 10 entre 3 es 3 y sobra 1.',
        },
        {
          question: '¿Qué devuelve 5 === "5"?',
          options: ['true', 'false', '5', 'Un error'],
          correctIndex: 1,
          explanation: '=== compara también el tipo: un número no es igual a un string.',
        },
        {
          question: '¿Cuándo es verdadera la expresión a && b?',
          options: [
            'Cuando a o b es verdadero',
            'Solo cuando a y b son verdaderos',
            'Cuando ambos son falsos',
            'Siempre',
          ],
          correctIndex: 1,
          explanation: '&& (y lógico) exige que se cumplan las dos condiciones.',
        },
      ],
    },
    {
      id: 'arrays-bucles',
      title: 'Arrays y bucles',
      explanation:
        'Un array es una lista ordenada de valores escrita entre corchetes: ["HTML", "CSS"]. Cada elemento tiene una posición (índice) que empieza en 0, y la propiedad length indica cuántos elementos hay. Con push() añades un elemento al final. Los bucles repiten código: el bucle for clásico usa un contador, y for...of recorre directamente cada elemento del array. Combinados con las condicionales que ya conoces, permiten procesar listas enteras.',
      example: `const frutas = ["manzana", "pera"];
frutas.push("uva");
for (const fruta of frutas) {
  console.log(fruta);
}`,
      starterCode: `const temas = ["HTML", "CSS", "JavaScript"];
console.log("Primer tema:", temas[0]);
console.log("Número de temas:", temas.length);

temas.push("SQL");
console.log("Temas:", temas);

// Bucle for clásico con contador
for (let i = 0; i < temas.length; i++) {
  console.log(\`Tema \${i + 1}: \${temas[i]}\`);
}

// for...of con una condicional
const notas = [4, 8, 6.5, 9, 3];
let aprobados = 0;
for (const nota of notas) {
  if (nota >= 5) {
    aprobados++;
  }
}
console.log("Aprobados:", aprobados, "de", notas.length);`,
      quiz: [
        {
          question: 'En const letras = ["a", "b", "c"], ¿qué vale letras[1]?',
          options: ['"a"', '"b"', '"c"', 'undefined'],
          correctIndex: 1,
          explanation: 'Los índices empiezan en 0, así que la posición 1 es el segundo elemento.',
        },
        {
          question: '¿Qué método añade un elemento al final de un array?',
          options: ['add()', 'append()', 'push()', 'insert()'],
          correctIndex: 2,
          explanation: 'push() añade uno o más elementos al final y devuelve la nueva longitud.',
        },
        {
          question: '¿Cuántas veces se repite for (let i = 0; i < 3; i++)?',
          options: ['2', '3', '4', 'Infinitas'],
          correctIndex: 1,
          explanation: 'i toma los valores 0, 1 y 2; cuando vale 3 la condición deja de cumplirse.',
        },
      ],
    },
    {
      id: 'funciones',
      title: 'Funciones',
      explanation:
        'Una función es un bloque de código con nombre que puedes reutilizar tantas veces como quieras. Recibe datos de entrada mediante parámetros y puede devolver un resultado con return. Se declara con function nombre(parametros) { ... } y se llama escribiendo su nombre seguido de paréntesis. Las funciones flecha (const doble = (n) => n * 2;) son una forma más corta de escribirlas. Las funciones te permiten agrupar las condicionales y bucles de lecciones anteriores en piezas fáciles de entender.',
      example: `function saludar(nombre) {
  return "Hola, " + nombre;
}
console.log(saludar("Ana"));`,
      starterCode: `function saludar(nombre) {
  return \`¡Hola, \${nombre}!\`;
}

console.log(saludar("Ana"));
console.log(saludar("Luis"));

// Función con varios parámetros
function calcularTotal(precio, cantidad) {
  return precio * cantidad;
}
console.log("Total:", calcularTotal(12.5, 4));

// Función flecha
const esMayorDeEdad = (edad) => edad >= 18;
console.log("¿17 es mayor de edad?", esMayorDeEdad(17));

// Una función que usa un bucle
function media(numeros) {
  let suma = 0;
  for (const n of numeros) {
    suma += n;
  }
  return suma / numeros.length;
}
console.log("Media:", media([6, 8, 10]));`,
      quiz: [
        {
          question: '¿Qué palabra devuelve un valor desde una función?',
          options: ['send', 'output', 'return', 'yield'],
          correctIndex: 2,
          explanation: 'return termina la función y entrega el valor a quien la llamó.',
        },
        {
          question: 'Si const triple = (n) => n * 3, ¿qué devuelve triple(4)?',
          options: ['7', '12', '43', 'undefined'],
          correctIndex: 1,
          explanation: 'La función flecha multiplica el parámetro por 3: 4 × 3 = 12.',
        },
        {
          question: 'En function sumar(a, b) { ... }, ¿qué son a y b?',
          options: ['Variables globales', 'Parámetros', 'Valores de retorno', 'Arrays'],
          correctIndex: 1,
          explanation: 'Los parámetros reciben los valores que se pasan al llamar a la función.',
        },
      ],
    },
    {
      id: 'objetos-metodos-array',
      title: 'Objetos y métodos de arrays',
      explanation:
        'Un objeto agrupa datos relacionados en pares clave: valor, escritos entre llaves, y accedes a ellos con un punto: alumno.nombre. Es habitual tener arrays de objetos, como una lista de productos. Para trabajar con ellos, los arrays tienen métodos que reciben una función (como las de la lección anterior): map() transforma cada elemento y devuelve un array nuevo, filter() se queda con los que cumplen una condición, y reduce() combina todos los elementos en un único valor, como una suma.',
      example: `const alumno = { nombre: "Ana", nota: 8 };
console.log(alumno.nombre);

const dobles = [1, 2, 3].map((n) => n * 2);
console.log(dobles); // [2, 4, 6]`,
      starterCode: `const productos = [
  { nombre: "Portátil", precio: 899.99, stock: 12 },
  { nombre: "Ratón", precio: 24.5, stock: 150 },
  { nombre: "Lámpara", precio: 29.9, stock: 0 },
  { nombre: "Monitor", precio: 249, stock: 25 },
];

console.log("Primer producto:", productos[0].nombre);

// map: transforma cada elemento
const nombres = productos.map((p) => p.nombre);
console.log("Nombres:", nombres);

// filter: se queda con los que cumplen la condición
const disponibles = productos.filter((p) => p.stock > 0);
console.log("Disponibles:", disponibles.length);

// reduce: combina todo en un solo valor
const valorInventario = disponibles.reduce(
  (total, p) => total + p.precio * p.stock,
  0
);
console.log("Valor del inventario:", valorInventario.toFixed(2), "€");

// Encadenar métodos
const baratos = productos
  .filter((p) => p.precio < 100)
  .map((p) => \`\${p.nombre} (\${p.precio} €)\`);
console.log(baratos);`,
      quiz: [
        {
          question: 'Con const coche = { marca: "Seat", año: 2020 }, ¿cómo obtienes la marca?',
          options: ['coche[marca]', 'coche.marca', 'coche->marca', 'marca.coche'],
          correctIndex: 1,
          explanation: 'Se accede a una propiedad con la notación de punto: objeto.propiedad.',
        },
        {
          question: '¿Qué devuelve [1, 2, 3, 4].filter((n) => n > 2)?',
          options: ['[1, 2]', '[3, 4]', '[true, true]', '2'],
          correctIndex: 1,
          explanation: 'filter conserva solo los elementos para los que la función devuelve true.',
        },
        {
          question: '¿Qué método convierte un array en un único valor, por ejemplo una suma?',
          options: ['map()', 'filter()', 'reduce()', 'push()'],
          correctIndex: 2,
          explanation: 'reduce() acumula los elementos en un solo resultado.',
        },
      ],
    },
  ],
};

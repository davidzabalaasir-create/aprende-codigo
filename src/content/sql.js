/**
 * Curso de SQL.
 * Todas las consultas se ejecutan con SQLite (sql.js) sobre las tablas
 * definidas en sampleDatabase.js: clientes, productos y pedidos.
 */

export const sqlCourse = {
  id: 'sql',
  title: 'SQL',
  runtime: 'sql',
  editorLanguage: 'SQL',
  lessons: [
    {
      id: 'select-from',
      title: 'Consultar datos con SELECT',
      explanation:
        'SQL (Structured Query Language) es el lenguaje para consultar y gestionar bases de datos relacionales, que guardan la información en tablas formadas por filas y columnas. La instrucción más usada es SELECT: después de SELECT escribes las columnas que quieres ver, separadas por comas, y después de FROM la tabla de la que salen. El asterisco (*) significa "todas las columnas". Cada sentencia termina con punto y coma. En esta lección trabajarás con las tablas clientes, productos y pedidos.',
      example: `SELECT nombre, ciudad
FROM clientes;`,
      starterCode: `-- Todas las columnas de la tabla productos
SELECT * FROM productos;

-- Solo algunas columnas
SELECT nombre, ciudad FROM clientes;

-- AS da un nombre nuevo a una columna del resultado
SELECT nombre AS producto, precio AS precio_euros FROM productos;`,
      quiz: [
        {
          question: '¿Qué significa el asterisco en SELECT * FROM clientes?',
          options: ['Ninguna columna', 'Todas las columnas', 'La primera columna', 'Todas las tablas'],
          correctIndex: 1,
          explanation: '* selecciona todas las columnas de la tabla indicada.',
        },
        {
          question: '¿Qué palabra indica de qué tabla salen los datos?',
          options: ['WHERE', 'TABLE', 'FROM', 'INTO'],
          correctIndex: 2,
          explanation: 'FROM va seguida del nombre de la tabla que se consulta.',
        },
        {
          question: '¿Cuál es una consulta correcta?',
          options: [
            'SELECT FROM productos nombre;',
            'SELECT nombre, precio FROM productos;',
            'GET nombre FROM productos;',
            'SELECT nombre precio IN productos;',
          ],
          correctIndex: 1,
          explanation: 'El orden es SELECT columnas FROM tabla, con las columnas separadas por comas.',
        },
      ],
    },
    {
      id: 'where',
      title: 'Filtrar filas con WHERE',
      explanation:
        'Ya sabes elegir columnas; ahora vas a elegir filas. La cláusula WHERE, que va después de FROM, deja en el resultado solo las filas que cumplen una condición. Puedes comparar con =, <> (distinto), >, <, >= y <=, y combinar condiciones con AND (ambas) y OR (alguna). Los textos van entre comillas simples. LIKE busca patrones: el símbolo % representa cualquier secuencia de caracteres, así que LIKE \'M%\' encuentra todo lo que empieza por M. BETWEEN comprueba si un valor está dentro de un rango.',
      example: `SELECT nombre, precio
FROM productos
WHERE precio < 50;`,
      starterCode: `-- Productos que cuestan menos de 50 €
SELECT nombre, precio FROM productos WHERE precio < 50;

-- Clientes de Madrid
SELECT nombre, email FROM clientes WHERE ciudad = 'Madrid';

-- Dos condiciones a la vez
SELECT nombre, categoria, stock
FROM productos
WHERE categoria = 'Informática' AND stock > 30;

-- Clientes cuyo nombre empieza por L
SELECT nombre FROM clientes WHERE nombre LIKE 'L%';

-- Precios dentro de un rango
SELECT nombre, precio FROM productos WHERE precio BETWEEN 30 AND 100;`,
      quiz: [
        {
          question: '¿Qué consulta devuelve los clientes de Barcelona?',
          options: [
            "SELECT * FROM clientes WHERE ciudad = 'Barcelona';",
            "SELECT * FROM clientes IF ciudad = 'Barcelona';",
            "SELECT * WHERE ciudad = 'Barcelona' FROM clientes;",
            "SELECT Barcelona FROM clientes;",
          ],
          correctIndex: 0,
          explanation: 'WHERE va después de FROM y los textos se escriben entre comillas simples.',
        },
        {
          question: '¿Qué encuentra nombre LIKE \'%a\'?',
          options: [
            'Nombres que empiezan por a',
            'Nombres que terminan en a',
            'Nombres que son exactamente "a"',
            'Nombres sin la letra a',
          ],
          correctIndex: 1,
          explanation: '% representa cualquier texto delante, así que el valor debe terminar en "a".',
        },
        {
          question: 'Con WHERE precio > 100 OR stock = 0, ¿qué filas aparecen?',
          options: [
            'Solo las que cumplen las dos condiciones',
            'Las que cumplen al menos una condición',
            'Ninguna',
            'Todas',
          ],
          correctIndex: 1,
          explanation: 'OR es verdadero si se cumple cualquiera de las dos condiciones.',
        },
      ],
    },
    {
      id: 'order-by-limit',
      title: 'Ordenar y limitar resultados',
      explanation:
        'Después de filtrar con WHERE, a menudo quieres ordenar el resultado. ORDER BY ordena las filas por una o varias columnas: ASC de menor a mayor (es el valor por defecto) y DESC de mayor a menor. Si ordenas por varias columnas, la segunda solo decide cuando hay empate en la primera. LIMIT, que se escribe al final, restringe cuántas filas se devuelven; combinado con ORDER BY sirve para obtener, por ejemplo, los tres productos más caros. DISTINCT elimina las filas repetidas del resultado.',
      example: `SELECT nombre, precio
FROM productos
ORDER BY precio DESC
LIMIT 3;`,
      starterCode: `-- Los 3 productos más caros
SELECT nombre, precio
FROM productos
ORDER BY precio DESC
LIMIT 3;

-- Clientes ordenados por ciudad y, dentro de cada ciudad, por nombre
SELECT ciudad, nombre
FROM clientes
ORDER BY ciudad ASC, nombre ASC;

-- WHERE + ORDER BY: productos con stock, del más barato al más caro
SELECT nombre, precio, stock
FROM productos
WHERE stock > 0
ORDER BY precio;

-- Ciudades sin repetir
SELECT DISTINCT ciudad FROM clientes ORDER BY ciudad;`,
      quiz: [
        {
          question: '¿Cómo ordenas de mayor a menor?',
          options: ['ORDER BY precio ASC', 'ORDER BY precio DESC', 'SORT precio DOWN', 'ORDER precio REVERSE'],
          correctIndex: 1,
          explanation: 'DESC (descendente) ordena de mayor a menor.',
        },
        {
          question: '¿Qué hace LIMIT 5?',
          options: [
            'Salta las 5 primeras filas',
            'Devuelve como máximo 5 filas',
            'Devuelve filas cuyo id es menor que 5',
            'Repite el resultado 5 veces',
          ],
          correctIndex: 1,
          explanation: 'LIMIT fija el número máximo de filas del resultado.',
        },
        {
          question: '¿En qué orden se escriben estas cláusulas?',
          options: [
            'SELECT, WHERE, FROM, ORDER BY',
            'SELECT, FROM, ORDER BY, WHERE',
            'SELECT, FROM, WHERE, ORDER BY, LIMIT',
            'FROM, SELECT, LIMIT, WHERE',
          ],
          correctIndex: 2,
          explanation: 'El orden correcto es SELECT … FROM … WHERE … ORDER BY … LIMIT.',
        },
      ],
    },
    {
      id: 'agregacion-group-by',
      title: 'Funciones de agregación y GROUP BY',
      explanation:
        'Las funciones de agregación resumen muchas filas en un solo valor: COUNT cuenta filas, SUM suma, AVG calcula la media, y MIN y MAX dan el valor más pequeño y el más grande. GROUP BY agrupa las filas que comparten un valor (por ejemplo, la misma categoría) y aplica la función a cada grupo por separado. Para filtrar grupos ya calculados no sirve WHERE, que actúa antes de agrupar; se usa HAVING. ROUND(valor, 2) redondea a dos decimales.',
      example: `SELECT categoria, COUNT(*) AS total
FROM productos
GROUP BY categoria;`,
      starterCode: `-- ¿Cuántos clientes hay?
SELECT COUNT(*) AS total_clientes FROM clientes;

-- Precio mínimo, máximo y medio
SELECT MIN(precio) AS minimo,
       MAX(precio) AS maximo,
       ROUND(AVG(precio), 2) AS medio
FROM productos;

-- Número de productos y stock total por categoría
SELECT categoria,
       COUNT(*) AS num_productos,
       SUM(stock) AS stock_total
FROM productos
GROUP BY categoria
ORDER BY num_productos DESC;

-- Ciudades con más de un cliente (HAVING filtra grupos)
SELECT ciudad, COUNT(*) AS clientes
FROM clientes
GROUP BY ciudad
HAVING COUNT(*) > 1;`,
      quiz: [
        {
          question: '¿Qué función calcula la media de una columna?',
          options: ['SUM()', 'MEAN()', 'AVG()', 'COUNT()'],
          correctIndex: 2,
          explanation: 'AVG (average) devuelve el promedio de los valores.',
        },
        {
          question: '¿Para qué sirve GROUP BY categoria?',
          options: [
            'Ordena por categoría',
            'Calcula las funciones de agregación por cada categoría',
            'Elimina la columna categoría',
            'Filtra una sola categoría',
          ],
          correctIndex: 1,
          explanation: 'GROUP BY forma un grupo por cada valor distinto y resume cada uno.',
        },
        {
          question: '¿Qué cláusula filtra grupos después de agrupar?',
          options: ['WHERE', 'HAVING', 'LIMIT', 'FILTER'],
          correctIndex: 1,
          explanation: 'HAVING se evalúa después de GROUP BY; WHERE actúa antes, sobre filas individuales.',
        },
      ],
    },
    {
      id: 'join',
      title: 'Combinar tablas con JOIN',
      explanation:
        'Los datos suelen repartirse en varias tablas relacionadas: cada pedido guarda el id del cliente (cliente_id) y el del producto (producto_id) en lugar de repetir sus nombres. INNER JOIN une las filas de dos tablas cuando se cumple la condición escrita tras ON, normalmente que una clave coincida con un id. Dar alias cortos a las tablas (pedidos AS p) hace la consulta más legible, y escribir alias.columna evita confusiones cuando dos tablas tienen columnas con el mismo nombre. Sobre el resultado puedes aplicar todo lo aprendido: WHERE, GROUP BY y ORDER BY.',
      example: `SELECT c.nombre, p.fecha
FROM pedidos AS p
INNER JOIN clientes AS c ON p.cliente_id = c.id;`,
      starterCode: `-- Cada pedido con el nombre del cliente y del producto
SELECT p.id, c.nombre AS cliente, pr.nombre AS producto, p.cantidad, p.fecha
FROM pedidos AS p
INNER JOIN clientes AS c ON p.cliente_id = c.id
INNER JOIN productos AS pr ON p.producto_id = pr.id
ORDER BY p.id;

-- Cuánto ha gastado cada cliente (JOIN + GROUP BY)
SELECT c.nombre,
       COUNT(p.id) AS pedidos,
       ROUND(SUM(p.cantidad * pr.precio), 2) AS total_gastado
FROM pedidos AS p
INNER JOIN clientes AS c ON p.cliente_id = c.id
INNER JOIN productos AS pr ON p.producto_id = pr.id
GROUP BY c.id, c.nombre
ORDER BY total_gastado DESC;`,
      quiz: [
        {
          question: '¿Qué indica la condición escrita después de ON?',
          options: [
            'Qué columnas se muestran',
            'Cómo se relacionan las filas de ambas tablas',
            'El orden del resultado',
            'Cuántas filas se devuelven',
          ],
          correctIndex: 1,
          explanation: 'ON define cuándo una fila de una tabla corresponde a otra, por ejemplo p.cliente_id = c.id.',
        },
        {
          question: 'Con INNER JOIN, ¿qué pasa con un cliente que no tiene pedidos?',
          options: [
            'Aparece con valores vacíos',
            'No aparece en el resultado',
            'Aparece dos veces',
            'Provoca un error',
          ],
          correctIndex: 1,
          explanation: 'INNER JOIN solo devuelve filas con coincidencia en ambas tablas (Elena Torres no tiene pedidos).',
        },
        {
          question: 'En FROM pedidos AS p, ¿qué es p?',
          options: ['Una nueva tabla', 'Un alias de la tabla pedidos', 'Una columna', 'Una función'],
          correctIndex: 1,
          explanation: 'AS asigna un alias, un nombre corto con el que referirse a la tabla.',
        },
      ],
    },
  ],
};

/**
 * Datos de ejemplo para el curso de SQL.
 * Se cargan en una base de datos SQLite en memoria antes de cada ejecución,
 * así los cambios (INSERT, UPDATE, DELETE) nunca afectan a la siguiente.
 */

export const SAMPLE_DATABASE_SQL = `
CREATE TABLE clientes (
  id INTEGER PRIMARY KEY,
  nombre TEXT NOT NULL,
  ciudad TEXT NOT NULL,
  email TEXT NOT NULL,
  fecha_registro TEXT NOT NULL
);

CREATE TABLE productos (
  id INTEGER PRIMARY KEY,
  nombre TEXT NOT NULL,
  categoria TEXT NOT NULL,
  precio REAL NOT NULL,
  stock INTEGER NOT NULL
);

CREATE TABLE pedidos (
  id INTEGER PRIMARY KEY,
  cliente_id INTEGER NOT NULL REFERENCES clientes(id),
  producto_id INTEGER NOT NULL REFERENCES productos(id),
  cantidad INTEGER NOT NULL,
  fecha TEXT NOT NULL
);

INSERT INTO clientes (id, nombre, ciudad, email, fecha_registro) VALUES
  (1, 'Ana García', 'Madrid', 'ana@ejemplo.com', '2023-01-15'),
  (2, 'Luis Martínez', 'Barcelona', 'luis@ejemplo.com', '2023-02-20'),
  (3, 'María López', 'Sevilla', 'maria@ejemplo.com', '2023-03-05'),
  (4, 'Carlos Sánchez', 'Madrid', 'carlos@ejemplo.com', '2023-04-11'),
  (5, 'Lucía Fernández', 'Valencia', 'lucia@ejemplo.com', '2023-06-30'),
  (6, 'Javier Romero', 'Barcelona', 'javier@ejemplo.com', '2023-08-08'),
  (7, 'Elena Torres', 'Bilbao', 'elena@ejemplo.com', '2023-10-21'),
  (8, 'Pablo Ruiz', 'Madrid', 'pablo@ejemplo.com', '2024-01-03');

INSERT INTO productos (id, nombre, categoria, precio, stock) VALUES
  (1, 'Portátil', 'Informática', 899.99, 12),
  (2, 'Ratón inalámbrico', 'Informática', 24.50, 150),
  (3, 'Teclado mecánico', 'Informática', 79.90, 40),
  (4, 'Monitor 27 pulgadas', 'Informática', 249.00, 25),
  (5, 'Auriculares', 'Audio', 59.95, 80),
  (6, 'Altavoz Bluetooth', 'Audio', 39.99, 60),
  (7, 'Silla de oficina', 'Mobiliario', 149.00, 15),
  (8, 'Escritorio', 'Mobiliario', 199.50, 8),
  (9, 'Lámpara LED', 'Mobiliario', 29.90, 0),
  (10, 'Webcam HD', 'Informática', 45.00, 35);

INSERT INTO pedidos (id, cliente_id, producto_id, cantidad, fecha) VALUES
  (1, 1, 1, 1, '2024-01-10'),
  (2, 1, 2, 2, '2024-01-10'),
  (3, 2, 5, 1, '2024-02-03'),
  (4, 3, 7, 1, '2024-02-14'),
  (5, 4, 3, 1, '2024-03-01'),
  (6, 4, 4, 2, '2024-03-01'),
  (7, 5, 6, 3, '2024-03-20'),
  (8, 6, 1, 1, '2024-04-05'),
  (9, 2, 2, 1, '2024-04-18'),
  (10, 8, 8, 1, '2024-05-02'),
  (11, 1, 10, 1, '2024-05-15'),
  (12, 3, 5, 2, '2024-06-01');
`;

/** Descripción legible de las tablas, para mostrarla junto al editor. */
export const SAMPLE_DATABASE_SCHEMA = [
  {
    table: 'clientes',
    columns: ['id', 'nombre', 'ciudad', 'email', 'fecha_registro'],
    rows: 8,
  },
  {
    table: 'productos',
    columns: ['id', 'nombre', 'categoria', 'precio', 'stock'],
    rows: 10,
  },
  {
    table: 'pedidos',
    columns: ['id', 'cliente_id', 'producto_id', 'cantidad', 'fecha'],
    rows: 12,
  },
];

import { describe, expect, it, beforeAll } from 'vitest';
import vm from 'node:vm';
import initSqlJs from 'sql.js';
import { courses, adjacentLessons, findLesson } from '../src/content/courses.js';
import { executeSql, translateSqlError } from '../src/editor/runners/executeSql.js';
import { formatValue } from '../src/editor/runners/formatValue.js';
import { parseHash } from '../src/hooks/useHashRoute.js';

const byRuntime = (runtime) => courses.find((course) => course.runtime === runtime);

describe('estructura del contenido', () => {
  it('tiene cuatro cursos: HTML y CSS, CSS avanzado, JavaScript y SQL', () => {
    expect(courses.map((course) => course.title)).toEqual(['HTML y CSS', 'CSS avanzado', 'JavaScript', 'SQL']);
  });

  it('las lecciones de CSS avanzado tienen un ejercicio con solución completa', () => {
    const course = courses.find((item) => item.id === 'css-avanzado');
    for (const lesson of course.lessons) {
      const { statement, starterCode, solutionCode } = lesson.exercise;
      expect(statement.length).toBeGreaterThan(50);
      expect(starterCode).toMatch(/<html[\s>]/);
      expect(solutionCode).toMatch(/<html[\s>]/);
      expect(solutionCode).not.toBe(starterCode);
      expect(solutionCode).not.toMatch(/<script/i);
    }
  });

  it.each(courses.map((course) => [course.title, course]))('%s tiene exactamente 5 lecciones completas', (_, course) => {
    expect(course.lessons).toHaveLength(5);
    const ids = new Set(course.lessons.map((lesson) => lesson.id));
    expect(ids.size).toBe(5);

    for (const lesson of course.lessons) {
      expect(lesson.title).toBeTruthy();
      expect(lesson.explanation.length).toBeGreaterThan(100);
      expect(lesson.example.trim()).not.toBe('');
      expect(lesson.starterCode.trim()).not.toBe('');
      expect(lesson.quiz).toHaveLength(3);

      for (const question of lesson.quiz) {
        expect(question.question).toBeTruthy();
        expect(question.options).toHaveLength(4);
        expect(new Set(question.options).size).toBe(4);
        expect(Number.isInteger(question.correctIndex)).toBe(true);
        expect(question.correctIndex).toBeGreaterThanOrEqual(0);
        expect(question.correctIndex).toBeLessThan(question.options.length);
        expect(question.explanation).toBeTruthy();
      }
    }
  });

  it('resuelve rutas y lecciones adyacentes', () => {
    expect(parseHash('#/sql/3')).toEqual({ view: 'lesson', courseId: 'sql', lessonNumber: 3 });
    expect(parseHash('#/ejemplos')).toEqual({ view: 'examples' });
    expect(parseHash('#/ejemplos/Flex_fila')).toEqual({ view: 'example', folder: 'Flex_fila' });
    expect(parseHash('#/ejemplos/../x')).toBeNull();
    expect(parseHash('#/otra-cosa')).toBeNull();
    expect(findLesson('sql', 3).lesson.id).toBe('order-by-limit');
    expect(findLesson('sql', 6)).toBeNull();
    expect(findLesson('python', 1)).toBeNull();

    const fromLastHtml = adjacentLessons('html-css', 4);
    expect(fromLastHtml.next.course.id).toBe('css-avanzado');
    expect(adjacentLessons('html-css', 0).previous).toBeNull();
    expect(adjacentLessons('sql', 4).next).toBeNull();
  });
});

describe('ejemplos de SQL', () => {
  let SQL;
  beforeAll(async () => {
    SQL = await initSqlJs();
  });

  const lessons = byRuntime('sql').lessons;

  it.each(lessons.map((lesson) => [lesson.title, lesson]))('"%s" se ejecuta sin errores y devuelve filas', (_, lesson) => {
    for (const code of [lesson.starterCode, lesson.example]) {
      const { results, error } = executeSql(SQL, code);
      expect(error).toBeNull();
      expect(results.length).toBeGreaterThan(0);
      for (const result of results) {
        expect(result.kind).toBe('rows');
        expect(result.rows.length).toBeGreaterThan(0);
      }
    }
  });

  it('INNER JOIN excluye al cliente sin pedidos', () => {
    const { results } = executeSql(
      SQL,
      'SELECT DISTINCT c.nombre FROM pedidos AS p INNER JOIN clientes AS c ON p.cliente_id = c.id;'
    );
    const names = results[0].rows.map((row) => row[0]);
    expect(names).not.toContain('Elena Torres');
    expect(names).toHaveLength(7);
  });

  it('cada ejecución parte de los datos originales', () => {
    const first = executeSql(SQL, 'DELETE FROM clientes; SELECT COUNT(*) FROM clientes;');
    expect(first.results[0]).toMatchObject({ kind: 'changes', changes: 8 });
    expect(first.results[1].rows[0][0]).toBe(0);
    const second = executeSql(SQL, 'SELECT COUNT(*) FROM clientes;');
    expect(second.results[0].rows[0][0]).toBe(8);
  });

  it('traduce los errores al español', () => {
    const { error } = executeSql(SQL, 'SELECT * FROM usuarios;');
    expect(error.message).toContain('La tabla "usuarios" no existe');
    expect(translateSqlError('near "FORM": syntax error')).toContain('Error de sintaxis');
  });
});

describe('ejemplos de JavaScript', () => {
  const lessons = byRuntime('js').lessons;

  function runInSandbox(code) {
    const output = [];
    const capture = (...args) => output.push(args.map((arg) => formatValue(arg)).join(' '));
    const context = vm.createContext({ console: { log: capture, info: capture, warn: capture, error: capture } });
    vm.runInContext(code, context, { timeout: 1000 });
    return output;
  }

  it.each(lessons.map((lesson) => [lesson.title, lesson]))('"%s" se ejecuta sin lanzar errores', (_, lesson) => {
    expect(runInSandbox(lesson.starterCode).length).toBeGreaterThan(0);
    expect(runInSandbox(lesson.example).length).toBeGreaterThan(0);
  });

  it('produce la salida esperada en la lección de objetos', () => {
    const output = runInSandbox(lessons[4].starterCode);
    expect(output).toContain('Nombres: ["Portátil", "Ratón", "Lámpara", "Monitor"]');
    expect(output).toContain('Disponibles: 3');
  });

  it('formatea valores como la consola', () => {
    expect(formatValue({ nombre: 'Ana', notas: [8, 9] })).toBe('{ nombre: "Ana", notas: [8, 9] }');
    const circular = { a: 1 };
    circular.self = circular;
    expect(formatValue(circular)).toBe('{ a: 1, self: [Circular] }');
  });
});

import { cssAvanzadoCourse } from './cssAvanzado.js';
import { htmlCssCourse } from './htmlCss.js';
import { javascriptCourse } from './javascript.js';
import { sqlCourse } from './sql.js';

/** Cursos en el orden en que aparecen en el menú lateral. */
export const courses = [htmlCssCourse, cssAvanzadoCourse, javascriptCourse, sqlCourse];

export function findCourse(courseId) {
  return courses.find((course) => course.id === courseId);
}

/**
 * Busca una lección por su posición (1-5) dentro de un curso.
 * Devuelve null si la ruta no existe.
 */
export function findLesson(courseId, lessonNumber) {
  const course = findCourse(courseId);
  const lesson = course?.lessons[lessonNumber - 1];
  return lesson ? { course, lesson, index: lessonNumber - 1 } : null;
}

export function lessonPath(courseId, lessonNumber) {
  return `#/${courseId}/${lessonNumber}`;
}

/** Lección anterior y siguiente, cruzando de un curso al siguiente. */
export function adjacentLessons(courseId, lessonIndex) {
  const flat = courses.flatMap((course) =>
    course.lessons.map((lesson, index) => ({ course, lesson, number: index + 1 }))
  );
  const position = flat.findIndex(
    (item) => item.course.id === courseId && item.number === lessonIndex + 1
  );
  return {
    previous: position > 0 ? flat[position - 1] : null,
    next: position < flat.length - 1 ? flat[position + 1] : null,
  };
}

import { useEffect, useRef } from 'react';
import { adjacentLessons, lessonPath } from '../content/courses.js';
import { LivePlayground } from '../editor/LivePlayground.jsx';
import { Exercise } from '../exercises/Exercise.jsx';
import { useProgress } from '../progress/ProgressContext.jsx';
import { lessonKey } from '../progress/progressStore.js';
import { Quiz } from '../quiz/Quiz.jsx';

/** Contenido principal: explicación, ejemplo, editor en vivo, ejercicio y cuestionario. */
export function LessonView({ course, lesson, index }) {
  const headingRef = useRef(null);
  const { progress, recordResult } = useProgress();
  const { previous, next } = adjacentLessons(course.id, index);
  const key = lessonKey(course.id, lesson.id);
  const saved = progress.lessons[key];

  // Al cambiar de lección: título de la pestaña, scroll arriba y foco en el título.
  useEffect(() => {
    document.title = `${lesson.title} · ${course.title} · Aprende Código`;
    window.scrollTo({ top: 0 });
    headingRef.current?.focus({ preventScroll: true });
  }, [course.title, lesson.title]);

  return (
    <article className="lesson">
      <p className="lesson__breadcrumb">
        {course.title} · Lección {index + 1} de {course.lessons.length}
        {saved && (
          <span className="badge badge--done">
            ✔ Completada · mejor puntuación {saved.bestScore}/{saved.total}
          </span>
        )}
      </p>
      <h1 ref={headingRef} tabIndex={-1}>
        {lesson.title}
      </h1>

      <section className="lesson__intro" aria-label="Explicación">
        <p>{lesson.explanation}</p>
        <h2 className="lesson__example-title">Ejemplo</h2>
        <pre className="code-block">
          <code>{lesson.example}</code>
        </pre>
      </section>

      <LivePlayground runtime={course.runtime} language={course.editorLanguage} initialCode={lesson.starterCode} />

      {lesson.exercise && (
        <Exercise exercise={lesson.exercise} runtime={course.runtime} language={course.editorLanguage} />
      )}

      <Quiz questions={lesson.quiz} onComplete={(score, total) => recordResult(key, score, total)} />

      <nav className="lesson-nav" aria-label="Navegación entre lecciones">
        {previous ? (
          <a className="button button--secondary" href={lessonPath(previous.course.id, previous.number)}>
            ← <span className="visually-hidden">Anterior: </span>
            {previous.lesson.title}
          </a>
        ) : (
          <span />
        )}
        {next && (
          <a className="button button--primary" href={lessonPath(next.course.id, next.number)}>
            <span className="visually-hidden">Siguiente: </span>
            {next.lesson.title} →
          </a>
        )}
      </nav>
    </article>
  );
}

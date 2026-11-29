import { lessonPath } from '../content/courses.js';
import { useProgress } from '../progress/ProgressContext.jsx';
import { countCompleted, isLessonCompleted, lessonKey } from '../progress/progressStore.js';

/** Menú lateral: cursos con su progreso, biblioteca de ejemplos y borrado del progreso. */
export function Sidebar({ id, courses, route, open, onNavigate, examplesCount }) {
  const { progress, resetProgress } = useProgress();
  const hasProgress = Object.keys(progress.lessons).length > 0;
  const inExamples = route?.view === 'examples' || route?.view === 'example';

  function handleReset() {
    if (window.confirm('¿Seguro que quieres borrar todo tu progreso? No se puede deshacer.')) {
      resetProgress();
    }
  }

  return (
    <nav id={id} className={`sidebar${open ? ' is-open' : ''}`} aria-label="Cursos y lecciones">
      {courses.map((course) => {
        const done = countCompleted(progress, course.id, course.lessons);
        return (
          <section key={course.id} className="sidebar__course" aria-labelledby={`menu-${course.id}`}>
            <h2 id={`menu-${course.id}`} className="sidebar__course-title">
              <span>{course.title}</span>
              <span className="sidebar__count">
                <span className="visually-hidden">Completadas: </span>
                {done}/{course.lessons.length}
              </span>
            </h2>
            <ol className="sidebar__lessons">
              {course.lessons.map((lesson, index) => {
                const isCurrent =
                  route?.view === 'lesson' && course.id === route.courseId && index + 1 === route.lessonNumber;
                const completed = isLessonCompleted(progress, lessonKey(course.id, lesson.id));
                return (
                  <li key={lesson.id}>
                    <a
                      href={lessonPath(course.id, index + 1)}
                      className={`sidebar__link${isCurrent ? ' is-current' : ''}${completed ? ' is-done' : ''}`}
                      aria-current={isCurrent ? 'page' : undefined}
                      onClick={onNavigate}
                    >
                      <span className="sidebar__number" aria-hidden="true">
                        {completed ? '✔' : index + 1}
                      </span>
                      <span>
                        {lesson.title}
                        {completed && <span className="visually-hidden"> (completada)</span>}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}

      <section className="sidebar__course" aria-labelledby="menu-ejemplos">
        <h2 id="menu-ejemplos" className="sidebar__course-title">
          <span>Biblioteca</span>
        </h2>
        <a
          href="#/ejemplos"
          className={`sidebar__link${inExamples ? ' is-current' : ''}`}
          aria-current={inExamples ? 'page' : undefined}
          onClick={onNavigate}
        >
          <span className="sidebar__number" aria-hidden="true">
            ★
          </span>
          Ejemplos HTML y CSS{examplesCount ? ` (${examplesCount})` : ''}
        </a>
      </section>

      {hasProgress && (
        <button type="button" className="button button--secondary sidebar__reset" onClick={handleReset}>
          Borrar progreso
        </button>
      )}
    </nav>
  );
}

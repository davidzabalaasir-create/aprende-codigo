import { useEffect, useRef, useState } from 'react';
import { courses, findLesson, lessonPath } from './content/courses.js';
import { ExampleDetail } from './examples/ExampleDetail.jsx';
import { ExamplesView } from './examples/ExamplesView.jsx';
import { EXAMPLES_TOTAL } from './examples/useExamplesCatalog.js';
import { useHashRoute } from './hooks/useHashRoute.js';
import { useTheme } from './hooks/useTheme.js';
import { AppHeader } from './layout/AppHeader.jsx';
import { LessonView } from './layout/LessonView.jsx';
import { Sidebar } from './layout/Sidebar.jsx';
import { ProgressProvider } from './progress/ProgressContext.jsx';

const MENU_ID = 'menu-lecciones';
const FIRST_LESSON = lessonPath(courses[0].id, 1);

function MainContent({ route, found }) {
  if (route?.view === 'examples') return <ExamplesView />;
  if (route?.view === 'example') return <ExampleDetail key={route.folder} folder={route.folder} />;
  if (found) {
    return (
      <LessonView
        key={`${found.course.id}/${found.lesson.id}`}
        course={found.course}
        lesson={found.lesson}
        index={found.index}
      />
    );
  }
  return null;
}

export default function App() {
  const route = useHashRoute();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const found = route?.view === 'lesson' ? findLesson(route.courseId, route.lessonNumber) : null;
  const isValidRoute = Boolean(found) || route?.view === 'examples' || route?.view === 'example';

  // Rutas vacías o desconocidas llevan a la primera lección.
  useEffect(() => {
    if (!isValidRoute) window.location.replace(FIRST_LESSON);
  }, [isValidRoute]);

  // Escape cierra el menú en móvil y devuelve el foco al botón.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <ProgressProvider>
      <a
        className="skip-link"
        href="#contenido"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById('contenido')?.focus();
        }}
      >
        Saltar al contenido
      </a>
      <AppHeader
        ref={menuButtonRef}
        menuOpen={menuOpen}
        menuId={MENU_ID}
        onToggleMenu={() => setMenuOpen((open) => !open)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <div className="layout">
        <Sidebar
          id={MENU_ID}
          courses={courses}
          route={route}
          open={menuOpen}
          onNavigate={() => setMenuOpen(false)}
          examplesCount={EXAMPLES_TOTAL}
        />
        <main id="contenido" className="content" tabIndex={-1}>
          <MainContent route={route} found={found} />
        </main>
      </div>
    </ProgressProvider>
  );
}

/**
 * Lógica pura del progreso (sin React), para poder probarla con tests.
 * Forma de los datos: { version: 1, lessons: { "curso/leccion": { bestScore, total, completedAt } } }
 */

export const PROGRESS_STORAGE_KEY = 'aprende-codigo:progreso:v1';

export function emptyProgress() {
  return { version: 1, lessons: {} };
}

export function lessonKey(courseId, lessonId) {
  return `${courseId}/${lessonId}`;
}

/** Lee el progreso; si no hay almacenamiento o los datos están dañados, empieza de cero. */
export function loadProgress(storage) {
  try {
    const raw = storage?.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return emptyProgress();
    const parsed = JSON.parse(raw);
    if (parsed?.version !== 1 || typeof parsed.lessons !== 'object' || parsed.lessons === null) {
      return emptyProgress();
    }
    return parsed;
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(storage, progress) {
  try {
    storage?.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Almacenamiento lleno o bloqueado: el progreso sigue en memoria.
  }
}

/** Registra un cuestionario terminado y conserva la mejor puntuación. */
export function recordQuizResult(progress, key, score, total, now = new Date()) {
  const previous = progress.lessons[key];
  if (previous && previous.bestScore >= score) return progress;
  return {
    ...progress,
    lessons: {
      ...progress.lessons,
      [key]: { bestScore: score, total, completedAt: previous?.completedAt ?? now.toISOString() },
    },
  };
}

export function isLessonCompleted(progress, key) {
  return Boolean(progress.lessons[key]);
}

export function countCompleted(progress, courseId, lessons) {
  return lessons.filter((lesson) => isLessonCompleted(progress, lessonKey(courseId, lesson.id))).length;
}

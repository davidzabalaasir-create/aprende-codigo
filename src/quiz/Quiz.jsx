import { useEffect, useId } from 'react';
import { QuizQuestion } from './QuizQuestion.jsx';
import { useQuiz } from './useQuiz.js';

function scoreMessage(score, total) {
  if (score === total) return '¡Perfecto! Dominas esta lección.';
  if (score >= total / 2) return '¡Bien hecho! Repasa las preguntas falladas y sigue adelante.';
  return 'Vuelve a leer la explicación y prueba el código otra vez. ¡Tú puedes!';
}

/** Mini cuestionario al final de cada lección. */
export function Quiz({ questions, onComplete }) {
  const titleId = useId();
  const { answers, score, answeredCount, isComplete, select, check, reset } = useQuiz(questions);

  // Avisa una vez al terminar (para guardar el progreso).
  useEffect(() => {
    if (isComplete) onComplete?.(score, questions.length);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isComplete]);

  return (
    <section className="quiz" aria-labelledby={titleId}>
      <div className="quiz__header">
        <h2 id={titleId}>Comprueba lo que has aprendido</h2>
        <p className="quiz__progress">
          {answeredCount} de {questions.length} respondidas
        </p>
      </div>

      {questions.map((question, index) => (
        <QuizQuestion
          key={index}
          number={index + 1}
          question={question}
          answer={answers[index]}
          onSelect={(optionIndex) => select(index, optionIndex)}
          onCheck={() => check(index)}
        />
      ))}

      <div className="quiz__result" role="status" aria-live="polite">
        {isComplete && (
          <div className="score-card">
            <p className="score-card__score">
              Puntuación: <strong>{score}</strong> de {questions.length}
            </p>
            <p>{scoreMessage(score, questions.length)}</p>
            <button type="button" className="button button--secondary" onClick={reset}>
              Repetir cuestionario
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

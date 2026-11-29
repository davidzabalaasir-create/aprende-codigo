import { useEffect, useId, useRef } from 'react';

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

/** Una pregunta de opción múltiple con retroalimentación inmediata. */
export function QuizQuestion({ number, question, answer, onSelect, onCheck }) {
  const id = useId();
  const { selected, checked } = answer;
  const isCorrect = checked && selected === question.correctIndex;
  const feedbackRef = useRef(null);
  const wasChecked = useRef(checked);

  // El botón "Comprobar" desaparece al responder: se lleva el foco a la
  // retroalimentación para que el teclado no se pierda.
  useEffect(() => {
    if (checked && !wasChecked.current) feedbackRef.current?.focus();
    wasChecked.current = checked;
  }, [checked]);

  return (
    <fieldset className={`quiz-question${checked ? (isCorrect ? ' is-correct' : ' is-incorrect') : ''}`}>
      <legend>
        <span className="quiz-question__number">Pregunta {number}.</span> {question.question}
      </legend>

      <div className="quiz-question__options">
        {question.options.map((option, optionIndex) => {
          const optionId = `${id}-opcion-${optionIndex}`;
          const showCorrect = checked && optionIndex === question.correctIndex;
          const showWrong = checked && optionIndex === selected && !isCorrect;
          return (
            <div
              key={optionId}
              className={`quiz-option${showCorrect ? ' quiz-option--correct' : ''}${showWrong ? ' quiz-option--wrong' : ''}`}
            >
              <input
                type="radio"
                id={optionId}
                name={`${id}-respuesta`}
                checked={selected === optionIndex}
                disabled={checked}
                onChange={() => onSelect(optionIndex)}
              />
              <label htmlFor={optionId}>
                <span className="quiz-option__letter" aria-hidden="true">
                  {OPTION_LETTERS[optionIndex]}
                </span>
                <span className="quiz-option__text">{option}</span>
                {showCorrect && <span className="quiz-option__tag">✔ Correcta</span>}
                {showWrong && <span className="quiz-option__tag">✖ Tu respuesta</span>}
              </label>
            </div>
          );
        })}
      </div>

      {!checked && (
        <button type="button" className="button button--primary" onClick={onCheck} disabled={selected === null}>
          Comprobar
        </button>
      )}

      <div className="quiz-feedback" role="status" aria-live="polite" tabIndex={-1} ref={feedbackRef}>
        {checked && (
          <p className={isCorrect ? 'quiz-feedback__correct' : 'quiz-feedback__incorrect'}>
            <strong>{isCorrect ? '✔ ¡Correcto!' : '✖ No es correcto.'}</strong>{' '}
            {!isCorrect && (
              <>
                La respuesta correcta es la <strong>{OPTION_LETTERS[question.correctIndex]}</strong>.{' '}
              </>
            )}
            {question.explanation}
          </p>
        )}
      </div>
    </fieldset>
  );
}

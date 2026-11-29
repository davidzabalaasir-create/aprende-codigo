import { useReducer } from 'react';

/**
 * Estado del cuestionario por pregunta:
 *   selected: índice marcado (o null)
 *   checked:  si ya se comprobó la respuesta (entonces queda bloqueada)
 */
function createInitialState(questionCount) {
  return Array.from({ length: questionCount }, () => ({ selected: null, checked: false }));
}

function quizReducer(state, action) {
  switch (action.type) {
    case 'select':
      return state.map((answer, index) =>
        index === action.questionIndex && !answer.checked ? { ...answer, selected: action.optionIndex } : answer
      );
    case 'check':
      return state.map((answer, index) =>
        index === action.questionIndex && answer.selected !== null ? { ...answer, checked: true } : answer
      );
    case 'reset':
      return createInitialState(state.length);
    default:
      throw new Error(`Acción desconocida: ${action.type}`);
  }
}

export function useQuiz(questions) {
  const [answers, dispatch] = useReducer(quizReducer, questions.length, createInitialState);

  const answeredCount = answers.filter((answer) => answer.checked).length;
  const score = answers.filter(
    (answer, index) => answer.checked && answer.selected === questions[index].correctIndex
  ).length;

  return {
    answers,
    score,
    answeredCount,
    isComplete: answeredCount === questions.length,
    select: (questionIndex, optionIndex) => dispatch({ type: 'select', questionIndex, optionIndex }),
    check: (questionIndex) => dispatch({ type: 'check', questionIndex }),
    reset: () => dispatch({ type: 'reset' }),
  };
}

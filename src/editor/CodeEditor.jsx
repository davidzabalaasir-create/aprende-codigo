import { useId } from 'react';

/**
 * Área de texto para editar código. Ctrl/Cmd + Enter ejecuta.
 * Tab no se intercepta para no atrapar el foco del teclado.
 */
export function CodeEditor({ value, onChange, onRun, language }) {
  const id = useId();
  const helpId = `${id}-ayuda`;

  function handleKeyDown(event) {
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      onRun();
    }
  }

  return (
    <div className="code-editor">
      <label htmlFor={id} className="panel-title">
        Código {language}
      </label>
      <textarea
        id={id}
        className="code-editor__input"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={handleKeyDown}
        spellCheck={false}
        autoCapitalize="off"
        autoComplete="off"
        autoCorrect="off"
        aria-describedby={helpId}
      />
      <p id={helpId} className="hint">
        Edita el código y pulsa <strong>Ejecutar</strong> o <kbd>Ctrl</kbd> + <kbd>Enter</kbd>.
      </p>
    </div>
  );
}

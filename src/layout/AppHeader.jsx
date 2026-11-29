import { forwardRef } from 'react';

/** Cabecera: nombre de la app, botón del menú (móvil) y cambio de tema. */
export const AppHeader = forwardRef(function AppHeader(
  { menuOpen, onToggleMenu, menuId, theme, onToggleTheme },
  menuButtonRef
) {
  const isDark = theme === 'dark';
  return (
    <header className="app-header">
      <button
        ref={menuButtonRef}
        type="button"
        className="menu-toggle"
        aria-expanded={menuOpen}
        aria-controls={menuId}
        onClick={onToggleMenu}
      >
        <span aria-hidden="true">{menuOpen ? '✕' : '☰'}</span>
        <span className="menu-toggle__label">{menuOpen ? 'Cerrar menú' : 'Lecciones'}</span>
      </button>
      <a className="brand" href="#/html-css/1">
        <span className="brand__logo" aria-hidden="true">{'{ }'}</span>
        Aprende Código
      </a>
      <p className="app-header__tagline">HTML y CSS · JavaScript · SQL</p>
      <button type="button" className="theme-toggle" aria-pressed={isDark} onClick={onToggleTheme}>
        <span aria-hidden="true">{isDark ? '☀' : '☾'}</span>
        <span className="theme-toggle__label">Modo oscuro</span>
      </button>
    </header>
  );
});

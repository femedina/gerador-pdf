function ThemeToggle({ theme, onThemeChange }) {
  return (
    <div className="theme-toggle" role="group" aria-label="Tema da interface">
      <button
        type="button"
        className={`theme-toggle-btn ${theme === 'light' ? 'theme-toggle-btn--active' : ''}`}
        onClick={() => onThemeChange('light')}
        aria-pressed={theme === 'light'}
        title="Tema claro"
      >
        Claro
      </button>
      <button
        type="button"
        className={`theme-toggle-btn ${theme === 'dark' ? 'theme-toggle-btn--active' : ''}`}
        onClick={() => onThemeChange('dark')}
        aria-pressed={theme === 'dark'}
        title="Tema escuro"
      >
        Escuro
      </button>
    </div>
  )
}

export default ThemeToggle

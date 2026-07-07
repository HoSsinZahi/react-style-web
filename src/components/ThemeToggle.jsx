function ThemeToggle({ theme, onToggle }) {
  return (
    <button type="button" className="theme-toggle" onClick={onToggle} aria-label="Toggle theme">
      <span>{theme === 'light' ? 'Light mode' : 'Dark mode'}</span>
      <span className="toggle-track" aria-hidden="true">
        <span className={`toggle-thumb ${theme === 'dark' ? 'shift' : ''}`} />
      </span>
    </button>
  );
}

export default ThemeToggle;

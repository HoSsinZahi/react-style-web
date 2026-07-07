import ThemeToggle from './ThemeToggle';

function Header({ theme, onThemeToggle }) {
  return (
    <header className="site-header">
      <div>
        <p className="brand-kicker">Style React for Web</p>
        <h1>React Learning Dashboard</h1>
      </div>
      <div className="header-actions">
        <ThemeToggle theme={theme} onToggle={onThemeToggle} />
      </div>
    </header>
  );
}

export default Header;

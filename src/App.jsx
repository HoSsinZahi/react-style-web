import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ModuleList from './components/ModuleList';
import ProgressPanel from './components/ProgressPanel';
import ThemeToggle from './components/ThemeToggle';
import ComponentGallery from './components/ComponentGallery';
import Footer from './components/Footer';
import modulesData from './data/modules';
import useLocalStorage from './hooks/useLocalStorage';
import useProgress from './hooks/useProgress';

const filterOptions = ['All', 'Fundamentals', 'Hooks', 'Styling', 'State'];

function App() {
  const [theme, setTheme] = useLocalStorage('rl-dashboard-theme', 'light');
  const [savedModules, setSavedModules, storageError] = useLocalStorage(
    'rl-dashboard-modules',
    modulesData,
  );
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const modules = useMemo(() => {
    return Array.isArray(savedModules) ? savedModules : modulesData;
  }, [savedModules]);

  const normalizedFilter = activeFilter.toLowerCase();
  const filteredModules = modules.filter((module) =>
    normalizedFilter === 'all'
      ? true
      : module.category.toLowerCase() === normalizedFilter,
  );

  const progress = useProgress(modules);

  const handleToggleComplete = (moduleId) => {
    const nextModules = modules.map((module) =>
      module.id === moduleId
        ? { ...module, completed: !module.completed }
        : module,
    );

    setSavedModules(nextModules);
  };

  const handleReset = () => {
    setSavedModules(modulesData);
    setActiveFilter('All');
  };

  return (
    <div className="app-shell">
      <Header theme={theme} onThemeToggle={() => setTheme(theme === 'light' ? 'dark' : 'light')} />
      <main className="page">
        <Hero />
        <section className="dashboard-layout" aria-label="Learning dashboard">
          <div className="dashboard-main">
            <div className="section-head">
              <div>
                <p className="eyebrow">Learning Modules</p>
                <h2>Build skill, one card at a time.</h2>
              </div>
              <ThemeToggle theme={theme} onToggle={() => setTheme(theme === 'light' ? 'dark' : 'light')} />
            </div>

            <div className="filter-row" role="toolbar" aria-label="Module filters">
              {filterOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`filter-pill ${activeFilter === option ? 'active' : ''}`}
                  onClick={() => setActiveFilter(option)}
                >
                  {option}
                </button>
              ))}
              <button type="button" className="ghost-button" onClick={handleReset}>
                Reset progress
              </button>
            </div>

            {storageError ? (
              <div className="alert" role="alert">
                {storageError}
              </div>
            ) : null}

            <ModuleList modules={filteredModules} onToggleComplete={handleToggleComplete} />
          </div>

          <aside className="dashboard-side">
            <ProgressPanel progress={progress} />
            <ComponentGallery />
          </aside>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;

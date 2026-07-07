import ModuleCard from './ModuleCard';

function ModuleList({ modules, onToggleComplete }) {
  if (modules.length === 0) {
    return (
      <div className="empty-state" role="status">
        No modules match this filter yet. Try a different category.
      </div>
    );
  }

  return (
    <section className="module-grid" aria-label="Module list">
      {modules.map((module) => (
        <ModuleCard key={module.id} module={module} onToggleComplete={onToggleComplete} />
      ))}
    </section>
  );
}

export default ModuleList;

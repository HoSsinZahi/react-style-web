function ModuleCard({ module, onToggleComplete }) {
  return (
    <article className={`module-card ${module.completed ? 'completed' : ''}`}>
      <div className="module-card-top">
        <span className="module-category">{module.category}</span>
        <span className="module-level">{module.level}</span>
      </div>
      <h3>{module.title}</h3>
      <p>{module.description}</p>
      <button
        type="button"
        className={`complete-button ${module.completed ? 'done' : ''}`}
        onClick={() => onToggleComplete(module.id)}
        aria-pressed={module.completed}
      >
        {module.completed ? 'Completed' : 'Mark complete'}
      </button>
    </article>
  );
}

export default ModuleCard;

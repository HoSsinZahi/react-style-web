function ProgressPanel({ progress }) {
  const ringValue = `${progress.percentage}%`;

  return (
    <section className="panel-card">
      <p className="eyebrow">Progress</p>
      <div
        className="progress-ring"
        style={{ '--ring': `${progress.percentage}%` }}
        aria-label={`Progress ${progress.percentage} percent`}
      >
        <div className="progress-ring-inner">
          <strong>{ringValue}</strong>
          <span>{progress.completed} of {progress.total} done</span>
        </div>
      </div>

      <div className="progress-meta">
        <div>
          <span>Completed</span>
          <strong>{progress.completed}</strong>
        </div>
        <div>
          <span>Remaining</span>
          <strong>{progress.total - progress.completed}</strong>
        </div>
      </div>

      <div className="category-summary">
        {Object.entries(progress.categories).map(([category, stats]) => (
          <div key={category} className="summary-row">
            <span>{category}</span>
            <strong>
              {stats.completed}/{stats.total}
            </strong>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProgressPanel;

function Hero() {
  return (
    <section className="hero-card">
      <div className="hero-copy">
        <p className="eyebrow">Junior challenge</p>
        <h2>Practice React skills with a clean, trackable learning workspace.</h2>
        <p>
          This dashboard shows modules, progress, filters, responsive cards, and reusable
          components with persisted state.
        </p>
      </div>
      <div className="hero-stats" aria-label="Dashboard highlights">
        <article>
          <strong>Hooks</strong>
          <span>State, effects, and a custom hook</span>
        </article>
        <article>
          <strong>Theme</strong>
          <span>Light and dark mode</span>
        </article>
        <article>
          <strong>Storage</strong>
          <span>Saved in localStorage</span>
        </article>
      </div>
    </section>
  );
}

export default Hero;

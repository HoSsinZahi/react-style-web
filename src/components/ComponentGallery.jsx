function ComponentGallery() {
  return (
    <section className="panel-card gallery-card">
      <p className="eyebrow">Component gallery</p>
      <div className="gallery-stack">
        <div className="gallery-item accent-one">
          <strong>Buttons</strong>
          <span>Primary, ghost, and pill styles</span>
        </div>
        <div className="gallery-item accent-two">
          <strong>Cards</strong>
          <span>Rounded surfaces with soft shadows</span>
        </div>
        <div className="gallery-item accent-three">
          <strong>Filters</strong>
          <span>Reusable category controls</span>
        </div>
      </div>
    </section>
  );
}

export default ComponentGallery;

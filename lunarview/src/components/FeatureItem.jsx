function FeatureItem({ icon, title, description }) {
  return (
    <div className="feature-item">
      <div className="feature-content">
        <div className="feature-icon">
          <span className="material-symbols-outlined">
            {icon}
          </span>
        </div>

        <div>
          <h3 className="feature-title">{title}</h3>
          <p className="feature-description">{description}</p>
        </div>
      </div>
    </div>
  );
}
import React from 'react'
import '../styles/Features.css'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const Features = () => {
  const contentRef = useScrollAnimation()

  return (
     <section className="features-section" id="features">
      <div className="features-grid scroll-animate" ref={contentRef}>

        {/* LEFT SIDE */}
        <div className="features-left">
          <span className="section-label">
            02 // System Features
          </span>

          <h2 className="section-title">
            Street View <br /> Mechanics
          </h2>

          <div className="features-list">

            <FeatureItem
              icon="360"
              title="360° Panoramas"
              description="Rotate your view to see the 1969 lunar horizon."
            />

            <FeatureItem
              icon="timeline"
              title="Temporal Scrubbing"
              description="Watch the Lunar Module descend in real-time."
            />

            <FeatureItem
              icon="location_on"
              title="Technical Hotspots"
              description="Interactive data on rock samples and equipment."
            />

          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="features-right">
          <div className="wireframe-bg"></div>

          <div className="wireframe-center">
            <div className="wireframe-circle outer"></div>
            <div className="wireframe-circle inner"></div>

            <span className="material-symbols-outlined globe-icon">
              public
            </span>
          </div>

          <div className="render-mode">
            Render_Mode: Wireframe_X7
          </div>
        </div>

      </div>
    </section>
  )
}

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

export default Features
import React from 'react'
import '../styles/Concept.css'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const Concept = () => {
  const contentRef = useScrollAnimation()

  return (
    <section className="concept-section" id="concept">
      <div className="concept-container">

        {/* LEFT VERTICAL TITLE */}
        <div className="concept-vertical">
          <span className="vertical-text">CONCEPT</span>
        </div>

        {/* CONTENT */}
        <div className="concept-content scroll-animate" ref={contentRef}>
          <div className="glass-wrapper">
            <div className="glass-shadow"></div>

            <div className="glass-card">
              <div className="vision-header">
                <span className="line"></span>
                <span className="vision-label">Project Vision 01</span>
              </div>

              <h2 className="concept-title">
                Digital <br />
                <span className="gradient-text">Archeology</span>
              </h2>

              <p className="concept-description">
                "Lunar View" acts as a temporal window into our past. By fusing
                high-resolution orbital scans with original Apollo mission
                photography, we have created a digital sanctuary-preserving the
                sacred coordinates where humanity first stood among the stars.
              </p>

              <div className="concept-meta">
                <div>
                  <span className="meta-label">Methodology</span>
                  <span className="meta-value">Spatial Reconstruction</span>
                </div>
                <div>
                  <span className="meta-label">Accuracy</span>
                  <span className="meta-value">Sub-meter Precision</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT VISUAL */}
        <div className="concept-visual">
          <div className="space-system">

            <div className="planet"></div>

            {/* Orbit 1 */}
            <div className="orbit orbit-1">
              <div className="satellite"></div>
            </div>

            {/* Orbit 2 */}
            <div className="orbit orbit-2">
              <div className="satellite"></div>
            </div>

          </div>
        </div>

      </div>

      <div className="bg-vision">VISION</div>
    </section>
  )
}

export default Concept
import React from 'react'
import '../styles/Methodology.css'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const Methodology = () => {
  const contentRef = useScrollAnimation()

  return (
    <section className="methodology" id="methodology">
      <div className="methodology-grid scroll-animate" ref={contentRef}>

        {/* LEFT SIDE */}
        <div className="methodology-left">

          <span className="methodology-label">
            04 // The Process
          </span>

          <h2 className="methodology-title">
            Technical <br /> Methodology
          </h2>

          <p className="methodology-description">
            How we reconstructed the moon from historical fragments.
            A synthesis of 50-year-old telemetry and cutting-edge 3D processing.
          </p>

          <div className="methodology-divider"></div>

          <div className="methodology-features">
            <div className="methodology-feature">
              <span className="feature-dot"></span>
              32K Panoramic Stitching
            </div>

            <div className="methodology-feature">
              <span className="feature-dot"></span>
              Historical Telemetry Sync
            </div>

            <div className="methodology-feature">
              <span className="feature-dot"></span>
              LRO Altimetry Mapping
            </div>
          </div>

        </div>

        {/* RIGHT SIDE (TIMELINE) */}
        <div className="methodology-right">

          <div className="timeline-line"></div>

          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <h4>Phase 01: Telemetry Extraction</h4>
            <p>
              Processing raw mission logs from the Apollo 11 Lunar Module.
              We extracted timestamped velocity, altitude, and pitch data to define
              the user's navigational path.
            </p>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <h4>Phase 02: Panoramic Reconstruction</h4>
            <p>
              Stitching original Hasselblad 70mm photography. Utilizing AI
              upscaling to restore depth and detail lost in the original scans,
              creating seamless 360° spheres.
            </p>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <h4>Phase 03: UX Integration</h4>
            <p>
              Mapping the visual spheres onto a sub-meter accurate digital
              elevation model (DEM) derived from the Lunar Reconnaissance Orbiter (LRO).
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Methodology
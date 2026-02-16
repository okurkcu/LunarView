import React from 'react'
import '../styles/Purpose.css'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const Purpose = () => {
  const contentRef = useScrollAnimation()

  return (
    <section className="purpose-section" id="purpose">
      <div className="purpose-container scroll-animate" ref={contentRef}>

        <div className="purpose-header">
          <span className="purpose-label">03 // The Intent</span>
          <h2 className="purpose-title">The Purpose</h2>
        </div>

        <div className="purpose-grid">

          {/* CARD 1 */}
          <div className="purpose-card bordered">
            <div className="purpose-icon">
              <span className="material-symbols-outlined">
                people
              </span>
            </div>

            <h3>Humanize Data</h3>

            <p>
              Converting cold scientific telemetry into a human-centric experience.
              We translate billions of coordinate points into a walk in another world.
            </p>
          </div>

          {/* CARD 2 */}
          <div className="purpose-card bordered">
            <div className="purpose-icon">
              <span className="material-symbols-outlined">
                history_edu
              </span>
            </div>

            <h3>Apollo Legacy</h3>

            <p>
              Preserving the profound emotional weight of historical exploration
              through modern spatial storytelling and uncompising visual fidelity.
            </p>
          </div>

          {/* CARD 3 */}
          <div className="purpose-card">
            <div className="purpose-icon">
              <span className="material-symbols-outlined">
                public
              </span>
            </div>

            <h3>Universal Access</h3>

            <p>
              Democratizing planetary data. Making the surface of the moon
              as navigable and familiar as a city street for students and explorers alike.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Purpose
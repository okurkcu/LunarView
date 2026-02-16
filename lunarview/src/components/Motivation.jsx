import React from 'react'
import '../styles/Motivation.css'
import MoonSurface from '../assets/moon_surface.png'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const Motivation = () => {
  const contentRef = useScrollAnimation()

  return (
    <section className="motivation" id="motivation">

      {/* Background */}
      <div className="motivation-bg">
        <img
          src={MoonSurface}
          alt="Lunar Horizon"
        />
        <div className="motivation-overlay"></div>
      </div>

      {/* Content */}
      <div className="motivation-content scroll-animate" ref={contentRef}>

        <div className="motivation-left">

          <span className="motivation-label">
            05 // The Motivation
          </span>

          <h2>
            A Storytelling <br /> Prototype
          </h2>

          <p className="motivation-description">
            Lunar View is an experimental bridge between the past and the future of data interaction.
            We believe that history is not meant to be read, but to be inhabited.
          </p>

          <div className="motivation-info-card">
            <span className="material-symbols-outlined info-icon">
              info
            </span>

            <div>
              <span className="info-title">Project Scope</span>
              <p className="info-text">
                This is a non-commercial storytelling experiment designed to explore new paradigms
                of human-computer interaction with planetary datasets.
              </p>
            </div>
          </div>

        </div>

      </div>

      {/* Bottom Bar */}
      <div className="motivation-footer">

        <div className="footer-left">
          <div>
            <span className="footer-label">Archive ID</span>
            <span className="footer-value">LV-PRO-2024</span>
          </div>

          <div>
            <span className="footer-label">Mission Set</span>
            <span className="footer-value">APOLLO 11 - 17</span>
          </div>
        </div>

        <div className="footer-right">
          <span className="footer-label dim">Coordinated by</span>
          <span className="footer-value uppercase">Lunar View Lab</span>
        </div>

      </div>

    </section>
  )
}

export default Motivation
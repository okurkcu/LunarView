import React from 'react'
import '../styles/Hero.css'
import astroHelmet from '../assets/astronaut-helmet.png'

const Hero = () => {
  return (
    <div className='hero-container'>
        <div className="hero-left">
            <div className="hero-version">
                EDITORIAL PROTOTYPE V1.0
            </div>
            <div className="hero-title">
                <h1 className="hero-title-alt">
                  Humanity's Footsteps, <br />
                  <span className="highlight">Reimagined</span>
                </h1>
            </div>
            <div className="hero-text">
                <p className="hero-description">
                  A cinematic reconstruction of lunar mission data. Bridging the void between cold technical telemetry and the visceral experience of the lunar surface.
                </p>
            </div>
            <div className="hero-btns">
                <button className="btn-primary">
                  Launch Exploration
                </button>
            </div>
            <div className="hero-seperator"></div>
            <div className="hero-stats">
              <div className="hero-stat">
                <h1 className="stat-head">6</h1>
                <p className="stat-text">LANDING SITES</p>
              </div>
              <div className="hero-seperator-vertical"></div>
              <div className="hero-stat">
                <h1 className="stat-head">360°</h1>
                <p className="stat-text">PANORAMIC DATA</p>
              </div>
              <div className="hero-seperator-vertical"></div>
              <div className="hero-stat">
                <h1 className="stat-head">4K</h1>
                <p className="stat-text">RESOLUTION</p>
              </div>
            </div>
        </div>
        <div className="hero-right">
          <div className="third-border">
            <div className="second-border">
              <div className="first-border">
                <img src={astroHelmet} alt="" />
              </div>
            </div>
          </div>
        </div>
    </div>
  )
}

export default Hero
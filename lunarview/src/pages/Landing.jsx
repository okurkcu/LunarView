import React from 'react'
import '../styles/Landing.css'
import Navbar from "../components/Navbar.jsx"
import Hero from '../components/Hero.jsx'
import Concept from '../components/Concept.jsx'
import Features from '../components/Features.jsx'
import Purpose from '../components/Purpose.jsx'
import Methodology from '../components/Methodology.jsx'
import Motivation from '../components/Motivation.jsx'
import CustomScroll from '../components/CustomScroll.jsx'

const Landing = () => {
  return (
    <div className='landing-container'>
        <Navbar />
        <Hero />
        <Concept />
        <Features />
        <Purpose />
        <Methodology />
        <Motivation />
    </div>
  )
}

export default Landing
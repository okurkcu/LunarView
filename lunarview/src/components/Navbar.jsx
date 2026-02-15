import React from 'react'
import '../styles/Navbar.css'
import logo from "../assets/LunarView-Logo.png";
import moonTexture from "../assets/moon-texture.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircle } from "@fortawesome/free-solid-svg-icons";

const Navbar = () => {
  return (
    <div className='navbar-container'>
            <div className="navbar-left nav-part">
                <div className="navbar-left-logo">  
                    <img src={logo} alt="Lunar View Logo" className="navbar-logo" />
                    <h1 className="navbar-name">Lunar<span>View</span></h1>
                </div>
            </div>
            <div className="navbar-middle nav-part">
                <button className="navbar-button">See Beyond the Crescent</button>
            </div>
            <div className="navbar-right nav-part">
                <h3 className="navbar-text">System Status: Operational</h3>
                <FontAwesomeIcon className='navbar-fontawesome' icon={faCircle} fade style={{color: "rgba(0, 240, 255, 0.80)",}} />
            </div>
    </div>
  )
}

export default Navbar
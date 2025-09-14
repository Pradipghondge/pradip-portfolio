import React from 'react'
import './Hero.css'
import profile_image from "../../assets/profile_img.svg"
import AnchorLink from 'react-anchor-link-smooth-scroll';

function Hero() {
  return (
    <div id='home' className='hero'>
        <img src={profile_image} alt="" />
        <h1> <span>I'm Pradip Ghondge,</span> fullstack developer based in India.</h1>
        <p>I’m Pradip Ghondge, a passionate Full-Stack Developer specializing in building modern, scalable, and user-friendly web applications.</p>
        <div className="hero-action">
            <div className="hero-connect"><AnchorLink className='anchor-link' offset={50} href='#contact'>Connect with me</AnchorLink></div>
            <div className="hero-resume">My resume</div>
        </div>
    </div>
  )
}

export default Hero
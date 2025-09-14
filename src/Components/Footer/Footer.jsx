import React from 'react'
import './Footer.css'
import user_icon from '../../assets/user_icon.svg'

function Footer() {
  return (
    <div className='footer'>
        <div className="footer-top">
            <div className="footer-top-left">
                <h1>Pradip</h1>
                <p>I’m Pradip Ghondge, a passionate Full-Stack Developer specializing in building modern, scalable, and user-friendly web applications.</p>

            </div>

            <div className="footer-top-right">
                <div className="footer-email-input">
                    <img src={user_icon} alt="" />
                    <input type="email" placeholder='Enter your email' />
                </div>
                <div className="footer-subscribe">Subscribe</div>
            </div>
        </div>

        <hr/>
        <div className="footer-bottom">
            <p className="footer-bottom-left">ⓒ 2025 Pradip Ghondge, All rights reserveds</p>
            <div className="footer-bottom-right">
                <p>Term of Services</p>
                <p>Privacy Policy</p>
                <p>Connect with me</p>
            </div>
        </div>
    </div>
  )
}

export default Footer
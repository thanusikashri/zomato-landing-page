import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
       <div className="footer-content">
        <div className="footer-content-left">
            <img src={assets.logo} alt='' width='120px'/>
            <ul>
                <li>Who We Are</li>
                <li>Blog</li>
                <li>Work With Us</li>
                <li>Investor Relations</li>
                <li>Report Fraud</li>
                <li>Press Kit</li>
                <li>Contact Us</li>
            </ul>
        </div>

        <div className="footer-content-centre">
            <h1>ZOMAVERSE</h1>
            <ul>
                <li>Zomato</li>
                <li>Blinkit</li>
                <li>District</li>
                <li>Feeding India</li>
                <li>HyperPure</li>
                <li>Zomato Live</li>
                <li>Zomaland</li>
                <li>Weather Union</li>
            </ul>
        </div>

        <div className="footer-content-right">
            <h1>SOCIAL LINKS</h1>
            <div className="footer-social-icons">
                <img src={assets.facebook_icon} alt="" />
                <img src={assets.twitter_icon} alt="" />
                <img src={assets.linkedin_icon} alt="" />
            </div>
        </div>
       </div>
       <hr />
       <p className='footer-copyright'>By continuing past this page, you agree to our Terms of Service, Cookie Policy, Privacy Policy and Content Policies. All trademarks are properties of their respective owners. 2008-2025 © Zomato™ Ltd. All rights reserved.</p>
    </div>
  )
}

export default Footer

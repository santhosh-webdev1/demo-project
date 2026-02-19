import React from 'react'
import './About.css'
import AboutContent from './AboutContent'
import HotelStaff from './HotelStaff'
import HotelFeatures from '../Components/HotelFeatures'
import OurGallery from '../Components/OurGallery'

function AboutHome() {
  return (
    <div>
        <div className='aboutHome'>
            {/* <img src={image} alt="Hotel event banner" /> */}
            <div className='eventHome-content'>
              <p>Suites Hotel & Resort</p>
              <h1>About Us</h1>
            </div>
        </div>
        <AboutContent/>
        <HotelStaff/>
        <HotelFeatures />
        <OurGallery />
    </div>
  )
}

export default AboutHome
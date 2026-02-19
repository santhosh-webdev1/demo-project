import React from 'react'
import Content from './Content'
import OurGallery from './OurGallery'
import UpcomingEvents from './UpcomingEvents'
import HotelFeatures from './HotelFeatures'
import AboutUs from './AboutUs'
import PeopleSay from './PeopleSay'

import image1 from '../assets/image1.jpg'
import image2 from '../assets/image2.jpg'
import image3 from '../assets/image3.jpg'

function Home() {
  return (
    <div>
        <div>
          <div
            id="carouselExampleControls"
            className="carousel slide"
            data-bs-ride="carousel"
          >
            <div className="carousel-inner">
              <div className="carousel-item active">
                <img src={image1} className="d-block w-100" alt="..." />
              </div>
              <div className="carousel-item">
                <img src={image2} className="d-block w-100" alt="..." />
              </div>
              <div className="carousel-item">
                <img src={image3} className="d-block w-100" alt="..." />
              </div>
            </div>
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#carouselExampleControls"
              data-bs-slide="prev"
            >
              <span
                className="carousel-control-prev-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#carouselExampleControls"
              data-bs-slide="next"
            >
              <span
                className="carousel-control-next-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </div>
        <div>
        <Content/>
        <HotelFeatures/>
        <OurGallery/>
        <UpcomingEvents/>
        <AboutUs/>
        <PeopleSay/>
      </div>
    </div>
  )
}

export default Home
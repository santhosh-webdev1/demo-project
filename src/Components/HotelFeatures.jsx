import React from 'react'
import swimmingpool from '../assets/swimmingpool.png'
import hotelteller from '../assets/hotelteller.png'
import carparking from '../assets/carparking.png'
import fireexit from '../assets/fireexit.png'
import hairdryer from '../assets/hairdryer.png'
import minibar from '../assets/minibar.png'
import drinks from '../assets/drinks.png'
import airport from '../assets/airport.png'


function HotelFeatures() {
  return (
    <div className='hotel-features'>
        <h1>Hotel Features</h1>
        <div className='hotel-features-imgs'>
            <div>
              <img src={swimmingpool} alt="swimmingpool" />
              <p>Swimming Pool</p>
            </div>
            <div>
              <img src={hotelteller} alt="hotelteller#E54545"  />
              <p>Hotel Teller</p>
            </div>
            <div>
              <img src={fireexit} alt="fireexit" />
              <p>Fire Exit</p>
            </div>
            <div>
              <img src={carparking} alt="carparking" />
              <p>Car Parking</p>
            </div>
            <div>
              <img src={hairdryer} alt="hairdryer" />
              <p>Hair Dryer</p>
            </div>
            <div>
              <img src={minibar} alt="minibar" />
              <p>Minibar</p>
            </div>
            <div>
              <img src={drinks} alt="drinks" />
              <p>Drinks</p>
            </div>
            <div>
              <img src={airport} alt="drinks" />
              <p>Car Airport</p>
            </div>
        </div>
    </div>
  )
}

export default HotelFeatures
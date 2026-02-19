import React from 'react'
import event from '../assets/event.jpg'
import '../Event/Event.css'
import EventContent from './EventContent'

function EventHome() {
    let image = event
  return (
    <div>
        <div className='eventHome'>
            {/* <img src={image} alt="Hotel event banner" /> */}
            <div className='eventHome-content'>
              <p>Read Our</p>
              <h1>Blogs & Events</h1>
            </div>
        </div>
        <EventContent />
    </div>
  )
}

export default EventHome
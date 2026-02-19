import React, { useState } from "react";
import { GrFormNextLink } from "react-icons/gr";
import { GrFormPreviousLink } from "react-icons/gr";

import GalleryImg1 from "../assets/GalleryImg1.jpg";
import GalleryImg2 from "../assets/GalleryImg2.jpg";
import GalleryImg3 from "../assets/GalleryImg3.jpg";

const images = [
  { img: GalleryImg1, title: "Elegant Venue Spaces", desc: "The hotel offers versatile halls and outdoor areas perfect for weddings, conferences, parties, or corporate events." },
  { img: GalleryImg2, title: "Modern Facilities", desc: "Equipped with advanced audio-visual systems, lighting, and décor options to suit any occasion." },
  { img: GalleryImg3, title: "Customizable Catering", desc: "A variety of menu options prepared by expert chefs to match the theme and guest preferences." },
  { img: GalleryImg1, title: "Professional Event Planning", desc: "Dedicated event managers to assist with organizing and ensuring everything runs smoothly." },
  { img: GalleryImg2, title: "Convenient Accommodation", desc: "Comfortable rooms and suites for guests, along with amenities like parking, spa, and pool access." },
  { img: GalleryImg3, title: "Outdoor Event Spaces", desc: "Beautiful lawns, poolside, or terrace options for memorable celebrations." },
];

function UpcomingEvents() {
  const [index, setIndex] = useState(0);
  const cardsPerPage = 3; // how many cards you want visible at a time

  const prevSlide = () => {
    setIndex((index - 1 + images.length) % images.length);
  };

  const nextSlide = () => {
    setIndex((index + 1) % images.length);
  };

  // Slice cards for current view
  const visibleCards = images.slice(index, index + cardsPerPage);

  // Handle wrapping when reaching end
  if (visibleCards.length < cardsPerPage) {
    visibleCards.push(...images.slice(0, cardsPerPage - visibleCards.length));
  }

  return (
    <div className="container my-5 text-center">
      <h1 className="Upcoming-Events-heading">Upcoming Events</h1>

      <div className="position-relative d-flex justify-content-center align-items-center">
        {/* Prev Button */}
        <button onClick={prevSlide} className="Upcoming-Eventsbtn">
          <div style={{fontSize:"50px", backgroundColor:"white"}}>
            <GrFormPreviousLink />
          </div>
        </button>

        {/* Cards */}
        <div className="d-flex gap-5">
          {visibleCards.map((card, i) => (
            <div key={i} className="card shadow" style={{ width: "18rem" }}>
              <img
                src={card.img}
                alt={card.title}
                className="card-img-top"
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h4 className="card-title">{card.title}</h4>
                <p className="card-text">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Next Button */}
        <button onClick={nextSlide} className="Upcoming-Eventsbtns">
          <div style={{fontSize:"50px", backgroundColor:"white"}}>
            <GrFormNextLink/>
          </div>
        </button>
      </div>
    </div>
  );
}

export default UpcomingEvents;

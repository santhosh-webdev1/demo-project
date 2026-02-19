import React, { useState } from "react";
import { GrFormNextLink } from "react-icons/gr";
import { GrFormPreviousLink } from "react-icons/gr";

import people1 from "../assets/people1.jpg";
import people2 from "../assets/people2.jpg";
import people3 from "../assets/people3.jpg";
import people4 from "../assets/people4.jpg";

function PeopleSay() {
  const testimonials = [
    {
      img: people1,
      name: "Jane Mars",
      text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Alias accusantium qui optio, possimus necessitatibus voluptate aliquam velit nostrum tempora ipsam!"
    },
    {
      img: people2,
      name: "Shane Holmes",
      text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Alias accusantium qui optio, possimus necessitatibus voluptate aliquam velit nostrum tempora ipsam!"
    },
    {
      img: people3,
      name: "Alex Carter",
      text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Alias accusantium qui optio, possimus necessitatibus voluptate aliquam velit nostrum tempora ipsam!"
    },
    {
      img: people4,
      name: "Sophia Lee",
      text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Alias accusantium qui optio, possimus necessitatibus voluptate aliquam velit nostrum tempora ipsam!"
    }
  ];

  const [index, setIndex] = useState(0);
  const cardsPerPage = 2;

  const prevSlide = () => {
    setIndex((index - cardsPerPage + testimonials.length) % testimonials.length);
  };

  const nextSlide = () => {
    setIndex((index + cardsPerPage) % testimonials.length);
  };

  const visibleCards = testimonials.slice(index, index + cardsPerPage);
  if (visibleCards.length < cardsPerPage) {
    visibleCards.push(...testimonials.slice(0, cardsPerPage - visibleCards.length));
  }

  return (
    <div className="people-section">
      <h2 className="section-title">What People Say</h2>
      <div className="carousel">
        <button className="nav-btn" onClick={prevSlide} style={{paddingRight:"50px"}}>
          <GrFormPreviousLink size={50} />
        </button>

        <div className="cards-wrapper">
          {visibleCards.map((t, i) => (
            <div key={i} className="testimonial-card">
              <img src={t.img} alt={t.name} className="testimonial-img" /> 
              <div>
                <h4 className="testimonial-name">{t.name}</h4>
                <p className="testimonial-text">“{t.text}”</p>
              </div>
            </div>
          ))}
        </div>

        <button className="nav-btn" onClick={nextSlide} style={{paddingLeft:"50px"}}>
          <GrFormNextLink size={50} />
        </button>
      </div>

      {/* dots indicator */}
      <div className="dots">
        {Array.from({ length: Math.ceil(testimonials.length / cardsPerPage) }).map(
          (_, i) => (
            <span
              key={i}
              className={`dot ${i === Math.floor(index / cardsPerPage) ? "active" : ""}`}
            ></span>
          )
        )}
      </div>
    </div>
  );
}

export default PeopleSay;

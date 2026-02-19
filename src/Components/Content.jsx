import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ import navigation hook
import cardimg1 from "../assets/cardimg1.jpg";
import cardimg2 from "../assets/cardimg2.jpg";
import cardimg3 from "../assets/cardimg3.jpg";
import cardimg4 from "../assets/cardimg4.jpg";
import cardimg5 from "../assets/cardimg5.jpg";
import cardimg6 from "../assets/cardimg6.jpg";

function Content() {
  const navigate = useNavigate(); // ✅ initialize navigate

  const [cardlist] = useState([
    {
      title: "Standard Room",
      price: "$350.00 / per night",
      image: cardimg1,
    },
    {
      title: "Family Room",
      price: "$400.00 / per night",
      image: cardimg2,
    },
    {
      title: "Single Room",
      price: "$255.00 / per night",
      image: cardimg3,
    },
    {
      title: "Deluxe Room",
      price: "$150.00 / per night",
      image: cardimg4,
    },
    {
      title: "Luxury Room",
      price: "$255.00 / per night",
      image: cardimg5,
    },
    {
      title: "Single Room",
      price: "$155.00 / per night",
      image: cardimg6,
    },
  ]);

  // ✅ function to navigate with data
  const handleBooking = (card) => {
    navigate("/booking", { state: card }); 
  };

  return (
    <div>
      <div className="card-contents">
        <h1 className="card-heading">Our Rooms</h1>

        <div className="card-details">
          {cardlist.map((card, index) => (
            <div key={index}>
              <img src={card.image} alt="" className="cardlist-img" />
              <h3 className="card-title">{card.title}</h3>
              <p>{card.price}</p>
              <button 
                className="card-btn"
                onClick={() => handleBooking(card)} // ✅ pass selected card
              >
                Book Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Content;

import React, { useState } from "react";
import "./Booking.css";

function BookingPage() {
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [childAge, setChildAge] = useState("");

  function handleButton(){
    alert("Your Booking is Successfully")
  }

  return (
    <div className="booking">
      <div className="booking-container">
        <h1>Availability</h1>

        {/* Date selection */}
        <div className="date-section">
          <label>Check-in:</label>
          <input type="date" />
          <label>Check-out:</label>
          <input type="date" />
        </div>

        {/* Guests and Rooms */}
        <div className="guests-section">
          <div className="counter">
            <span>Adults</span>
            <button onClick={() => setAdults(Math.max(1, adults - 1))}>
              -
            </button>
            <span className="countnumber">{adults}</span>
            <button onClick={() => setAdults(adults + 1)}>+</button>
          </div>

          <div className="counter">
            <span>Children</span>
            <button onClick={() => setChildren(Math.max(0, children - 1))}>
              -
            </button>
            <span className="countnumber">{children}</span>
            <button onClick={() => setChildren(children + 1)}>+</button>
          </div>

          {children > 0 && (
            <div className="child-age">
              <label>Age needed:</label>
              <select onChange={(e) => setChildAge(e.target.value)}>
                <option value="">Select age</option>
                {Array.from({ length: 17 }, (_, i) => (
                  <option key={i} value={i + 1}>
                    {i + 1} years
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="counter">
            <span>Rooms</span>
            <button onClick={() => setRooms(Math.max(1, rooms - 1))}>-</button>
            <span className="countnumber">{rooms}</span>
            <button onClick={() => setRooms(rooms + 1)}>+</button>
          </div>
        </div>

        <button className="apply-btn" onClick={handleButton}>Done</button>
      </div>
    </div>
  );
}

export default BookingPage;

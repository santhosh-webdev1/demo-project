import React from "react";
import Content from "../Components/Content";

function RoomHome() {
    const numbers = ["<", 1, 2, 3, 4, 5, ">"];

  return (
    <div>
      <div>
        <div className="contactHome">
          {/* <img src={image} alt="Hotel event banner" /> */}
          <div className="contactHome-content">
            <p>Chat With Us</p>
            <h1>Get In Touch</h1>
          </div>
        </div>
      </div>
      <Content />
      <div>
        <div style={{ display: "flex", gap: "10px", justifyContent:"center", marginTop:"-50px"}}>
        {numbers.map((num) => (
          <button
            key={num}
            style={{
              padding: "10px 17px",
              borderRadius: "50px",
              border: "1px solid #333",
              cursor: "pointer",
              backgroundColor:"#f31818ff",
              color:"white",
              marginTop:"60px",
              marginBottom:"100px"
            }}
            // onClick={() => alert(`You clicked Button ${num}`)}
          >
            {num}
          </button>
        ))}
      </div>
      </div>
    </div>
  );
}

export default RoomHome;

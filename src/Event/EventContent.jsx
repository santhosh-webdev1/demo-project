import React, { useState } from "react";
import eventContent1 from "../assets/eventContent1.jpg";
import eventContent2 from "../assets/eventContent2.jpg";
import eventContent3 from "../assets/eventContent3.jpg";
import eventContent4 from "../assets/eventContent4.jpg";
import eventContent5 from "../assets/eventContent5.jpg";
import eventContent6 from "../assets/eventContent6.jpg";

function EventContent() {
  const [eventContents, setEventContents] = useState([
    {
      id: 1,
      image: eventContent1,
      title: "Lorem Ipsum Dolor Sit Amet",
      dateandtime: "Dec 20th, 2018 • By Admin",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio dolores culpa qui aliquam placeat nobis veritatis tempora natus rerum obcaecati.",
    },
    {
      id: 2,
      image: eventContent2,
      title: "Lorem Ipsum Dolor Sit Amet",
      dateandtime: "Dec 20th, 2018 • By Admin",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio dolores culpa qui aliquam placeat nobis veritatis tempora natus rerum obcaecati.",
    },
    {
      id: 3,
      image: eventContent3,
      title: "Lorem Ipsum Dolor Sit Amet",
      dateandtime: "Dec 20th, 2018 • By Admin",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio dolores culpa qui aliquam placeat nobis veritatis tempora natus rerum obcaecati.",
    },
    {
      id: 4,
      image: eventContent4,
      title: "Lorem Ipsum Dolor Sit Amet",
      dateandtime: "Dec 20th, 2018 • By Admin",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio dolores culpa qui aliquam placeat nobis veritatis tempora natus rerum obcaecati.",
    },
    {
      id: 5,
      image: eventContent5,
      title: "Lorem Ipsum Dolor Sit Amet",
      dateandtime: "Dec 20th, 2018 • By Admin",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio dolores culpa qui aliquam placeat nobis veritatis tempora natus rerum obcaecati.",
    },
    {
      id: 6,
      image: eventContent6,
      title: "Lorem Ipsum Dolor Sit Amet",
      dateandtime: "Dec 20th, 2018 • By Admin",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio dolores culpa qui aliquam placeat nobis veritatis tempora natus rerum obcaecati.",
    },
  ]);

  const numbers = ["<", 1, 2, 3, 4, 5, ">"];
  return (
    <div>
      <div className="event-content">
        {eventContents.map((eventContent) => (
          <div className="event-cards">
            <img src={eventContent.image} alt="" />
            <h3>{eventContent.title}</h3>
            <p>{eventContent.dateandtime}</p>
            <p>{eventContent.description}</p>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: "10px", justifyContent:"center", }}>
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
  );
}

export default EventContent;

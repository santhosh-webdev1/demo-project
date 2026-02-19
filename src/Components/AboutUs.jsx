import React from "react";
import video from "../assets/video.mp4";

function AboutUs() {
  return (
    <div className="about">
      <div>
        <video
          src={video}
          width="600"
          controls
          autoPlay={true}
          loop
          muted
        ></video>
      </div>
      <div className="about-details">
        <h1>About Us</h1>
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Commodi
          nulla necessitatibus assumenda ratione veritatis voluptatibus culpa
          odio nisi quasi error, exercitationem nobis quaerat ea inventore
          praesentium alias totam aliquam fuga.
        </p>
      </div>
    </div>
  );
}

export default AboutUs;

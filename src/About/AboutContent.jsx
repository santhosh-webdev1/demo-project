import React from "react";
import video from "../assets/video.mp4";
import aboutvideoimg from "../assets/aboutvideoimg.jpg";

function AboutContent() {
  return (
    <div className="about-content">
      <div className="aboutContent-video">
        <video
          src={video}
          width="600"
          controls
          autoPlay={true}
          loop
          muted
        ></video>
        <div className="aboutContent-image">
          <img src={aboutvideoimg} alt="" />
        </div>
      </div>
      <div className="about-titles">
        <h1>About Us</h1>
        <p>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Odio nisi
          culpa distinctio dolore dignissimos consequuntur rem, eaque ipsam
          obcaecati similique, possimus, officiis numquam. Iusto enim aut, nam
          voluptatibus minus id?
        </p>
      </div>
    </div>
  );
}

export default AboutContent;

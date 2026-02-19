import React from "react";
import './ContentHome.css'
import ContactInfo from "./ContactInfo";

function ContactHome() {
  return (
    <div>
      <div className="contactHome">
        {/* <img src={image} alt="Hotel event banner" /> */}
        <div className="contactHome-content">
          <p>Chat With Us</p>
          <h1>Get In Touch</h1>
        </div>
      </div>
      <ContactInfo />
    </div>
  );
}

export default ContactHome;

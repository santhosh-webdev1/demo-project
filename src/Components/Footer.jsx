import React from "react";
import { FaInstagram } from "react-icons/fa6";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa6";

function Footer() {
    let date = new Date
    
  return (
    <div className="footer">
      <div className="footer-heading">
        <div>
            <h4 className="footer-heading1">About</h4>
            <div className="footer-details">
                <p style={{paddingTop:"15px", color:"gray"}}>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. <br /> Perspiciatis
                recusandae repudiandae error id nulla <br /> Quas, corporis!
            </p>
            <button className="footer-button">Read More</button>
            </div>
        </div>
        <div>
            <h4 className="footer-heading2">Quick Menu</h4>
            <div className="footer-details">
                <div>About</div>
                <div>Services</div>
                <div>Approach</div>
                <div>Sustainability</div>
                <div>News</div>
                <div>Careers</div>
            </div>
        </div>
        <div>
            <h4 className="footer-heading3">Ministries</h4>
            <div className="footer-details">
                <div>Children</div>
                <div>Women</div>
                <div>Bible Study</div>
                <div>Church</div>
                <div>Missionaries</div>
            </div>
        </div>
        <div>
            <h4 className="footer-heading4">Social Icons</h4>
            <div className="footer-icon" style={{marginTop:"20px", display:"flex", color:"gray"}}>
                <div className="facebook" style={{paddingRight:"40px"}}><FaFacebookF /></div>
                <div className="twitter" style={{paddingRight:"40px"}}><FaTwitter /></div>
                <div className="instagram" style={{paddingRight:"40px"}}><FaInstagram /></div>
               
                
            </div>
        </div>
      </div>
      <div className="footer-pera">
        <p>Copyright © {date.getFullYear()} All Rights Reserved❤ </p>
      </div>
    </div>
  );
}

export default Footer;

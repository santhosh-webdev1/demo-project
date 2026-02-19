import React from "react";
import hotelstaff1 from "../assets/hotelstaff1.jpg";
import hotelstaff2 from "../assets/hotelstaff2.jpg";
import hotelstaff3 from "../assets/hotelstaff3.jpg";
import hotelstaff4 from "../assets/hotelstaff4.jpg";
import hotelstaff5 from "../assets/hotelstaff5.jpg";
import hotelstaff6 from "../assets/hotelstaff6.jpg";
import { GrFormNextLink } from "react-icons/gr";


function HotelStaff() {
  const hotelstaffs = [
    {
      img: hotelstaff1,
      name: "Angella Lopez",
      des: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta labore recusandae soluta quis.",
    },
    {
      img: hotelstaff2,
      name: "Ethan Hoover",
      des: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta labore recusandae soluta quis.",
    },
    {
      img: hotelstaff3,
      name: "Megan Pearson",
      des: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta labore recusandae soluta quis.",
    },
    {
      img: hotelstaff4,
      name: "Marina Stalks",
      des: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta labore recusandae soluta quis.",
    },
    {
      img: hotelstaff5,
      name: "Cristine Smith",
      des: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta labore recusandae soluta quis.",
    },
    {
      img: hotelstaff6,
      name: "Marina Stalks",
      des: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta labore recusandae soluta quis.",
    },
  ];
  return (
    <div>
      <div className="hotel-staff-details">
        <h1>Hotel Staffs</h1>
        <div className="hotel-staff">
          {hotelstaffs.map((hotelstaff) => (
            <div className="staff-details">
              <img src={hotelstaff.img} alt="" />
              <h3>{hotelstaff.name}</h3>
              <p>{hotelstaff.des}</p>
              <p className="read-more">Read More {<GrFormNextLink size={25}/>}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HotelStaff;

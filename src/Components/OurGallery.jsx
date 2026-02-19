import React from "react";
import GalleryImg1 from "../assets/GalleryImg1.jpg";
import GalleryImg2 from "../assets/GalleryImg2.jpg";
import GalleryImg3 from "../assets/GalleryImg3.jpg";
import GalleryImg4 from "../assets/GalleryImg4.jpg";
import GalleryImg5 from "../assets/GalleryImg5.jpg";
import GalleryImg6 from "../assets/GalleryImg6.jpg";
import GalleryImg7 from "../assets/GalleryImg7.avif";
import GalleryImg8 from "../assets/GalleryImg8.avif";

function OurGallery() {
  const galleryImg = [
    {
      id: 1,
      image: GalleryImg1,
    },
    {
      id: 2,
      image: GalleryImg2,
    },
    {
      id: 3,
      image: GalleryImg3,
    },
    {
      id: 4,
      image: GalleryImg4,
    },
    {
      id: 5,
      image: GalleryImg5,
    },
    {
      id: 6,
      image: GalleryImg6,
    },
    {
      id: 7,
      image: GalleryImg7,
    },
    {
      id: 8,
      image: GalleryImg8,
    },
  ];
  return (
    <div>
      <div className="ourgallery">
        <h1 className="gallery-details-heading">Our Gallery</h1>
        <div className="gallery-details">
          {galleryImg.map((gallery) => (
            <div key={gallery.id}>
              <img src={gallery.image} alt="" className="gallery-img" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default OurGallery;

import React from "react";
import "./ImagesSlider.css";

// Import your images
import imageslider1 from "../assets/imageslider1.jpg";
import imageslider2 from "../assets/imageslider2.jpg";
import imageslider3 from "../assets/imageslider3.jpg";
import imageslider4 from "../assets/imageslider4.jpg";
import imageslider5 from "../assets/imageslider5.jpg";

const ImagesSlider = () => {
  const slides = [
    {
      id: 1,
      title: "Annadaan Seva",
      image: imageslider1,
    },
    {
      id: 2,
      title: "Gau Seva",
      image: imageslider2,
    },
    {
      id: 3,
      title: "Visesh Navidya Seva",
      image: imageslider3,
    },
    {
      id: 4,
      title: "Spritual Discourses",
      image: imageslider4,
    },
    {
      id: 5,
      title: "Kirtan",
      image: imageslider5,
    },
  ];

  // Duplicate slides for seamless infinite loop
  const duplicatedSlides = [...slides, ...slides, ...slides];

  return (
    <div className="images-slider-container">
      <div className="slider-wrapper">
        <div className="slider-track">
          {duplicatedSlides.map((slide, index) => (
            <div key={`${slide.id}-${index}`} className="slider-slide">
              <div className="slide-image">
                <img src={slide.image} alt={slide.title} />
              </div>
              <div className="slide-content">
                {/* <h3 className="slide-title">{slide.title}</h3> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ImagesSlider;
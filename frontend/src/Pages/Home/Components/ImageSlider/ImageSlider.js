import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./ImageSlider.css";

// Import all your images

import GitaJayanti01 from "../../../../Pages/Gita-Daan/assets/gitajayantihome1.jpg";
import GitaJayanti02 from "../../../../Pages/Gita-Daan/assets/gitajayantihome2.jpg";

import yatrabanner from "../../../MathuraVrindavan/assets/image/Banner.jpg";

const ImageSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const slides = [
    {
      img: yatrabanner,
      link: "/yatra",
      alt: "Matura Vrindavan",
    },
    {
      img: GitaJayanti01,
      link: "/gita-daan",
      alt: "Gita Jayanti Celebration",
    },
    {
      img: GitaJayanti02,
      link: "/gita-daan",
      alt: "Gita Jayanti Celebration",
    },
  ];

  // Auto-slide functionality
  useEffect(() => {
    let interval;
    if (isAutoPlaying && slides.length > 1) {
      interval = setInterval(() => {
        setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, slides.length]);

  // Manual navigation functions
  const nextSlide = () => {
    setIsAutoPlaying(false);
    setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
  };

  const prevSlide = () => {
    setIsAutoPlaying(false);
    setCurrentSlide((prevSlide) =>
      prevSlide === 0 ? slides.length - 1 : prevSlide - 1
    );
  };

  const goToSlide = (index) => {
    setIsAutoPlaying(false);
    setCurrentSlide(index);
  };

  return (
    <div className="image-slider-carousel">
      <div className="carousel-container">
        <div className="carousel-track">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`carousel-slide ${
                index === currentSlide ? "active" : ""
              }`}
            >
              {slide.link ? (
                <Link to={slide.link} className="carousel-link">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={slide.img}
                    alt={slide.alt || `Slide ${index + 1}`}
                    className="carousel-image"
                  />
                </Link>
              ) : (
                <img
                  loading="lazy"
                  decoding="async"
                  src={slide.img}
                  alt={slide.alt || `Slide ${index + 1}`}
                  className="carousel-image"
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows - Uncomment if needed */}
      {slides.length > 1 && (
        <>
          {/* <button className="carousel-arrow carousel-prev" onClick={prevSlide}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button className="carousel-arrow carousel-next" onClick={nextSlide}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button> */}
        </>
      )}

      {/* Dots Indicator - Uncomment if needed */}
      {/* {slides.length > 1 && (
        <div className="carousel-dots">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`carousel-dot ${index === currentSlide ? 'active' : ''}`}
            />
          ))}
        </div>
      )} */}
    </div>
  );
};

export default ImageSlider;

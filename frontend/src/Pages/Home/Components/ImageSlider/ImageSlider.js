import React from "react";
import "./ImageSlider.css";
import image1 from "./assets/images/image1.webp";
import { NavLink } from "react-router-dom";
import Ramnavami from "./assets/images/ramnavami.webp";
import ChandanYatra from "./assets/images/ChandanYatraBG.webp";
import Narasimha from "./assets/images/NARASHIMA.jpg";
import Krishna from "./0O4A64392.JPG";
import NewBanner from "./NewBanner.jpg";
import CultureCamp from "./assets/images/Cultural-Camp.webp";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import banner from "../../../GauSeva/assets/GauSevaNew.png";
import Ffl from "../../../FoodForLife/assets/images/foodForLifeNew.jpg";


const ImageSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const slides = [
    // {
    //   img: CultureCamp,
    //   link: 0,
    // },
    // {
    //   img: ChandanYatra,
    //   link: "/ChandanYatra",
    // },
    // {
    //   img: Narasimha,
    //   link: "/NarasimhaChaturdashi",
    // },
    // {
    //   img: Krishna,
    //   // link: "/rathyatra",
    // },
    {
      img: banner,
      link: "/GauSeva",
    },
    {
      img: Ffl,
      link: "/food-for-life",
    },
    {
      img: Ffl,
      link: "/janmashtami2025",
    },
  
    // {
    //   img: Ramnavami,
    //   link: "/RamNavami",
    // },

    // {
    //   img: image1,
    //   link: "https://www.iskconvjagita4you.org",
    // },

  ];

  useEffect(() => {
    let interval;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
      }, 5000);
    }
    return () => clearInterval(interval);
  }, []);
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

  return (
    <div className="relative w-full mx-auto overflow-hidden md:h-[900px]">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`transition-opacity duration-100 ${index === currentSlide
              ? "opacity-100"
              : "opacity-0 absolute inset-0 -z-10"
            }`}
        >
          <Link to={slide.link} className="block w-full md:h-[900px]">
            <div className="aspect-[16/9] sm:aspect-[16/10] md:aspect-[16/9] md:h-[900px]"> 
             {/* {lg:aspect-[16/8] } */}
              <img
                loading="lazy"
                decoding="async"
                
                src={slide.img}
                alt={`Slide ${index + 1}`}
                className="w-full h-full object-fill"
              />
            </div>
          </Link>
        </div>
      ))}
      <button
        onClick={prevSlide}
        className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full 
                 hover:bg-black/70 transition-colors duration-300 z-20"
        aria-label="Previous slide"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full 
                 hover:bg-black/70 transition-colors duration-300 z-20"
        aria-label="Next slide"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>
      {/* Slide Indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setIsAutoPlaying(false);
              setCurrentSlide(index);
            }}
            className={`w-2 h-2 rounded-full transition-all duration-300 
           ${index === currentSlide ? "bg-white w-4" : "bg-white/50"}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageSlider;        
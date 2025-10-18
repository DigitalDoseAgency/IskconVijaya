import React from "react";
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
import KartikBanner from "../../../Kartik2025/Hero/assets/KartikBanner.webp";
import mobileBanner from "../../../Kartik2025/Hero/assets/KartikBanner2.jpg";
import Ffl from "../../../FoodForLife/assets/images/foodForLifeNew.jpg";
import DiwaliDonationbanner from "./DiwaliDonationbanner.jpg";

import janmashami from "../../../DasaraMahotsav2025/TextContent/assets/Dasara Mahotsav -Annadan Seva -Main Banner.jpg";
import radhastami from "../../../Radhastami2025/Hero/assets/Sri Radhastami_Web_Banner.jpg";
import radhastami2 from "../../../Pitru Paksha Seva 2025/Hero/assets/Sadhu_Bhojan_Seva.jpg";

import "./ImageSlider.css";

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

    // {
    //   img: janmashami,
    //   link: "/dasaraAnnadan",
    //   alt: "DasaraMahotsav2025"
    // },
    // {
    //   img: radhastami2,
    //   link: "/pitruPakshaSeva2025",
    //   alt: "Radhastami 2025 "
    // },

    // {
    //   img: radhastami,
    //   link: "/radhastami2025",
    //   alt: "Radhastami 2025 "
    // },

    {
      img: DiwaliDonationbanner,
      link: "/DiwaliDonation",
      alt: "DiwaliDonation"
    },
    {
      img: KartikBanner,
      mobile: mobileBanner,
      link: "/Kartik",
      alt: "Kartik"
    },
    {
      img: banner,
      link: "/GauSeva",
      alt: "Gauseva"
    },
    {
      img: Ffl,
      link: "/food-for-life",
      alt: "food for life"
    },
     
    // {
    //   img: Ffl,
    //   link: "/pitruPakshaSeva2025",
    //   alt: "pitruPakshaSeva2025"
    // },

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
  }, [isAutoPlaying, slides.length]);
  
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
    <>
      <div className="imgSlider-container">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`imgSlider-slide ${index === currentSlide ? "imgSlider-active" : "imgSlider-hidden"
              }`}
          >
            <Link to={slide.link} className="imgSlider-link">
              <div className="imgSlider-imgWrapper">
                <img
                  loading="lazy"
                  decoding="async"
                  src={slide.img}
                  alt={slide.alt}
                  className="imgSlider-img"
                />
              </div>
            </Link>
          </div>
        ))}

        <button onClick={prevSlide} className="imgSlider-btn imgSlider-btn-left">
          ❮
        </button>
        <button onClick={nextSlide} className="imgSlider-btn imgSlider-btn-right">
          ❯
        </button>

        <div className="imgSlider-indicators">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setIsAutoPlaying(false);
                setCurrentSlide(index);
              }}
              className={`imgSlider-dot ${index === currentSlide ? "imgSlider-dot-active" : ""
                }`}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default ImageSlider;
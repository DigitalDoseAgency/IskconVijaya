import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./ImageSlider.css";

// Import all your images
import image1 from "./assets/images/image1.webp";
import Ramnavami from "./assets/images/ramnavami.webp";
import ChandanYatra from "./assets/images/ChandanYatraBG.webp";
import Narasimha from "./assets/images/NARASHIMA.jpg";
import Krishna from "./0O4A64392.JPG";
import NewBanner from "./NewBanner.jpg";
import CultureCamp from "./assets/images/Cultural-Camp.webp";
import banner from "../../../GauSeva/assets/GauSevaNew.png";
import KartikBanner from "../../../Kartik2025/Hero/assets/KartikBanner.webp";
import mobileBanner from "../../../Kartik2025/Hero/assets/KartikBanner2.jpg";
import Ffl from "../../../FoodForLife/assets/images/foodForLifeNew.jpg";
import DiwaliDonationbanner from "./DiwaliDonationbanner.jpg";
import GitaJayanti01 from "../../../../Pages/Gita-Daan/assets/gitajayantihome1.jpg";
import GitaJayanti02 from "../../../../Pages/Gita-Daan/assets/gitajayantihome2.jpg";
import janmashami from "../../../DasaraMahotsav2025/TextContent/assets/Dasara Mahotsav -Annadan Seva -Main Banner.jpg";
import radhastami from "../../../Radhastami2025/Hero/assets/Sri Radhastami_Web_Banner.jpg";
import radhastami2 from "../../../Pitru Paksha Seva 2025/Hero/assets/Sadhu_Bhojan_Seva.jpg";
import Vaikunthbanner from "../../../Vaikunta Ekadashi/assets/banner2.jpeg";

const ImageSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const slides = [
    {
      img: Vaikunthbanner,
      link: "/VaikuntaEkadashi",
      alt: "Vaikunta Ekadashi Celebration"
    },
    {
      img: GitaJayanti01,
      link: "/gita-daan",
      alt: "Gita Jayanti Celebration"
    },
    {
      img: GitaJayanti02,
      link: "/gita-daan",
      alt: "Gita Jayanti Celebration"
    },
    
    // Uncomment other slides as needed
    // {
    //   img: CultureCamp,
    //   link: 0,
    //   alt: "Cultural Camp"
    // },
    // {
    //   img: ChandanYatra,
    //   link: "/ChandanYatra",
    //   alt: "Chandan Yatra"
    // },
    // {
    //   img: Narasimha,
    //   link: "/NarasimhaChaturdashi",
    //   alt: "Narasimha Chaturdashi"
    // },
    // {
    //   img: Krishna,
    //   alt: "Krishna"
    // },
    // {
    //   img: janmashami,
    //   link: "/dasaraAnnadan",
    //   alt: "Dasara Mahotsav 2025"
    // },
    // {
    //   img: radhastami2,
    //   link: "/pitruPakshaSeva2025",
    //   alt: "Radhastami 2025"
    // },
    // {
    //   img: radhastami,
    //   link: "/radhastami2025",
    //   alt: "Radhastami 2025"
    // },
    // {
    //   img: DiwaliDonationbanner,
    //   link: "/DiwaliDonation",
    //   alt: "Diwali Donation"
    // },
    // {
    //   img: KartikBanner,
    //   mobile: mobileBanner,
    //   link: "/Kartik",
    //   alt: "Kartik"
    // },
    // {
    //   img: banner,
    //   link: "/GauSeva",
    //   alt: "Gau Seva"
    // },
    // {
    //   img: Ffl,
    //   link: "/food-for-life",
    //   alt: "Food for Life"
    // },
    // {
    //   img: Ramnavami,
    //   link: "/RamNavami",
    //   alt: "Ram Navami"
    // },
    // {
    //   img: image1,
    //   link: "https://www.iskconvjagita4you.org",
    //   alt: "ISKCON"
    // },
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
              className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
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
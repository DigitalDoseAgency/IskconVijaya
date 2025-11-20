import React, { useEffect, useState, useRef } from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import "./GitaJayanti.css";
import banner01 from "../../Pages/Gita-Jayanti/assets/gitajayantihome1.jpg";
import banner02 from "../../Pages/Gita-Jayanti/assets/gitajayantihome2.jpg";
import { Helmet } from "react-helmet-async";
import BookDonation from "../Gita-Jayanti/BookDonation/BookDonation";
import ImagesSlider from "./ImagesSlider/ImagesSlider";
import DonateViaUpi from "./DonateViaUpi/DonateViaUpi"
import GentleRequest from "./GentleRequest/GentleRequest"
const GitaJayanti = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [showMore, setShowMore] = useState(false);
  const [currentBanner, setCurrentBanner] = useState(0);
  const contentRef = useRef(null);

  const banners = [banner01, banner02];

  // Auto-slide banner every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      nextBanner();
    }, 4000);

    return () => clearInterval(interval);
  }, [currentBanner]);

  // Manual navigation functions
  const nextBanner = () => {
    setCurrentBanner((prev) => (prev + 1) % banners.length);
  };

  const prevBanner = () => {
    setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const goToBanner = (index) => {
    setCurrentBanner(index);
  };

  const handleReadMoreToggle = () => {
    if (showMore) {
      contentRef.current.scrollIntoView({ behavior: 'smooth' });
    }
    setShowMore(!showMore);
  };

  return (
    <div>
      <Helmet>
        <title>Gita Jayanti – Celebrate the Divine Wisdom of Bhagavad Gita</title>
        <meta
          name="description"
          content="Celebrate Gita Jayanti with ISKCON Vijayawada — a sacred occasion honoring the timeless teachings of Bhagavad Gita, the song of God."
        />
        <meta
          name="keywords"
          content="Gita Jayanti, Bhagavad Gita festival, ISKCON Vijayawada Gita Jayanti"
        />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="ISKCON Vijayawada" />

        <meta
          property="og:title"
          content="Gita Jayanti – Celebrate the Divine Wisdom of Bhagavad Gita"
        />
        <meta
          property="og:description"
          content="Join ISKCON Vijayawada in celebrating Gita Jayanti — the day Bhagavad Gita was spoken by Lord Krishna."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://www.iskconvijayawada.org/GitaJayanti"
        />
        <meta
          property="og:image"
          content="https://www.iskconvijayawada.org/static/media/logo.467e4780dde7b11ae4cf.png"
        />

        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Gita Jayanti – Celebrate the Divine Wisdom of Bhagavad Gita"
        />
        <meta
          name="twitter:description"
          content="Celebrate the teachings of Bhagavad Gita on Gita Jayanti with ISKCON Vijayawada."
        />
        <meta
          name="twitter:image"
          content="https://www.iskconvijayawada.org/static/media/logo.467e4780dde7b11ae4cf.png"
        />

        <link
          rel="canonical"
          href="https://www.iskconvijayawada.org/GitaJayanti"
        />

        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-17470820924"
        ></script>
        <script>
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17470820924');
          `}
        </script>
      </Helmet>

      <Header />

      {/* ⭐ Banner Section with Fade Effect Carousel */}
      <div className="gita-banner-carousel">
        <div className="carousel-container">
          <div className="carousel-track">
            {banners.map((banner, index) => (
              <div 
                key={index} 
                className={`carousel-slide ${index === currentBanner ? 'active' : ''}`}
              >
                <img 
                  loading="lazy" 
                  src={banner} 
                  alt={`Gita Jayanti Banner ${index + 1}`} 
                />
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Arrows
        <button className="carousel-arrow carousel-prev" onClick={prevBanner}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <button className="carousel-arrow carousel-next" onClick={nextBanner}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button> */}

        {/* Dots Indicator */}
        {/* <div className="carousel-dots">
          {banners.map((_, index) => (
            <button
              key={index}
              className={`carousel-dot ${index === currentBanner ? 'active' : ''}`}
              onClick={() => goToBanner(index)}
            />
          ))}
        </div> */}
      </div>

      {/* ⭐ Page Content */}
      <div className="page-container" ref={contentRef}>
        <h1 className="page-title">Gita Jayanti Celebration</h1>

        {/* First Two Paragraphs */}
        <p className="page-text">
          Gita Jayanti marks the sacred day when Lord Krishna spoke the Bhagavad Gita to Arjuna on the battlefield of Kurukshetra. Join us in celebrating this divine event with devotion, wisdom, and spiritual enrichment.
        </p>

        <p className="page-text">
          Every year, ISKCON celebrates Gita Jayanti, the auspicious day when Lord Krishna imparted the timeless wisdom of the Bhagavad Gita to Arjuna. To commemorate this sacred occasion, ISKCON devotees distribute Bhagavad Gita worldwide, ensuring that its profound teachings reach as many people as possible.
        </p>

        {/* Hidden Sections */}
        {showMore && (
          <div className="read-more-content">
            <p>
              By sharing the Gita, we offer others the opportunity to deepen their devotion to Lord Krishna, live a life of purpose, and fulfill the true potential of this human form of life. This is the call to action—just as Lord Krishna imparted this eternal wisdom to Arjuna, we now have the responsibility to share it with the world.
            </p>

            <p>
              The Bhagavad Gita is not just a book; it is a spiritual guide that offers practical solutions for living a righteous and fulfilling life.
            </p>

            <p>
              Lord Krishna guaranteed in Bhagavad Gita 18.68–69: "For one who explains this supreme secret to the devotees, pure devotional service is guaranteed, and at the end, he will come back to Me. There is no one in this world more dear to Me than he, nor will there ever be one more dear."
            </p>

            <p>
              <strong>Achievements in 59 years of Service:</strong> ISKCON has distributed over <strong>60.25 Crore</strong> Bhagavad Gita, Srimad Bhagavatam, and Vedic literature across the world.
            </p>

            <p>
              <strong>Goal for December 2025:</strong> To distribute <strong>50 lakh Bhagavad Gitas</strong> in schools, colleges, villages, and prisons.
            </p>

            <p>
              We invite everyone to join us in spreading the divine wisdom of the Bhagavad Gita. Be part of this inspiring mission to distribute the Gita in public libraries, schools, tribal communities, and villages across India and beyond.
            </p>

            <p>
              Your contribution will help us empower students, families, and communities with the timeless teachings of the Bhagavad Gita, guiding them toward a life of peace, strength, and spiritual fulfillment.
            </p>
          </div>
        )}

        {/* Read More/Less Button */}
        <button className="read-more-btn" onClick={handleReadMoreToggle}>
          {showMore ? "Read Less" : "Read More"}
        </button>
      </div>

      <ImagesSlider/>
      <BookDonation/>
      <DonateViaUpi/>
{/* After Donation Info */}
      <div className="mt-10 bg-gray-100 border rounded-lg p-6 text-center text-gray-700 text-sm md:text-base">
        Gentle Request! While donating via Bank/Paytm/UPI, please send us a
        screenshot along with your address & PAN details on WhatsApp{" "}
        <span className="font-semibold text-[#C61D21]">+91 9955685568</span> or
        email us at{" "}
        <span className="font-semibold text-blue-600">
          support@iskconvijayawada.org
        </span>
        . You may also call us on this number for queries.
      </div>      <Footer />
    </div>
  );
};

export default GitaJayanti;
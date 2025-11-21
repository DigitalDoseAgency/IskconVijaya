import React, { useEffect, useState, useRef } from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import "./GitaDaan.css";

import banner01 from "../../Pages/Gita-Daan/assets/gitajayantihome1.jpg";
import banner02 from "../../Pages/Gita-Daan/assets/gitajayantihome2.jpg";

import { Helmet } from "react-helmet-async";
import BookDonation from "./BookDonation/BookDonation";
import ImagesSlider from "./ImagesSlider/ImagesSlider";
import DonateViaUpi from "./DonateViaUpi/DonateViaUpi";

const GitaDaan = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [showMore, setShowMore] = useState(false);
  const [currentBanner, setCurrentBanner] = useState(0);
  const contentRef = useRef(null);

  const banners = [banner01, banner02];

  // Auto-slide 4s
  useEffect(() => {
    const interval = setInterval(() => {
      nextBanner();
    }, 4000);

    return () => clearInterval(interval);
  }, [currentBanner]);

  const nextBanner = () => {
    setCurrentBanner((prev) => (prev + 1) % banners.length);
  };

  const handleReadMoreToggle = () => {
    if (showMore) {
      contentRef.current.scrollIntoView({ behavior: "smooth" });
    }
    setShowMore(!showMore);
  };

  return (
    <div>
      {/* ⭐ SEO + Social Meta */}
      <Helmet>
        <title>Gita Daan – Sponsor Bhagavad Gita Distribution | ISKCON Vijayawada</title>

        <meta
          name="description"
          content="Participate in Gita Daan and help distribute Bhagavad Gita to students, villages, schools, and families. Support ISKCON's mission to spread divine knowledge."
        />
        <meta name="keywords" content="Gita Daan, Bhagavad Gita donation, ISKCON Vijayawada, Gita distribution, sponsor Gita" />
        <meta name="robots" content="index, follow" />

        {/* Open Graph */}
        <meta property="og:title" content="Gita Daan – Sponsor Bhagavad Gita Distribution" />
        <meta
          property="og:description"
          content="Support Gita Daan and help deliver the wisdom of Bhagavad Gita to thousands. Join ISKCON in spreading spiritual knowledge."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.iskconvijayawada.org/gita-daan" />
        <meta property="og:image" content="https://www.iskconvijayawada.org/static/media/logo.467e4780dde7b11ae4cf.png" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Gita Daan – Sponsor Bhagavad Gita Distribution" />
        <meta name="twitter:description" content="Gift the timeless wisdom of Bhagavad Gita through Gita Daan." />
        <meta name="twitter:image" content="https://www.iskconvijayawada.org/static/media/logo.467e4780dde7b11ae4cf.png" />

        {/* Canonical URL */}
        <link rel="canonical" href="https://www.iskconvijayawada.org/gita-daan" />

        {/* Google Tag Manager */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=AW-17470820924"></script>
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

      {/* ⭐ Banner Carousel */}
      <div className="gita-banner-carousel">
        <div className="carousel-container">
          <div className="carousel-track">
            {banners.map((banner, index) => (
              <div
                key={index}
                className={`carousel-slide ${index === currentBanner ? "active" : ""}`}
              >
                <img
                  loading="lazy"
                  src={banner}
                  alt={`Gita Daan Banner ${index + 1}`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ⭐ Page Content */}
      <div className="page-container" ref={contentRef}>
        <h1 className="page-title">Gita Jayanti Celebration</h1>

        <p className="page-text">
          Gita Daan is a divine opportunity to help spread the timeless knowledge of the Bhagavad Gita
          to students, families, villages, and communities. Your contribution helps transform lives
          through spiritual wisdom.
        </p>

        <p className="page-text">
          ISKCON distributes millions of Bhagavad Gita copies every year across India and the world.
          Through your support, we can reach even more people with this sacred gift.
        </p>

        {showMore && (
          <div className="read-more-content">
            <p>
              By sponsoring Gita distribution, you directly participate in the sacred mission of 
              enlightening society with spiritual knowledge.
            </p>

            <p>
              Every Gita distributed has the potential to inspire and uplift a soul, guiding them
              towards a life of peace, devotion, and purpose.
            </p>

            <p>
              “One who shares this knowledge with devotees becomes extremely dear to Krishna.”  
              – *Bhagavad Gita 18.68–69*
            </p>

            <p>
              Be a part of this divine movement and help distribute the Bhagavad Gita to schools,
              colleges, remote villages, hospitals, libraries, prisons, and tribal regions.
            </p>
          </div>
        )}

        <button className="read-more-btn" onClick={handleReadMoreToggle}>
          {showMore ? "Read Less" : "Read More"}
        </button>
      </div>

      <ImagesSlider />
      <BookDonation />
      <DonateViaUpi />

      {/* Gentle Request */}
      <div className="mt-10 bg-gray-100 border rounded-lg p-6 text-center text-gray-700 text-sm md:text-base">
        Gentle Request! After donating via UPI/Bank/Paytm, please send a screenshot with your
        address & PAN details on WhatsApp{" "}
        <span className="font-semibold text-[#C61D21]">+91 9955685568</span> or email{" "}
        <span className="font-semibold text-blue-600">
          support@iskconvijayawada.org
        </span>
        .
      </div>

      <Footer />
    </div>
  );
};

export default GitaDaan;

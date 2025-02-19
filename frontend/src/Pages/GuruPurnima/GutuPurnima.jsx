import React, { useState } from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import heroImg from "./assets/hero.png";
import bgImg from "./assets/background.webp";
const GutuPurnima = () => {
  return (
    <>
      <Header />
      <div
        className="w-full bg-cover bg-center bg-no-repeat space-y-4 lg:space-y-8"
        style={{ backgroundImage: `url(${bgImg})` }}
      >
        <img src={heroImg} alt="heroImg" className="w-full" />
        <div className="font-josefin text-center space-y-3 lg:space-y-5 text-xs lg:text-xl lg:p-4 p-1">
          <p className="lg:p-2">
            Sri Gaura Purnima is the most auspicious appearance day of Sri
            Chaitanya Mahaprabhu, the golden avatar of Lord Krishna, who
            descended to establish the yuga-dharma—congregational chanting of
            the holy names of the Lord
          </p>
          <p className="lg:p-2">
            Understanding the suffering of souls in this age of Kali, Lord
            Krishna appeared as Sri Chaitanya Mahaprabhu, not with weapons, but
            with the greatest gift—Harinaam Sankirtan. He mercifully distributed
            love of God to everyone, irrespective of caste, creed, or
            qualification. To this day, He continues to bless all those who
            sincerely chant the Hare Krishna maha-mantra:
          </p>
          <h2 className="font-garamond text-lg lg:text-3xl lg:p-4 text-[#681D18] font-semibold">
            Hare Krishna Hare Krishna Krishna Krishna Hare Hare Hare Rama Hare
            Rama Rama Rama Hare Hare
          </h2>
          <p className="lg:p-2">
            Join us on March 14, 2025, at ISKCON Vijayawada to celebrate this
            most divine occasion. The festival will feature a grand abhishekam
            of Sri Sri Nitai Gauranga with panchamrita, panchagavya, and a
            variety of fruit juices, followed by an ecstatic kirtan and arati.
            Devotees will immerse themselves in blissful kirtans and spiritual
            discourses, glorifying the magnanimity of Lord Chaitanya. Take this
            golden opportunity to sponsor a seva and receive the unlimited
            blessings of Sri Chaitanya Mahaprabhu. As a token of gratitude, we
            will send special mahaprasadam to your home.
          </p>
          <h2 className="font-garamond text-lg lg:text-3xl lg:p-4 text-[#681D18] font-semibold">
            Come, celebrate Gaura Purnima with us and experience transcendental
            joy!
          </h2>
          <h1 className="text-[#681D18] text-lg lg:text-4xl lg:p-4 lg:mt-3 font-bold">
            OFFER YOUR SEVA AND RECEIVE THE BLESSINGS OF LORD CHAITANYA
            MAHAPRABHU
          </h1>
        </div>

        {/* <!-- Donation Form Section --> */}
        <div className="w-[80%] bg-[#C61D21] mx-auto rounded-lg p-2 text-white">
          <h2>Donation Details</h2>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default GutuPurnima;

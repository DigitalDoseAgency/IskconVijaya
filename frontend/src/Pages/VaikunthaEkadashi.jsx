import React from "react";
import Header from "../Components/Header/Header";
import Footer from "../Components/Footer/Footer";
import AccountDetails from "../Components/AccountDetails";
import Hero from "../Components/Hero";

import VaikunthaEkadashibanner from "../assets/VaikunthaEkadashi.jpeg";
import AutoImageSlider from "../Components/AutoImageSlider";
import AnnaDaan1 from "../assets/AnnadanSeva/Annadan3.webp";
import AnnaDaan2 from "../assets/AnnadanSeva/Annadan.webp";
import AnnaDaan3 from "../assets/AnnadanSeva/Annadan2.webp";
import AnnaDaan4 from "../assets/AnnadanSeva/Annadan6.jpeg";
import AnnaDaan5 from "../assets/AnnadanSeva/Annadan7.jpeg";
import DonationForm from "../Components/VaikuntaEkadashiForm/DonationForm";

const VaikunthaEkadashi = () => {
  const ImageSliders = [
    {
      id: 1,

      image: AnnaDaan1,
    },
    {
      id: 2,

      image: AnnaDaan2,
    },
    {
      id: 3,

      image: AnnaDaan3,
    },
    {
      id: 4,

      image: AnnaDaan4,
    },
    {
      id: 5,

      image: AnnaDaan5,
    },
  ];
  return (
    <>
      <Header />
      <Hero image={VaikunthaEkadashibanner} />
      {/* Introduction Section */}
      <section
        aria-labelledby="vaikuntha-ekadashi-heading"
        className="w-full bg-gradient-to-b from-amber-50/50 via-white to-white pt-10 sm:pt-14 pb-6 sm:pb-10 !px-4 sm:!px-6 lg:!px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center">
            <h1
              id="vaikuntha-ekadashi-heading"
              className="font-dm-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-red tracking-tight leading-tight !mb-3 sm:!mb-4"
            >
              Vaikuntha Ekadashi – A Day of Divine Opportunity
            </h1>

            <h2 className="font-dm-serif text-lg sm:text-xl md:text-2xl text-darkred/90 font-medium italic max-w-3xl mx-auto leading-relaxed !mb-0">
              Fast, Pray, and Walk the Spiritual Path with Lord Vishnu
            </h2>

            <div className="flex items-center justify-center !gap-3 my-6 sm:my-8">
              <span className="h-0.5 w-12 sm:w-20 bg-gradient-to-r from-transparent to-orange rounded-full" />
              <span
                className="text-orange text-lg leading-none"
                aria-hidden="true"
              >
                ✦
              </span>
              <span className="h-0.5 w-12 sm:w-20 bg-gradient-to-l from-transparent to-orange rounded-full" />
            </div>
          </div>

          <div className="rounded-2xl sm:rounded-3xl border-[1px] border-solid border-amber-200/80 bg-white shadow-md shadow-amber-950/5 !p-6 sm:!p-8 md:!p-10 text-left">
            <div className="flex flex-col !gap-4 sm:!gap-5 text-gray-700 text-[15px] sm:text-base md:text-lg leading-relaxed">
              <p className="!m-0">
                It is said that Lord Krishna personally comes to the entrance of
                His temple on the auspicious day of{" "}
                <strong className="font-semibold text-gray-900">
                  Vaikuntha Ekadashi
                </strong>
                . Anyone who serves the Lord with even a little faith is
                guaranteed entry into{" "}
                <strong className="font-semibold text-gray-900">
                  Vaikuntha
                </strong>
                , His eternal spiritual abode.
              </p>

              <p className="!m-0">
                At{" "}
                <strong className="font-semibold text-gray-900">
                  ISKCON Vijayawada
                </strong>
                , Lord Krishna, the{" "}
                <strong className="font-semibold text-gray-900">
                  Supreme Personality of Godhead
                </strong>
                , will receive an elaborate{" "}
                <strong className="font-semibold text-gray-900">
                  abhishekam
                </strong>{" "}
                in the morning, followed by many other magnificent sevas
                throughout the day.
              </p>
            </div>
            <div className="!mt-6 sm:!mt-8 rounded-xl border-l-4 border-orange bg-gradient-to-r from-amber-50/90 via-orange-50/50 to-rose-50/40 !p-4 sm:!p-5">
              <p className="!m-0 text-gray-800 text-[15px] sm:text-base md:text-lg leading-relaxed font-medium">
                <strong className="font-semibold text-red">
                  Offer your seva
                </strong>{" "}
                and be blessed with the divine grace of Lord Krishna. You will
                also receive{" "}
                <strong className="font-semibold text-darkred">
                  prasadam from the temple at your home
                </strong>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <AutoImageSlider images={ImageSliders} />
      <DonationForm />
      <AccountDetails />
      <Footer />
    </>
  );
};

export default VaikunthaEkadashi;

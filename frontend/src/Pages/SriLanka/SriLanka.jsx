import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import whyJoinImg from "./assets/image/why-join-img.webp";
import RamayanBanner from "./assets/image/RamayanBanner.webp";
import explore1 from "./assets/image/explore1.webp";
import explore2 from "./assets/image/explore2.webp";
import explore3 from "./assets/image/explore3.webp";
import explore4 from "./assets/image/explore4.webp";
import explore5 from "./assets/image/explore5.webp";
import explore6 from "./assets/image/explore6.webp";
import explore7 from "./assets/image/explore7.webp";
import explore8 from "./assets/image/explore8.webp";
import explore9 from "./assets/image/explore9.webp";
import explore10 from "./assets/image/explore10.webp";
import explore11 from "./assets/image/explore11.webp";
import comfort1 from "./assets/image/comfor_care_1.webp";
import comfort2 from "./assets/image/comfor_care_2.webp";
import comfort3 from "./assets/image/comfor_care_3.webp";
import comfort4 from "./assets/image/comfor_care_4.webp";
import styles from "./SriLanka.module.css";
import Phone from "./assets/image/phone.webp";
import { Helmet } from "react-helmet-async";

const SriLanka = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Sri Lanka Ramayana Yatra – ISKCON’s Divine Spiritual Tour</title>
        <meta
          name="description"
          content="Join ISKCON Vijayawada’s Sri Lanka Ramayana Yatra, retracing Lord Rama’s journey with guided tours, kirtans, and spiritual experiences across sacred sites."
        />
        <meta
          name="keywords"
          content="Ramayana Yatra ISKCON, Sri Lanka spiritual tour, Lord Rama yatra, Ramayana pilgrimage"
        />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="ISKCON Vijayawada" />
        <meta
          property="og:title"
          content="Sri Lanka Ramayana Yatra – ISKCON’s Divine Spiritual Tour"
        />
        <meta
          property="og:description"
          content="Join ISKCON Vijayawada’s Sri Lanka Ramayana Yatra, retracing Lord Rama’s journey with guided tours, kirtans, and spiritual experiences across sacred sites."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://www.iskconvijayawada.org/srilanka-ramayana-yatra"
        />
        <meta
          property="og:image"
          content="https://www.iskconvijayawada.org/static/media/logo.467e4780dde7b11ae4cf.png"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Sri Lanka Ramayana Yatra – ISKCON’s Divine Spiritual Tour"
        />
        <meta
          name="twitter:description"
          content="Join ISKCON Vijayawada’s Sri Lanka Ramayana Yatra, retracing Lord Rama’s journey with guided tours, kirtans, and spiritual experiences across sacred sites."
        />
        <meta
          name="twitter:image"
          content="https://www.iskconvijayawada.org/static/media/logo.467e4780dde7b11ae4cf.png"
        />

        {/* Canonical URL */}
        <link
          rel="canonical"
          href="https://www.iskconvijayawada.org/https://www.iskconvijayawada.org/srilanka-ramayana-yatra"
        />
      </Helmet>
      <Header />
      <img loading="lazy" src={RamayanBanner} alt="" className="w-full" />
      <div className={styles.ramayanPage}>
        <div className={styles.ramayanDiv}>
          <div className={styles.srilankaRamayanaYatraSectionHeading}>
            <h1 className={styles.srilankaRamayanaYatraHeading}>
              Sri Lanka Ramayana Yatra – A Pilgrimage with Purpose
            </h1>
            <h2 className={styles.srilankaRamayanaYatraSubheading}>
              Walk the Path of Lord Rama and Relive the Ramayana
            </h2>
          </div>
          <div className={styles.ramayanSection}>
            <h1 className={styles.borderedText}>
              ISKCON Vijayawada’s Sri Lanka Ramayana Yatra
            </h1>
            <h4 className={styles.sectionDesc} style={{ margin: "30px 0" }}>
              <strong>Hare Krishna!</strong>
            </h4>
            <h4 className={styles.sectionDesc}>
              Join ISKCON Vijayawada for a special journey{" "}
              <strong>The Sri Lanka Ramayana Yatra</strong> from
              <strong> November 28 to December 4, 2024.</strong> This is not
              just a trip; it’s a chance to connect with the stories and
              teachings of the Ramayana in the beautiful land of Sri Lanka
            </h4>
          </div>
        </div>
        <div className={styles.whyJoinSection}>
          <div className={styles.whyJoinInnerSec}>
            <h1 className={styles.whyJoinHeading}>
              Why You Should Join This Yatra
            </h1>
            <img
              loading="lazy"
              src={whyJoinImg}
              alt=""
              className={styles.whyJoinImg}
            />
            <h4 className={styles.whyJoinDesc}>
              Experience the Ramayana Visiting sacred places tied to the
              Ramayana allows you to walk where Lord Rama, Sita, and Hanuman
              walked. Each location is filled with stories that bring the epic
              to life. You’ll feel a deeper connection to your faith and the
              values of love, duty, and devotion.
            </h4>
          </div>
        </div>
        <div className={styles.exploreLocationSection}>
          <h1 className={styles.exploreHeading}>Explore amazing locations</h1>
          <div className={styles.exploreImagesRow}>
            <div className={styles.exploreImageItem}>
              <img
                loading="lazy"
                src={explore1}
                alt=""
                className={styles.exploreImage}
              />
              <h3 className={styles.exploreItemText}>Chilav</h3>
            </div>
            <div className={styles.exploreImageItem}>
              <img
                loading="lazy"
                src={explore2}
                alt=""
                className={styles.exploreImage}
              />
              <h3 className={styles.exploreItemText}>Anuradhapura</h3>
            </div>
            <div className={styles.exploreImageItem}>
              <img
                loading="lazy"
                src={explore3}
                alt=""
                className={styles.exploreImage}
              />
              <h3 className={styles.exploreItemText}>Trincomalee</h3>
            </div>
          </div>
          <div className={styles.exploreImagesRow}>
            <div className={styles.exploreImageItem}>
              <img
                loading="lazy"
                src={explore4}
                alt=""
                className={styles.exploreImage}
              />
              <h3 className={styles.exploreItemText}>Kandy</h3>
            </div>
            <div className={styles.exploreImageItem}>
              <img
                loading="lazy"
                src={explore5}
                alt=""
                className={styles.exploreImage}
              />
              <h3 className={styles.exploreItemText}>Dambulla Cave Temple</h3>
            </div>
            <div className={styles.exploreImageItem}>
              <img
                loading="lazy"
                src={explore6}
                alt=""
                className={styles.exploreImage}
              />
              <h3 className={styles.exploreItemText}>
                Nagadweep Shakti Peetham
              </h3>
            </div>
          </div>
          <div className={styles.exploreImagesRow}>
            <div className={styles.exploreImageItem}>
              <img
                loading="lazy"
                src={explore7}
                alt=""
                className={styles.exploreImage}
              />
              <h3 className={styles.exploreItemText}>Nawara Eliya</h3>
            </div>
            <div className={styles.exploreImageItem}>
              <img
                loading="lazy"
                src={explore8}
                alt=""
                className={styles.exploreImage}
              />
              <h3 className={styles.exploreItemText}>Kataragama</h3>
            </div>
            <div className={styles.exploreImageItem}>
              <img
                loading="lazy"
                src={explore9}
                alt=""
                className={styles.exploreImage}
              />
              <h3 className={styles.exploreItemText}>Ussangoda</h3>
            </div>
          </div>
          <div className={styles.exploreImagesRow}>
            <div className={styles.exploreImageItem}>
              <img
                loading="lazy"
                src={explore10}
                alt=""
                className={styles.exploreImage}
              />
              <h3 className={styles.exploreItemText}>Rumssala</h3>
            </div>
            <div className={styles.exploreImageItem}>
              <img
                loading="lazy"
                src={explore11}
                alt=""
                className={styles.exploreImage}
              />
              <h3 className={styles.exploreItemText}>Colomba</h3>
            </div>
          </div>
        </div>
        <div className={styles.comfortCareSection}>
          <h1 className={styles.comfortCareHeading}>Enjoy Comfort and Care</h1>
          <div className={styles.comfortCareImages}>
            <div className={styles.comfortCareItem}>
              <img loading="lazy" src={comfort1} alt="" />
              <h4 className={styles.comfortCareText}>Air Travel</h4>
            </div>
            <div className={styles.comfortCareItem}>
              <img loading="lazy" src={comfort2} alt="" />
              <h4 className={styles.comfortCareText}>3- Star Accommodation</h4>
            </div>
            <div className={styles.comfortCareItem}>
              <img loading="lazy" src={comfort3} alt="" />
              <h4 className={styles.comfortCareText}>Satvik Meal</h4>
            </div>
            <div className={styles.comfortCareItem}>
              <img loading="lazy" src={comfort4} alt="" />
              <h4 className={styles.comfortCareText}>Experienced Guides</h4>
            </div>
          </div>
          <div className="d-flex justify-content-center">
            <div className={styles.comfortCareCard}>
              <div className={styles.comfortCardHead}>
                <h1 className={styles.cardHeading}>Limited Spots</h1>
              </div>
              <div className={styles.comfortCardTail}>
                <p>
                  This unique journey is available for the{" "}
                  <strong>first 30 people only</strong>
                  <br />
                  (first come, first serve).
                </p>
                <h1>Don’t miss out!</h1>
              </div>
            </div>
          </div>
          <div className={styles.comfortCardBottom}>
            <div className={styles.comfortPhone}>
              <img loading="lazy" src={Phone} alt="phone" />
              <h3>
                For More Information Contact us at <strong>9700562621</strong>{" "}
                for any questions
              </h3>
            </div>
            <h2>Yatra Fee</h2>
            <h2>
              Rs.42,999/- <span>only</span>
            </h2>
            <h4>(Airfare not Included)</h4>
            <NavLink
              to="https://rzp.io/rzp/G3pl2SC"
              style={{ width: "fit-content", textDecoration: "none" }}
            >
              <span className={styles.textSpan}>Register Now</span>
            </NavLink>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default SriLanka;

import React, { useState, useEffect, useRef } from "react";
import style from "./TextContent.module.css";

// Import your images
import image1 from "../Hero/assets/Deity Worship.jpg";
import image2 from "../Hero/assets/Sadhu Bhojana Seva.jpg";
import image3 from "../Hero/assets/Anna_Dan Seva 1200x350 px.jpg";
import image4 from "../Hero/assets/Gauseva 1200x350 px.jpg";
import Header from "../../../Components/Header/Header";

const TextContent = () => {
  const images = [image1, image2 , image3, image4];
  const infiniteImages = [...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images, ...images]; // duplicate for infinite loop
  const [current, setCurrent] = useState(0);
  const innerRef = useRef(null);

  // auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => prev + 1);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // reset when reaching end
  useEffect(() => {
    if (current === infiniteImages.length - 1) {
      innerRef.current.style.transition = "none";
      setCurrent(0);
      requestAnimationFrame(() => {
        innerRef.current.style.transition = "transform 0.8s ease-in-out";
      });
    }
  }, [current, infiniteImages.length]);


  return (<>

    <Header />
    <div className={style.TextContent}>
      <div className={style.carouselWrapper}>
        <h1 className={style.mainHeading}>
          Pitru Paksha Seva 2025 | ISKCON Vijayawada
        </h1>
        <h2 className={style.FHheading}>
          – Offer Shraddha Seva to your ancestors and Receive the boundless mercy
          of Lord Krishna
        </h2>
        <div
          ref={innerRef}
          className={style.carouselInner}
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {infiniteImages.map((img, i) => (
            <div className={style.slide} key={i}>
              <img
                src={img}
                alt={`carousel-${i}`}
                className={style.carouselImg}
              />
            </div>
          ))}
        </div>
      </div>


      <p className={style.patagContent}>
        <b>Pitru Paksha</b> is a sacred sixteen-day period in the Vedic calendar,
        dedicated to remembering and honouring our departed ancestors. During
        this time, devotees perform <b>Shraddha Seva</b> and offer charity to
        bring peace to the souls of their forefathers. The scriptures explain
        that such offerings help ancestors progress to higher destinations and
        shower blessings of <b>health, prosperity, and harmony</b> upon their
        families.
        <br />
        <br />
        At <b>ISKCON Vijayawada</b>, we are providing devotees the opportunity
        to perform special Sevas during Pitru Paksha. These sevas, when
        performed with devotion, not only benefit your ancestors but also please{" "}
        <b>Sri Sri Radha Shyam Sundar</b>.
      </p>

      <h2 className={style.FHheading}>Why Offer Seva During Pitru Paksha?</h2>
      <ul className={style.bulletList}>
        <li>It uplifts the souls of departed ancestors.</li>
        <li>It brings health, peace, and prosperity to the family.</li>
        <li>
          It is recommended in the Vedic scriptures to perform charity,
          Annadana, and Gau Seva during this sacred period.
        </li>
        <li>
          By offering seva through ISKCON Vijayawada, you also receive the
          immense blessings of Sri Sri Radha Shyamsundar and Sri Jagannath
          Baladeva Subhadra.
        </li>
      </ul>

      <h2 className={style.FHheading}>Seva Opportunities</h2>
      <div className={style.sevaList}>
        <div className={style.sevaItem}>
          <h3 className={style.sevaHeading}>1. Sadhu Bhojana Seva</h3>
          <p className={style.sevaText}>
            Feeding Vaishnavas, sadhus, and devotees with sanctified prasadam is
            considered one of the greatest forms of charity in the scriptures.
            By sponsoring Sadhu Bhojana Seva during Pitru Paksha, you not only
            honour your ancestors but also invite divine blessings of spiritual
            progress, peace, and prosperity for your family.
          </p>
        </div>
        <div className={style.separator}></div>

        <div className={style.sevaItem}>
          <h3 className={style.sevaHeading}>2. Gau Poshana Seva</h3>
          <p className={style.sevaText}>
            The cow (Gomata) holds a very special place in Vedic culture and is
            most dear to Lord Krishna. Supporting Gau Seva ensures the care,
            protection, and feeding of cows at the temple goshala. Offering this
            seva during Pitru Paksha pleases both the Lord and your departed
            forefathers, bestowing eternal merit upon your family.
          </p>
        </div>
        <div className={style.separator}></div>

        <div className={style.sevaItem}>
          <h3 className={style.sevaHeading}>3. Annadana Seva</h3>
          <p className={style.sevaText}>
            Annadana – the offering of food – is described in the scriptures as
            the highest form of charity. By sponsoring Annadana Seva during
            Pitru Paksha, you help distribute sanctified food to devotees,
            guests, and the needy, bringing satisfaction to your ancestors and
            receiving the mercy of Lord Krishna in return.
          </p>
        </div>
      </div>



      {/* Carousel Section */}

    </div>
  </>

  );
};

export default TextContent;

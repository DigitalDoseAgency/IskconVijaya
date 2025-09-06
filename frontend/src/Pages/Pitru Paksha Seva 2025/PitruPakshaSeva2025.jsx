import React, { useEffect } from "react";
import Hero from "./Hero/Hero";
import Footer from "../../Components/Footer/Footer";
import TextContent from "./TextContent/TextContent";
import Form from "./Form/DonationForm";
import Qrcodes from "./QRCodes/Qrcodes.jsx";
import { Helmet } from "react-helmet-async";

const PitruPakshaSeva2025 = () => {
  const eventSchema = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "Pitru Paksha Seva 2025",
    startDate: "2025-09-07T06:00:00+05:30",
    endDate: "2025-09-21T18:00:00+05:30",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: "ISKCON Vijayawada Sri Sri Radha Syam Sundar Mandir",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "ISKCON Sri Jagannath Mandir, Skew Bridge, Ramalingeswara Nagar",
        addressLocality: "Vijayawada",
        addressRegion: "Andhra Pradesh",
        postalCode: "520013",
        addressCountry: "IN",
      },
    },
    organizer: {
      "@type": "Organization",
      name: "ISKCON Vijayawada",
      url: "https://www.iskconvijayawada.org/",
    },
    description:
      "Join ISKCON Vijayawada for Pitru Paksha Seva 2025 from September 7–21. Perform Shraddha, Tarpan, Pind Daan, Annadaan and Cow Seva to honor ancestors, seek blessings, and bring peace, prosperity, and harmony.",
    image: [
      "https://www.iskconvijayawada.org/static/media/Anna_Dan%20Seva%201200x350%20px.81740348f8973cda22f7.jpg",
      "https://www.iskconvijayawada.org/static/media/Gauseva%201200x350%20px.685007983a6a8445f2c2.jpg",
      "https://www.iskconvijayawada.org/static/media/Sadhu%20Bhojana%20Seva.d7b61faad4f32eeb0db5.jpg",
    ],
    offers: {
      "@type": "Offer",
      url: "https://www.iskconvijayawada.org/pitruPakshaSeva2025",
      availability: "https://schema.org/InStock",
      price: "0",
      priceCurrency: "INR",
    },
    performer: {
      "@type": "Organization",
      name: "ISKCON Vijayawada",
    },
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      <Helmet>
        <title>
          Pitru Paksha Seva 2025 | ISKCON Vijayawada | Shraddha, Tarpan &
          Annadaan
        </title>
        <meta
          name="description"
          content="Join ISKCON Vijayawada for Pitru Paksha Seva 2025 from September 7–21. Perform Shraddha, Tarpan, Pind Daan, Annadaan and Cow Seva to honor your ancestors, seek blessings, and bring peace, prosperity, and harmony to your family."
        />
        <meta
          name="keywords"
          content="Pitru Paksha 2025, Pitru Paksha Seva, ISKCON Vijayawada Pitru Paksha, Shraddha rituals, Tarpan puja, Pind Daan, Annadaan seva, Cow Seva, Sarva Pitri Amavasya, Mahalaya Amavasya 2025, ancestral offerings, moksha, peace and prosperity, Hindu rituals Vijayawada"
        />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="ISKCON Vijayawada" />

        <meta
          property="og:title"
          content="Pitru Paksha Seva 2025 | ISKCON Vijayawada | Shraddha, Tarpan & Annadaan"
        />
        <meta
          property="og:description"
          content="Join ISKCON Vijayawada for Pitru Paksha Seva 2025 from September 7–21. Perform Shraddha, Tarpan, Pind Daan, Annadaan and Cow Seva to honor your ancestors, seek blessings, and bring peace, prosperity, and harmony to your family."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://www.iskconvijayawada.org/pitruPakshaSeva2025"
        />
        <meta
          property="og:image"
          content="https://www.iskconvijayawada.org/static/media/Anna_Dan%20Seva%201200x350%20px.81740348f8973cda22f7.jpg"
        />

        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Pitru Paksha Seva 2025 | ISKCON Vijayawada | Shraddha, Tarpan & Annadaan"
        />
        <meta
          name="twitter:description"
          content="Join ISKCON Vijayawada for Pitru Paksha Seva 2025 from September 7–21. Perform Shraddha, Tarpan, Pind Daan, Annadaan and Cow Seva to honor your ancestors, seek blessings, and bring peace, prosperity, and harmony to your family."
        />
        <meta
          name="twitter:image"
          content="https://www.iskconvijayawada.org/static/media/Gauseva%201200x350%20px.685007983a6a8445f2c2.jpg"
        />

        <link
          rel="canonical"
          href="https://www.iskconvijayawada.org/pitruPakshaSeva2025"
        />

        <script type="application/ld+json">
          {JSON.stringify(eventSchema)}
        </script>
      </Helmet>

      {/* <Hero /> */}
      <TextContent />
      <Form />
      <Qrcodes />
      <Footer />
    </div>
  );
};

export default PitruPakshaSeva2025;

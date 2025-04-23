"use client";
import { useState, useRef, useEffect } from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import bannerImg from "./assets/bgImage.webp"; // Adjust the import path
import { Helmet } from "react-helmet";

export default function BhaktiStepsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const [formData, setFormData] = useState({
    passportName: "",
    spiritualName: "",
    spiritualMaster: "",
    connectedWith: "",
    contactNumber: "",
    committedRounds: "",
    genderLanguageLocation: "",
  });

  const [errors, setErrors] = useState({
    contactNumber: "",
  });

  const validateContactNumber = (number) => {
    // Basic validation - check if it's a number and has at least 10 digits
    const phoneRegex = /^[0-9]{10,}$/; // Adjust this regex based on your requirements
    return phoneRegex.test(number);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Validate contact number on change
    if (name === "contactNumber") {
      setErrors({
        ...errors,
        contactNumber: validateContactNumber(value)
          ? ""
          : "Please enter a valid phone number (at least 10 digits)",
      });
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate contact number before submission
    if (!validateContactNumber(formData.contactNumber)) {
      setErrors({
        ...errors,
        contactNumber: "Please enter a valid phone number (at least 10 digits)",
      });
      return;
    }

    try {
      // Convert formData to URL-encoded string
      const formBody = new URLSearchParams(formData).toString();

      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbxaAFVoUBhtVQ0SYYOkF06xlFMcn6TDA54we0xj0-bQ0C-au_6ZyQ-bC6lmhKN_42K2/exec",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: formBody,
        }
      );

      const result = await response.text();
      console.log("Server response:", result);

      if (response.ok) {
        alert("Form submitted successfully!");
        setFormData({
          passportName: "",
          spiritualName: "",
          spiritualMaster: "",
          connectedWith: "",
          contactNumber: "",
          committedRounds: "",
          genderLanguageLocation: "",
        });

        // Optional: Refresh the page to see the new entry
        window.location.reload();
      } else {
        throw new Error(result);
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert(`Error: ${error.message}`);
    }
  };
  const bannerContainerRef = useRef(null);
  const bannerRef = useRef(null);
  const contentRef = useRef(null);
  useEffect(() => {
    const handleScroll = () => {
      if (
        bannerContainerRef.current &&
        bannerRef.current &&
        contentRef.current
      ) {
        const scrollPosition = window.scrollY;
        const bannerHeight = bannerContainerRef.current.offsetHeight;

        // Only apply effects when banner is in view
        if (scrollPosition < bannerHeight) {
          // Parallax effect for background
          bannerRef.current.style.transform = `translateY(${
            scrollPosition * 0.5
          }px)`;

          // 3D effect for content
          const progress = Math.min(scrollPosition / bannerHeight, 1);
          contentRef.current.style.transform = `
            perspective(1000px) 
            translateZ(${progress * 50}px)
          `;
          contentRef.current.style.opacity = `${1 - progress * 0.3}`;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <Helmet>
        <title>
          Steps to Bhakti – Begin Your Journey in Krishna Consciousness
        </title>
        <meta
          name="description"
          content="Learn the essential steps to bhakti with ISKCON Vijayawada—start your journey in Krishna consciousness through chanting, seva, and spiritual learning."
        />
        <meta
          name="keywords"
          content="Steps to Bhakti, Krishna consciousness guide, bhakti yoga basics, how to start devotion ISKCON"
        />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="ISKCON Vijayawada" />
        <meta
          property="og:title"
          content="Steps to Bhakti – Begin Your Journey in Krishna Consciousness"
        />
        <meta
          property="og:description"
          content="Learn the essential steps to bhakti with ISKCON Vijayawada—start your journey in Krishna consciousness through chanting, seva, and spiritual learning."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://www.iskconvijayawada.org/StepsToBhakti"
        />
        <meta
          property="og:image"
          content="https://www.iskconvijayawada.org/static/media/logo.467e4780dde7b11ae4cf.png"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Steps to Bhakti – Begin Your Journey in Krishna Consciousness"
        />
        <meta
          name="twitter:description"
          content="Learn the essential steps to bhakti with ISKCON Vijayawada—start your journey in Krishna consciousness through chanting, seva, and spiritual learning."
        />
        <meta
          name="twitter:image"
          content="https://www.iskconvijayawada.org/static/media/logo.467e4780dde7b11ae4cf.png"
        />
      </Helmet>

      <Header />
      <div className="min-h-screen flex flex-col">
        <div
          ref={bannerContainerRef}
          className="relative  overflow-hidden h-[40vh] md:h-[50vh] "
        >
          {/* Banner image with parallax */}
          <div
            ref={bannerRef}
            className="absolute inset-0 bg-cover bg-center transition-transform duration-300 ease-out"
            style={{
              backgroundImage: `url(${bannerImg})`,
              willChange: "transform",
            }}
          ></div>

          {/* Dark overlay for dimming effect */}
          <div className="absolute inset-0 bg-black opacity-30"></div>

          {/* Content with 3D effect - Improved centering */}
          <div
            ref={contentRef}
            className="absolute top-0 left-0 w-full h-full flex flex-col justify-center items-center text-center px-4"
            style={{
              willChange: "transform, opacity",
              transformStyle: "preserve-3d",
            }}
          >
            <div className="relative z-10 w-full max-w-4xl mx-auto">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-3 sm:mb-4">
                Bhakti Steps
              </h1>
              <p className="text-lg sm:text-xl md:text-2xl text-white">
                Come closer to Krishna, one step at a time
              </p>
            </div>
          </div>
        </div>
        {/* Main Content */}
        <main className="container mx-auto px-4 py-12">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left Content */}
            <div className="lg:w-2/3">
              <p className="mb-4">
                For the ease of devotees, the summary of this page is available
                in downloadable form -{" "}
                <a href="#" className="text-rose-600 hover:underline">
                  Bhakti Steps Requirements
                </a>
              </p>
              <p className="mb-8">
                The recommended books can be purchased from ISKCON Vijaywada
                Gift Shop or online from{" "}
                <a
                  href="https://GoGita.in"
                  className="text-rose-600 hover:underline"
                >
                  GoGita.in
                </a>
              </p>

              {/* SHRADDHAVAN Section */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-red border-b-2 border-red-700 pb-2 mb-4">
                  SHRADDHAVAN
                </h2>
                <p className="mb-4">
                  Downloadable version of{" "}
                  <a href="#" className="text-rose-600 hover:underline">
                    questionnaire
                  </a>{" "}
                  and{" "}
                  <a href="#" className="text-rose-600 hover:underline">
                    reading material
                  </a>
                </p>

                {/* Table */}
                <div className="border border-gray-300 rounded-md overflow-hidden mb-8">
                  <table className="w-full border-collapse border-t border-l border-r border-gray-300">
                    <tbody>
                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Chanting- min
                          <br />
                          Rounds
                        </td>
                        <td className="py-3 pl-4">1</td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Reading (Refer <br />
                          <a href="#" className="text-rose-500 hover:underline">
                            reading material
                          </a>{" "}
                          for
                          <br />
                          these topics)
                        </td>
                        <td className="py-3 pl-4">
                          <p className="mb-2">
                            Pancha tattva mantra (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p>
                            Prabhupada pranam mantra (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p className="mb-2">
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              Sikshastakam
                            </a>
                          </p>
                          <p className="mb-2">
                            Ten offenses to be avoided (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p className="mb-2">
                            Prayers for offering Bhoga (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p>
                            Prasadam honoring mantra (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                        </td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Hearing
                        </td>
                        <td className="py-3 pl-4">
                          <p className="mb-2">Recommended- SP's BG classes</p>
                          <p>
                            (BG Chapter 1 -{" "}
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                        </td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Rules and Regulation
                        </td>
                        <td className="py-3 pl-4">
                          <p className="mb-2">
                            * I will read the teachings of Lord Krishna as given
                            in the books of Srila Prabhupada.
                          </p>
                          <p>
                            * I will be an active devotee in the temple's
                            congregation, that is, I will visit the temple as
                            often as possible participate and associate with
                            Krishna Conscious programs & festivals in the
                            IBC/temple.
                          </p>
                        </td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Writing Shiksha
                          <br />
                          Paper
                        </td>
                        <td className="py-3 pl-4">
                          <p>An open book test</p>
                          <p>
                            (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              questionnaire
                            </a>
                            )
                          </p>
                        </td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Training- Attend
                          <br />
                          Seminar
                        </td>
                        <td className="py-3 pl-4">No</td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Interview
                        </td>
                        <td className="py-3 pl-4">No</td>
                      </tr>
                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Service at IBC/Temple
                        </td>
                        <td className="py-3 pl-4">Recommended</td>
                      </tr>
                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Mentor/Guide
                        </td>
                        <td className="py-3 pl-4">Recommended</td>
                      </tr>
                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Attending Bv
                        </td>
                        <td className="py-3 pl-4">Recommended</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Krishna Sevaka Section */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-red border-b-2 border-red-700 pb-2 mb-4">
                  Krishna Sevaka
                </h2>
                <p className="mb-4">
                  Downloadable version of{" "}
                  <a href="#" className="text-rose-600 hover:underline">
                    questionnaire
                  </a>
                </p>

                {/* Table */}
                <div className="border border-gray-300 rounded-md overflow-hidden mb-8">
                  <table className="w-full border-collapse border-t border-l border-r border-gray-300">
                    <tbody>
                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Chanting- min
                          <br />
                          Rounds
                        </td>
                        <td className="py-3 pl-4">4</td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Reading
                        </td>
                        <td className="py-3 pl-4">
                          <p className="mb-2">
                            Pancha tattva mantra (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p>
                            Prabhupada pranam mantra (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p className="mb-2">
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              Sikshastakam
                            </a>
                          </p>
                          <p className="mb-2">
                            Ten offenses to be avoided (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p className="mb-2">
                            Prayers for offering Bhoga (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p>
                            Prasadam honoring mantra (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p className="mb-2">
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              Beyond Birth & Death
                            </a>
                          </p>
                          <p className="mb-2">
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              Science of Self Realization
                            </a>
                            <span className="pl-2">chapter 1</span>
                          </p>
                          <p className="mb-2">
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              Bhagavat Gita As It Is{" "}
                            </a>
                            <span className="pl-2">
                              Introduction & Chapter 1
                            </span>
                          </p>
                        </td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Hearing
                        </td>
                        <td className="py-3 pl-4">
                          <p className="mb-2">Recommended- SP's BG classes</p>
                          <p>
                            (BG Chapter 1 -{" "}
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                        </td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Rules and Regulation
                        </td>
                        <td className="py-3 pl-4">
                          <p className="mb-2">
                            * I will read the teachings of Lord Krishna as given
                            in the books of Srila Prabhupada.
                          </p>
                          <p>
                            * I will be an active devotee in the temple's
                            congregation, that is, I will visit the temple as
                            often as possible participate and associate with
                            Krishna Conscious programs & festivals in the
                            IBC/temple.
                          </p>

                          <p>
                            * Refraining from non-vegetarian food (meat, fish
                            and eggs ) and try to lead a moral life.
                          </p>
                          <p>
                            * I will be dedicated to personal improvement in
                            devotional practice and purity, by gradually
                            applying the teachings of Srila Prabhupada under the
                            guidance of his representatives.
                          </p>
                          <p>
                            * I will accept that Lord Krishna is the Supreme
                            Personality of Godhead.
                          </p>
                        </td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Writing Shiksha
                          <br />
                          Paper
                        </td>
                        <td className="py-3 pl-4">
                          <p>An open book test</p>
                          <p>
                            (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              questionnaire
                            </a>
                            )
                          </p>
                        </td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Training- Attend
                          <br />
                          Seminar
                        </td>
                        <td className="py-3 pl-4">No</td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Interview
                        </td>
                        <td className="py-3 pl-4">No</td>
                      </tr>
                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Service at IBC/Temple
                        </td>
                        <td className="py-3 pl-4">Recommended</td>
                      </tr>
                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Mentor/Guide
                        </td>
                        <td className="py-3 pl-4">Recommended</td>
                      </tr>
                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Attending Bv
                        </td>
                        <td className="py-3 pl-4">Recommended</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              {/* Krishna Sadhaka */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-red border-b-2 border-red-700 pb-2 mb-4">
                  Krishna Sadhaka
                </h2>
                <p className="mb-4">
                  Downloadable version of{" "}
                  <a href="#" className="text-rose-600 hover:underline">
                    questionnaire
                  </a>{" "}
                  and{" "}
                  <a href="#" className="text-rose-600 hover:underline">
                    reading material
                  </a>
                </p>

                <div className="border border-gray-300 rounded-md overflow-hidden mb-8">
                  <table className="w-full border-collapse border-t border-l border-r border-gray-300">
                    <tbody>
                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Chanting- min
                          <br />
                          Rounds
                        </td>
                        <td className="py-3 pl-4">8 to 12</td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Reading (Refer <br />
                          <a href="#" className="text-rose-500 hover:underline">
                            reading material
                          </a>{" "}
                          for
                          <br />
                          these topics)
                        </td>
                        <td className="py-3 pl-4">
                          <p className="mb-2">
                            Pancha tattva mantra (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p>
                            Prabhupada pranam mantra (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p className="mb-2">
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              Sikshastakam
                            </a>
                          </p>
                          <p className="mb-2">
                            Ten offenses to be avoided (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p className="mb-2">
                            Prayers for offering Bhoga (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p>
                            Prasadam honoring mantra (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p className="mb-2">
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              Beyond Birth & Death
                            </a>
                          </p>
                          <p className="mb-2">
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              Science of Self Realization
                            </a>
                            <span className="pl-2">chapter 1 - 3</span>
                          </p>
                          <p className="mb-2">
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              Bhagavat Gita As It Is{" "}
                            </a>
                            <span className="pl-2">chapter 1 - 3</span>
                          </p>
                          <p className="mb-2">
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              Raja vidya
                            </a>
                          </p>
                          <p className="mb-2">Matchless Gift</p>

                          <p className="mb-2">
                            recommended
                            <a
                              href=""
                              className="text-rose-500 hover:underline mx-1"
                            >
                              Krishna{" "}
                            </a>
                            book
                          </p>
                        </td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Hearing
                        </td>
                        <td className="py-3 pl-4">
                          <p className="mb-2">Must- SP’s BG classes</p>

                          <a href="#" className="text-rose-500 hover:underline">
                            <p>BG Chapter 2-6 (click here)</p>
                          </a>
                        </td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Rules and Regulation
                        </td>
                        <td className="py-3 pl-4">
                          <p className="mb-2">
                            Refraining from non-vegetarian food (meat, fish and
                            eggs ) and try to lead a moral life.
                          </p>
                          <p className="mb-2">
                            * I will be dedicated to personal improvement in
                            devotional practice and purity, by gradually
                            applying the teachings of Srila Prabhupada under the
                            guidance of his representatives.
                          </p>
                          <p className="mb-2">
                            * I will accept that Lord Krishna is the Supreme
                            Personality of Godhead.{" "}
                          </p>
                          <p className="mb-2">
                            * I will lead a pure holy life by avoiding
                            intoxication ( alcoholic drinks ), meat-eating,
                            gambling and extramarital sex.{" "}
                          </p>
                          <p className="mb-2">
                            * I will study the books of Srila Prabhupada and
                            attend the classes in ISKCON as often as possible (
                            atleast the Sunday evening Bhagavad-gita class every
                            week).
                          </p>
                          <p className="mb-2">
                            * I will worship Lord Krishna as far as practical at
                            home, by setting up an altar, offering arati and
                            foodstuffs, worshipping the sacred tulasi plant and
                            following basic sadhana like rising early in the
                            morning.
                          </p>
                          <p className="mb-2">
                            * I will observe fasting on the Ekadashi and
                            festival days as indicated in the Vaishnava
                            Calendar.Bhoga Offering Procedure
                          </p>
                          <a href="" className="mb-2 text-rose-500">
                            (Click Here)
                          </a>
                        </td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Writing Shiksha
                          <br />
                          Paper
                        </td>
                        <td className="py-3 pl-4">
                          <p>An open book test</p>
                          <p>
                            (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              questionnaire
                            </a>
                            )
                          </p>
                        </td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Training- Attend
                          <br />
                          Seminar
                        </td>
                        <td className="py-3 pl-4">No</td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Interview
                        </td>
                        <td className="py-3 pl-4">No</td>
                      </tr>
                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Service at IBC/Temple
                        </td>
                        <td className="py-3 pl-4">
                          Must have min one weekly service at IBC/temple
                        </td>
                      </tr>
                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Mentor/Guide
                        </td>
                        <td className="py-3 pl-4">Must have</td>
                      </tr>
                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Attending Bv
                        </td>
                        <td className="py-3 pl-4">Must attend weekly BV</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              {/* Krishna Upasaka
               */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-red border-b-2 border-red-700 pb-2 mb-4">
                  Krishna Upasaka
                </h2>
                <p className="mb-4">
                  Downloadable version of{" "}
                  <a href="#" className="text-rose-600 hover:underline">
                    questionnaire
                  </a>{" "}
                </p>

                <div className="border border-gray-300 rounded-md overflow-hidden mb-8">
                  <table className="w-full border-collapse border-t border-l border-r border-gray-300">
                    <tbody>
                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Chanting- min
                          <br />
                          Rounds
                        </td>
                        <td className="py-3 pl-4">12 to 16</td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Reading
                        </td>
                        <td className="py-3 pl-4">
                          <p className="mb-2">
                            Pancha tattva mantra (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p>
                            Prabhupada pranam mantra (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p className="mb-2">
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              Sikshastakam
                            </a>
                          </p>
                          <p className="mb-2">
                            Ten offenses to be avoided (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p className="mb-2">
                            Prayers for offering Bhoga (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p>
                            Prasadam honoring mantra (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p className="mb-2">
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              Beyond Birth & Death
                            </a>
                          </p>
                          <p className="mb-2">
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              Science of Self Realization
                            </a>
                            <span className="pl-2">chapter 1 - 5</span>
                          </p>
                          <p className="mb-2">
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              Bhagavat Gita As It Is{" "}
                            </a>
                            <span className="pl-2">
                              Introduction & chapter 1 - 3
                            </span>
                          </p>
                          <p className="mb-2">
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              Raja vidya
                            </a>
                          </p>
                          <p className="mb-2">Matchless Gift</p>

                          <p className="mb-2">
                            recommended
                            <a
                              href=""
                              className="text-rose-500 hover:underline mx-1"
                            >
                              Krishna{" "}
                            </a>
                            book
                          </p>
                        </td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Hearing
                        </td>
                        <td className="py-3 pl-4">
                          <p className="mb-2">Must- SP’s BG classes</p>

                          <a href="#" className="text-rose-500 hover:underline">
                            <p>BG Chapter 7-12 Chapters (click here)</p>
                          </a>
                        </td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Rules and Regulation
                        </td>
                        <td className="py-3 pl-4">
                          <p className="mb-2">
                            * I will be an active devotee in the temple’s
                            congregation, that is, I will visit the temple as
                            often as possible participate and associate with
                            Krishna Conscious programs in the IBC/temple.
                          </p>
                          <p className="mb-2">
                            * Refraining from non-vegetarian food (meat, fish
                            and eggs ) and try to lead a moral life.
                          </p>
                          <p className="mb-2">
                            * I will be dedicated to personal improvement in
                            devotional practice and purity, by gradually
                            applying the teachings of Srila Prabhupada under the
                            guidance of his representatives.{" "}
                          </p>
                          <p className="mb-2">
                            * I will accept that Lord Krishna is the Supreme
                            Personality of Godhead.{" "}
                          </p>
                          <p className="mb-2">
                            * I will lead a pure holy life by avoiding
                            intoxication ( alcoholic drinks ), meat-eating,
                            gambling and extramarital sex.
                          </p>
                          <p className="mb-2">
                            * I will study the books of Srila Prabhupada and
                            attend the classes in ISKCON as often as possible (
                            atleast Sunday Bhagavatam or Bhagavad-gita every
                            week).
                          </p>
                          <p className="mb-2">
                            * I will worship Lord Krishna as far as practical at
                            home, by setting up an altar, offering arati and
                            foodstuffs, worshipping the sacred tulasi plant and
                            following basic sadhana like rising early in the
                            morning.
                          </p>
                          <p className="mb-2">
                            * I will observe fasting on the Ekadashi and
                            festival days as indicated in the Vaishnava
                            Calendar.
                          </p>
                          <p className="mb-2">
                            * I will accept the acharyas in the Gaudiya
                            Parampara
                          </p>
                          <p className="mb-2">
                            * I will fast for the appearance and disappearance
                            of the previous acharyas & Lord as given in the
                            Vaishnava Calendar.{" "}
                          </p>
                        </td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Writing Shiksha
                          <br />
                          Paper
                        </td>
                        <td className="py-3 pl-4">
                          <p>A closed book at Sector level</p>
                          <p>
                            (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              questionnaire
                            </a>
                            )
                          </p>
                        </td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Training- Attend
                          <br />
                          Seminar
                        </td>
                        <td className="py-3 pl-4">Basic Vaishnava Etiquette</td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Interview
                        </td>
                        <td className="py-3 pl-4">Yes,BV</td>
                      </tr>
                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Service at IBC/Temple
                        </td>
                        <td className="py-3 pl-4">
                          Must have min one weekly service at IBC/temple
                        </td>
                      </tr>
                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Mentor/Guide
                        </td>
                        <td className="py-3 pl-4">Must have</td>
                      </tr>
                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Attending Bv
                        </td>
                        <td className="py-3 pl-4">Must attend weekly BV</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Srila Prabhupada Ashraya
               */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-red border-b-2 border-red-700 pb-2 mb-4">
                  Srila Prabhupada Ashraya{" "}
                </h2>
                <p className="mb-4">
                  Downloadable version of{" "}
                  <a href="#" className="text-rose-600 hover:underline">
                    Questionnaire
                  </a>{" "}
                </p>

                <div className="border border-gray-300 rounded-md overflow-hidden mb-8">
                  <table className="w-full border-collapse border-t border-l border-r border-gray-300">
                    <tbody>
                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Chanting- min
                          <br />
                          Rounds
                        </td>
                        <td className="py-3 pl-4">16</td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Reading
                        </td>
                        <td className="py-3 pl-4">
                          <p className="mb-2">
                            Pancha tattva mantra (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p>
                            Prabhupada pranam mantra (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p className="mb-2">
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              Sikshastakam
                            </a>
                          </p>
                          <p className="mb-2">
                            Ten offenses to be avoided (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p className="mb-2">
                            Prayers for offering Bhoga (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p>
                            Prasadam honoring mantra (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p className="mb-2">
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              Beyond Birth & Death
                            </a>
                          </p>
                          <p className="mb-2">
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              Science of Self Realization
                            </a>
                            <span className="pl-2">chapter 1 - 8</span>
                          </p>
                          <p className="mb-2">
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              Bhagavat Gita As It Is{" "}
                            </a>
                            <span className="pl-2">
                              Introduction & Chapter 1 – 18
                            </span>
                          </p>
                          <p className="mb-2">
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              Raja vidya
                            </a>
                          </p>
                          <p className="mb-2">Matchless Gift</p>

                          <p className="mb-2">
                            recommended
                            <a
                              href=""
                              className="text-rose-500 hover:underline mx-1"
                            >
                              Krishna{" "}
                            </a>
                            book
                          </p>
                          <p>
                            Srila Prabhupada book (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              Your ever well wisher{" "}
                            </a>
                            )
                          </p>
                          <p className="mb-2">
                            Should have taken Srila Prabhupada Asraya
                          </p>
                          <p className="mb-2">
                            Bhagavat Gita As It Is
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              {" "}
                              (Twice)
                            </a>
                          </p>

                          <p className="mb-2">
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              Teachings of Lord Caitanya (Chapter 17)
                            </a>
                          </p>
                          <p className="mb-2"></p>
                          <a href="#" className="text-rose-500 hover:underline">
                            Optional- Scriptural Evidence that Lord Chaitanya is
                            Lord Krishna Himself{" "}
                          </a>
                        </td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Hearing
                        </td>
                        <td className="py-3 pl-4">
                          <p className="mb-2">
                            Must- SP’s BG classes. Optional – SP’s SB Classes
                          </p>

                          <a href="#" className="text-rose-500 hover:underline">
                            <p>
                              (SB Canto 1 – click here)(BG 13-18 chapters –
                              click here)
                            </p>
                          </a>
                        </td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Rules and Regulation
                        </td>
                        <td className="py-3 pl-4">
                          <p className="mb-2">
                            * I will be an active devotee in the temple’s
                            congregation, that is, I will visit the temple as
                            often as possible participate and associate with
                            Krishna Conscious programs in the IBC/temple.
                          </p>
                          <p className="mb-2">
                            Refraining from non-vegetarian food (meat, fish and
                            eggs ) and try to lead a moral life.
                          </p>
                          <p className="mb-2">
                            * I will be dedicated to personal improvement in
                            devotional practice and purity, by gradually
                            applying the teachings of Srila Prabhupada under the
                            guidance of his representatives.
                          </p>
                          <p className="mb-2">
                            * I will accept that Lord Krishna is the Supreme
                            Personality of Godhead.{" "}
                          </p>
                          <p className="mb-2">
                            * I will lead a pure holy life by avoiding
                            intoxication ( alcoholic drinks ), meat-eating,
                            gambling and extramarital sex.{" "}
                          </p>
                          <p className="mb-2">
                            * I will study the books of Srila Prabhupada and
                            attend the classes in ISKCON as often as possible (
                            atleast the Sunday evening Bhagavad-gita class every
                            week).
                          </p>
                          <p className="mb-2">
                            * I will worship Lord Krishna as far as practical at
                            home, by setting up an altar, offering arati and
                            foodstuffs, worshipping the sacred tulasi plant and
                            following basic sadhana like rising early in the
                            morning.
                          </p>
                          <p className="mb-2">
                            * I will observe fasting on the Ekadashi and
                            festival days as indicated in the Vaishnava Calendar
                          </p>
                          <p className="mb-2">
                            * I will accept the acharyas in the Gaudiya
                            Parampara
                          </p>

                          <p className="mb-2">
                            * I will fast for the appearance and disappearance
                            of the previous acharyas & Lord as given in the
                            Vaishnava Calendar.
                          </p>
                          <p className="mb-2">
                            * I will avoid intoxication including coffee & tea,
                            cinema, sports . I will also abstain from taking
                            onion and garlic{" "}
                          </p>
                          <p className="mb-2">
                            * I will be actively engaging in preaching
                            (according to my capacity) to others about Krishna
                            Consciousness.{" "}
                          </p>
                          <p className="mb-2">
                            * I will follow a strict sadhana programme at homeby
                            rising early in the morning and following a program
                            similar to the temple as far as possible.{" "}
                          </p>
                        </td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Writing Shiksha
                          <br />
                          Paper
                        </td>
                        <td className="py-3 pl-4">
                          <p>A closed book IBC level</p>
                          <p>
                            (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              questionnaire
                            </a>
                            )
                          </p>
                        </td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Training- Attend
                          <br />
                          Seminar
                        </td>
                        <td className="py-3 pl-4">SP Position Seminar</td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Interview
                        </td>
                        <td className="py-3 pl-4">Yes, IBC</td>
                      </tr>
                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Service at IBC/Temple
                        </td>
                        <td className="py-3 pl-4">
                          Must have min one weekly service at IBC/temple
                        </td>
                      </tr>
                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Mentor/Guide
                        </td>
                        <td className="py-3 pl-4">Must have</td>
                      </tr>
                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Attending Bv
                        </td>
                        <td className="py-3 pl-4">Recommend to lead BV</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Aspiration Assessment / Shelter*/}

              <div className="mb-8">
                <h2 className="text-2xl font-bold text-red border-b-2 border-red-700 pb-2 mb-4">
                  Aspiration Assessment / Shelter
                </h2>
                <p className="mb-4">
                  Downloadable version of{" "}
                  <a href="#" className="text-rose-600 hover:underline">
                    Assessment Form & Questionnaire
                  </a>{" "}
                </p>

                <div className="border border-gray-300 rounded-md overflow-hidden mb-8">
                  <table className="w-full border-collapse border-t border-l border-r border-gray-300">
                    <tbody>
                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Chanting- min
                          <br />
                          Rounds
                        </td>
                        <td className="py-3 pl-4">16</td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Reading
                        </td>
                        <td className="py-3 pl-4">
                          <p className="mb-2">
                            Pancha tattva mantra (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p>
                            Prabhupada pranam mantra (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p className="mb-2">
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              Sikshastakam
                            </a>
                          </p>
                          <p className="mb-2">
                            Ten offenses to be avoided (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p className="mb-2">
                            Prayers for offering Bhoga (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p>
                            Prasadam honoring mantra (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p className="mb-2">
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              Beyond Birth & Death
                            </a>
                          </p>
                          <p className="mb-2">
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              Science of Self Realization
                            </a>
                            <span className="pl-2">chapter 1 - 8</span>
                          </p>
                          <p className="mb-2">
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              Bhagavat Gita As It Is{" "}
                            </a>
                            <span className="pl-2">
                              Introduction & Chapter 1 – 18
                            </span>
                          </p>
                          <p className="mb-2">
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              Raja vidya
                            </a>
                          </p>
                          <p className="mb-2">Matchless Gift</p>

                          <p className="mb-2">
                            recommended
                            <a
                              href=""
                              className="text-rose-500 hover:underline mx-1"
                            >
                              Krishna{" "}
                            </a>
                            book
                          </p>
                          <p>
                            Srila Prabhupada book (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              Your ever well wisher{" "}
                            </a>
                            )
                          </p>
                          <p className="mb-2">
                            Should have taken Srila Prabhupada Asraya
                          </p>
                          <p className="mb-2">
                            Bhagavat Gita As It Is
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              {" "}
                              (Twice)
                            </a>
                          </p>
                          <p className="mb-2">
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              Nectar of Instruction
                            </a>
                          </p>
                          <p className="mb-2">
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              {" "}
                              Nectar of Devotion
                            </a>
                            (up to 19th Chapter)
                          </p>

                          <p className="mb-2">
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              Teachings of Lord Caitanya (Chapter 17)
                            </a>
                          </p>
                          <p className="mb-2">
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              Optional- Scriptural Evidence that Lord Chaitanya
                              is Lord Krishna Himself{" "}
                            </a>{" "}
                          </p>
                          <p className="mb-2">
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              {" "}
                              http://gbc.iskcon.org/harmonizing-iskcons-lines-of-authority/
                            </a>
                          </p>
                          <p className="mb-2">
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              {" "}
                              http://www.dandavats.com/wp-content/uploads/GBCresolutions/GBCRES13.html
                            </a>
                          </p>
                        </td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Hearing
                        </td>
                        <td className="py-3 pl-4">
                          <p className="mb-2">
                            Must- SP’s BG classes. Optional – SP’s SB Classes
                          </p>

                          <a href="#" className="text-rose-500 hover:underline">
                            <p>
                              (SB Canto 1 – click here)(BG 13-18 chapters –
                              click here)
                            </p>
                          </a>
                        </td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Rules and Regulation
                        </td>
                        <td className="py-3 pl-4">
                          <p className="mb-2">
                            * I will be an active devotee in the temple’s
                            congregation, that is, I will visit the temple as
                            often as possible participate and associate with
                            Krishna Conscious programs in the IBC/temple.
                          </p>
                          <p className="mb-2">
                            * Refraining from non-vegetarian food (meat, fish
                            and eggs ) and try to lead a moral life.
                          </p>
                          <p className="mb-2">
                            * I will be dedicated to personal improvement in
                            devotional practice and purity, by gradually
                            applying the teachings of Srila Prabhupada under the
                            guidance of his representatives.
                          </p>
                          <p className="mb-2">
                            * I will accept that Lord Krishna is the Supreme
                            Personality of Godhead.{" "}
                          </p>
                          <p className="mb-2">
                            * I will lead a pure holy life by avoiding
                            intoxication ( alcoholic drinks ), meat-eating,
                            gambling and extramarital sex.{" "}
                          </p>
                          <p className="mb-2">
                            * I will study the books of Srila Prabhupada and
                            attend the classes in ISKCON as often as possible (
                            atleast the Sunday evening Bhagavad-gita class every
                            week).
                          </p>
                          <p className="mb-2">
                            * I will worship Lord Krishna as far as practical at
                            home, by setting up an altar, offering arati and
                            foodstuffs, worshipping the sacred tulasi plant and
                            following basic sadhana like rising early in the
                            morning.
                          </p>
                          <p className="mb-2">
                            * I will observe fasting on the Ekadashi and
                            festival days as indicated in the Vaishnava Calendar
                          </p>
                          <p className="mb-2">
                            * I will accept the acharyas in the Gaudiya
                            Parampara
                          </p>

                          <p className="mb-2">
                            * I will fast for the appearance and disappearance
                            of the previous acharyas & Lord as given in the
                            Vaishnava Calendar.
                          </p>
                          <p className="mb-2">
                            * I will avoid intoxication including coffee & tea,
                            cinema, sports . I will also abstain from taking
                            onion and garlic{" "}
                          </p>
                          <p className="mb-2">
                            * I will be actively engaging in preaching
                            (according to my capacity) to others about Krishna
                            Consciousness.{" "}
                          </p>
                          <p className="mb-2">
                            * I will follow a strict sadhana programme at homeby
                            rising early in the morning and following a program
                            similar to the temple as far as possible.{" "}
                          </p>
                        </td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Writing Shiksha
                          <br />
                          Paper
                        </td>
                        <td className="py-3 pl-4">
                          <p>
                            A closed book test at IBC level (15 questions from
                            GBC)
                          </p>
                          <p>
                            (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              questionnaire
                            </a>
                            )
                          </p>
                        </td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Training- Attend
                          <br />
                          Seminar
                        </td>
                        <td className="py-3 pl-4">
                          Vaishnava etiquette seminar
                        </td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Interview
                        </td>
                        <td className="py-3 pl-4">Yes, IBC</td>
                      </tr>
                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Service at IBC/Temple
                        </td>
                        <td className="py-3 pl-4">
                          Must have min one weekly service at IBC/temple
                        </td>
                      </tr>
                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Mentor/Guide
                        </td>
                        <td className="py-3 pl-4">Must have</td>
                      </tr>
                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Attending Bv
                        </td>
                        <td className="py-3 pl-4">Recommend to lead BV</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Recommendation for 1st Initiation */}

              <div className="mb-8">
                <h2 className="text-2xl font-bold text-red border-b-2 border-red-700 pb-2 mb-4">
                  Recommendation for 1st Initiation
                </h2>

                <div className="border border-gray-300 rounded-md overflow-hidden mb-8">
                  <table className="w-full border-collapse border-t border-l border-r border-gray-300">
                    <tbody>
                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Chanting- min
                          <br />
                          Rounds
                        </td>
                        <td className="py-3 pl-4">16</td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Reading
                        </td>
                        <td className="py-3 pl-4">
                          <p className="mb-2">
                            Pancha tattva mantra (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p>
                            Prabhupada pranam mantra (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p>Guru Pranam Mantra ( )</p>
                          <p className="mb-2">
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              Sikshastakam
                            </a>
                          </p>
                          <p className="mb-2">
                            Ten offenses to be avoided (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p className="mb-2">
                            Prayers for offering Bhoga (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p>
                            Prasadam honoring mantra (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              click here
                            </a>
                            )
                          </p>
                          <p className="mb-2">
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              Beyond Birth & Death
                            </a>
                          </p>
                          <p className="mb-2">
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              Science of Self Realization
                            </a>
                            <span className="pl-2">chapter 1 - 8</span>
                          </p>

                          <p className="mb-2">
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              Raja vidya
                            </a>
                          </p>
                          <p className="mb-2">Matchless Gift</p>

                          <p className="mb-2">
                            recommended
                            <a
                              href=""
                              className="text-rose-500 hover:underline mx-1"
                            >
                              Krishna{" "}
                            </a>
                            book
                          </p>
                          <p>
                            Srila Prabhupada book (
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              Your ever well wisher{" "}
                            </a>
                            )
                          </p>
                          <p className="mb-2">
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              Srimad Bhagavatam Canto 1{" "}
                            </a>
                          </p>
                          <p className="mb-2">
                            Bhagavat Gita As It Is
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              {" "}
                              (Twice)
                            </a>
                          </p>
                          <p className="mb-2">
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              Life and Teachings of Lord Chaitanya
                            </a>
                          </p>
                          <p className="mb-2">
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              Nectar of Instruction
                            </a>
                          </p>
                          <p className="mb-2">
                            <a
                              href=""
                              className="text-rose-500 hover:underline"
                            >
                              {" "}
                              Nectar of Devotion
                            </a>
                            (up to 19th Chapter)
                          </p>
                        </td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Hearing
                        </td>
                        <td className="py-3 pl-4">
                          <p className="mb-2">Must- SP’s BG classes</p>

                          <a href="#" className="text-rose-500 hover:underline">
                            <p>(SB Canto 2 – click here)</p>
                          </a>
                        </td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Rules and Regulation
                        </td>
                        <td className="py-3 pl-4">
                          <p className="mb-2">
                            * I will be an active devotee in the temple’s
                            congregation, that is, I will visit the temple as
                            often as possible participate and associate with
                            Krishna Conscious programs in the IBC/temple.
                          </p>
                          <p className="mb-2">
                            * Refraining from non-vegetarian food (meat, fish
                            and eggs ) and try to lead a moral life.
                          </p>
                          <p className="mb-2">
                            * I will be dedicated to personal improvement in
                            devotional practice and purity, by gradually
                            applying the teachings of Srila Prabhupada under the
                            guidance of his representatives.
                          </p>
                          <p className="mb-2">
                            * I will accept that Lord Krishna is the Supreme
                            Personality of Godhead.{" "}
                          </p>
                          <p className="mb-2">
                            * I will lead a pure holy life by avoiding
                            intoxication ( alcoholic drinks ), meat-eating,
                            gambling and extramarital sex.{" "}
                          </p>
                          <p className="mb-2">
                            * I will study the books of Srila Prabhupada and
                            attend the classes in ISKCON as often as possible (
                            atleast the Sunday evening Bhagavad-gita class every
                            week).
                          </p>
                          <p className="mb-2">
                            * I will worship Lord Krishna as far as practical at
                            home, by setting up an altar, offering arati and
                            foodstuffs, worshipping the sacred tulasi plant and
                            following basic sadhana like rising early in the
                            morning.
                          </p>
                          <p className="mb-2">
                            * I will observe fasting on the Ekadashi and
                            festival days as indicated in the Vaishnava Calendar
                          </p>
                          <p className="mb-2">
                            * I will accept the acharyas in the Gaudiya
                            Parampara
                          </p>

                          <p className="mb-2">
                            * I will fast for the appearance and disappearance
                            of the previous acharyas & Lord as given in the
                            Vaishnava Calendar.
                          </p>
                          <p className="mb-2">
                            * I will avoid intoxication including coffee & tea,
                            cinema, sports . I will also abstain from taking
                            onion and garlic{" "}
                          </p>
                          <p className="mb-2">
                            * I will be actively engaging in preaching
                            (according to my capacity) to others about Krishna
                            Consciousness.{" "}
                          </p>
                          <p className="mb-2">
                            * I will follow a strict sadhana programme at homeby
                            rising early in the morning and following a program
                            similar to the temple as far as possible.{" "}
                          </p>
                        </td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Writing Shiksha
                          <br />
                          Paper
                        </td>
                        <td className="py-3 pl-4">
                          <p>
                            A closed book test at IBC (1st Initiation – Writing
                            Shiksha paper). Refer to the document:{" "}
                            <a
                              href="#"
                              className="text-rose-500 hover:underline"
                            >
                              First Initiation Candidate Pre-requisites
                            </a>{" "}
                          </p>
                        </td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Training- Attend
                          <br />
                          Seminar
                        </td>
                        <td className="py-3 pl-4">
                          IDC, Holy Name (Harinaam Chinatamni), Vaishnava
                          etiquete (or manual)
                        </td>
                      </tr>

                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Interview
                        </td>
                        <td className="py-3 pl-4">Yes</td>
                      </tr>
                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Service at IBC/Temple
                        </td>
                        <td className="py-3 pl-4">
                          Must have min one weekly service at IBC/temple
                        </td>
                      </tr>
                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Mentor/Guide
                        </td>
                        <td className="py-3 pl-4">
                          Senior disciple of Guru for association or guidance
                          should be identified before initiation
                        </td>
                      </tr>
                      <tr className="border-b border-gray-300">
                        <td className="w-1/3 py-3 pr-4 align-top text-gray-700 border-r border-gray-300 pl-2">
                          Attending Bv
                        </td>
                        <td className="py-3 pl-4">Recommend to lead BV</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                <p>
                  When recommendation letter for initiation is issued from IBC,
                  it meant IBC vouch for applicant’s stability in terms of
                  Sadhana and leading moral life. To get fair evaluation,
                  devotee must be connected to IBC at least 6 months
                </p>
              </div>
            </div>

            {/* Right Sidebar - Registration Form */}
            <div className="lg:w-1/3">
              <div className="bg-red p-6 rounded-md shadow-md">
                <h3 className="text-xl text-center text-white font-bold text-red-700 mb-6">
                  Register With Us
                </h3>
                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <input
                      type="text"
                      name="passportName"
                      value={formData.passportName}
                      onChange={handleChange}
                      placeholder="Passport Name"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                      required
                    />
                  </div>
                  <div className="mb-4">
                    <input
                      type="text"
                      name="spiritualName"
                      value={formData.spiritualName}
                      onChange={handleChange}
                      placeholder="Spiritual Name"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                      required
                    />
                  </div>
                  <div className="mb-4">
                    <input
                      type="text"
                      name="spiritualMaster"
                      value={formData.spiritualMaster}
                      onChange={handleChange}
                      placeholder="Spiritual Master"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                      required
                    />
                  </div>
                  <div className="mb-4">
                    <input
                      type="text"
                      name="connectedWith"
                      value={formData.connectedWith}
                      onChange={handleChange}
                      placeholder="Connected with Devotee/Center"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                      required
                    />
                  </div>
                  <div className="mb-4">
                    <div className="mb-4">
                      <input
                        type="tel"
                        name="contactNumber"
                        value={formData.contactNumber}
                        onChange={handleChange}
                        placeholder="Contact Number"
                        className={`w-full px-2 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 ${
                          errors.contactNumber
                            ? "border-red-500"
                            : "border-gray-300"
                        }`}
                        required
                      />
                      {errors.contactNumber && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.contactNumber}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="mb-4">
                    <input
                      type="text"
                      name="committedRounds"
                      value={formData.committedRounds}
                      onChange={handleChange}
                      placeholder="Committed Number of Rounds"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                      required
                    />
                  </div>
                  <div className="mb-4">
                    <input
                      type="text"
                      name="genderLanguageLocation"
                      value={formData.genderLanguageLocation}
                      onChange={handleChange}
                      placeholder="Gender-Language-Located Area"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-yellow-500 text-white py-2 px-4 rounded-md hover:bg-red-800 transition duration-300"
                  >
                    Send
                  </button>
                </form>
              </div>
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}

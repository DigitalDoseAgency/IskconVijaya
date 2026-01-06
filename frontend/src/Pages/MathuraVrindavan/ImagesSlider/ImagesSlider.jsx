import "./ImagesSlider.css";

// Import your images
import imageslider1 from "../assets/image/Boat.webp";
import imageslider2 from "../assets/image/forest.webp";
import imageslider3 from "../assets/image/LadaliMandir.webp";
import imageslider4 from "../assets/image/Temple.webp";
import imageslider5 from "../assets/image/Temple2.webp";
import imageslider6 from "../assets/image/pool.webp";

const ImagesSlider = () => {
  const slides = [
    {
      id: 1,
      title: "boat",
      image: imageslider1,
    },
    {
      id: 2,
      title: "Forest",
      image: imageslider2,
    },
    {
      id: 3,
      title: "Ladlimandir",
      image: imageslider3,
    },
    {
      id: 4,
      title: "Temple",
      image: imageslider4,
    },
    {
      id: 5,
      title: "Temple2",
      image: imageslider5,
    },
    {
      id: 6,
      title: "pool",
      image: imageslider6,
    },
  ];

  // Duplicate slides for seamless infinite loop
  const duplicatedSlides = [...slides, ...slides, ...slides];

  return (
    <div className="images-slider-container pt-8">
      <div className="slider-wrapper">
        <div className="slider-track">
          {duplicatedSlides.map((slide, index) => (
            <div key={`${slide.id}-${index}`} className="slider-slide">
              <div className="slide-image">
                <img src={slide.image} alt={slide.title} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ImagesSlider;

import Slider from "react-slick";

function InfrastructureCarousel({ images }) {
  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2500,
    speed: 800,
    slidesToShow: 2,
    slidesToScroll: 1,
    pauseOnHover: false,
    appendDots: (dots) => (
      <div style={{ paddingTop: "14px" }}>
        <ul style={{ margin: 0 }}>{dots}</ul>
      </div>
    ),
    responsive: [
      {
        breakpoint: 768,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <div style={{ width: "100%", position: "relative" }}>
      <Slider {...settings}>
        {images.map((image, index) => (
          <div key={image}>
            <div
              style={{
                height: "300px",
                padding: "0 12px",
                boxSizing: "border-box",
              }}
            >
              <img
                src={image}
                alt={`Infrastructure ${index + 1}`}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "6px",
                  display: "block",
                }}
              />
            </div>
          </div>
        ))}
      </Slider>

      <style>{`
        .slick-dots {
          position: static;
          text-align: center;
        }
        .slick-dots li button:before {
          font-size: 8px;
          color: #444;
          opacity: 0.35;
        }
        .slick-dots li.slick-active button:before {
          opacity: 0.9;
          color: #111;
        }
      `}</style>
    </div>
  );
}

export default InfrastructureCarousel;

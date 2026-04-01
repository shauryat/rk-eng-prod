import { Link } from "react-router-dom";
import Slider from "react-slick";

function ShowcaseCarousel({ items, ctaPath, itemTitleKey = "title" }) {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    responsive: [
      {
        breakpoint: 1200,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 991,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <Slider
      {...settings}
      className="img-carousel-dots-nav btn-style-1 icon-2"
    >
      {items.map((item) => (
        <div className="item" key={item[itemTitleKey]}>
          <div
            className="dlab-box project-bx"
            style={{
              backgroundColor: "#000",
              borderRadius: "8px",
              overflow: "hidden",
            }}
          >
            <div className="dlab-media radius-sm dlab-img-overlay1 dlab-img-effect zoom">
              <Link to={ctaPath}>
                <img
                  src={item.image}
                  alt={item[itemTitleKey]}
                  style={{
                    height: "370px",
                    width: "400px",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </Link>
            </div>

            <div
              className="dlab-info"
              style={{
                backgroundColor: "#000",
                padding: "16px",
                textAlign: "center",
              }}
            >
              <h5 className="dlab-title" style={{ margin: 0 }}>
                <Link
                  to={ctaPath}
                  style={{
                    color: "#fff",
                    textDecoration: "none",
                    fontWeight: "500",
                  }}
                >
                  {item[itemTitleKey]}
                </Link>
              </h5>
            </div>
          </div>
        </div>
      ))}
    </Slider>
  );
}

export default ShowcaseCarousel;

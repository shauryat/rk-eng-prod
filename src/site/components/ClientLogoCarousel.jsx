import Slider from "react-slick";
import { clientLogos } from "../data/siteContent";

function ClientLogoCarousel({ hideBorder, allowPadding }) {
  const settings = {
    dots: false,
    infinite: true,
    speed: 700,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2200,
    cssEase: "ease",
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1200,
        settings: { slidesToShow: 4 },
      },
      {
        breakpoint: 991,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 576,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  const borderClassName = hideBorder ? "" : "border";
  const paddingClassName = allowPadding ? "p-a25" : "";

  return (
    <Slider {...settings} className="client-logo-carousel btn-style-1 icon-2">
      {clientLogos.map((client) => (
        <div className="item" key={client.name}>
          <div className={`ow-client-logo ${paddingClassName}`}>
            <div className={`client-logo ${borderClassName}`}>
              <img src={client.image} alt={client.name} />
            </div>
          </div>
        </div>
      ))}
    </Slider>
  );
}

export default ClientLogoCarousel;

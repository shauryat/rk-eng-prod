import { Link } from "react-router-dom";
import { useState } from "react";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import BackToTopButton from "../components/BackToTopButton";
import ShowcaseCarousel from "../components/ShowcaseCarousel";
import ClientLogoCarousel from "../components/ClientLogoCarousel";
import ContactFormSection from "../components/ContactFormSection";
import {
  homeHighlights,
  productCategories,
  siteAssets,
  testingFacilities,
} from "../data/siteContent";
import "../../pages/home/index12.css";
import "../../pages/home/video.css";

function HomePage() {
  const [hoveredCardId, setHoveredCardId] = useState(null);

  return (
    <>
      <SiteHeader />

      <div className="hero-section relative full-height video-section overlay3 home-slider-12">
        <video loop muted autoPlay playsInline className="beer-video">
          <source src={siteAssets.homeVideo} type="video/mp4" />
        </video>

        <div className="hero-content text-center content-center">
          <img src={siteAssets.siteIcon} alt="" className="beer-icon" />
          <span className="seperator"></span>
          <h1 className="title text-center style4 hero-title">
            RK ENGINEERING
            <br />
            CORPORATION
          </h1>
          <div className="description">"Excellence in Every Bar"</div>
        </div>
      </div>

      <div className="page-content bg-white">
        <div className="content-block">
          <div className="section-full content-inner bg-white">
            <div className="container">
              <div className="row align-items-center">
                <div
                  className="col-lg-6 col-md-12 m-b30 wow fadeInLeft"
                  data-wow-duration="2s"
                  data-wow-delay="0.3s"
                >
                  <div className="our-story">
                    <h2 className="title text-primary">About Us</h2>
                    <p
                      style={{
                        fontSize: "1.125rem",
                        lineHeight: "1.6",
                        color: "#555555",
                      }}
                    >
                      R K Engineering Corporation is a leading bright bar
                      manufacturing company that has been catering to the needs
                      of automotive ancillary units across Northern India for
                      over six decades. Built on engineering excellence and a
                      customer-first mindset, we are known for quality,
                      reliability, and prompt delivery.
                      <br />
                      <br />
                      Over the years, the company has become synonymous with
                      precision manufacturing and service excellence, earning the
                      trust of OEMs, ancillary units, and engineering companies
                      across India.
                    </p>
                    <Link to="/about-2" className="site-button btnhover20">
                      Read More
                    </Link>
                  </div>
                </div>

                <div
                  className="col-lg-6 col-md-12 m-b30 our-story-thum wow fadeInRight"
                  data-wow-duration="2s"
                  data-wow-delay="0.3s"
                >
                  <img
                    src={siteAssets.infrastructureAboutImage}
                    className="about-img"
                    alt="RK Engineering Infrastructure"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="section-full bg-white content-inner spacer-section"></div>

          <div className="section-full box-about-list">
            <div className="row spno">
              <div className="col-lg-6 col-md-12 about-left">
                <div className="about-inner">
                  <h2 className="about-title">Engineered for Excellence</h2>

                  <img
                    src={siteAssets.homeWireImage}
                    alt="Engineering wire"
                    className="about-image"
                  />

                  <div className="arrow-wrap">
                    <Link to="/testing">
                      <span className="arrow-icon">&rarr;</span>
                    </Link>
                  </div>
                </div>
              </div>

              <div className="col-lg-6 col-md-12 about-right">
                <div className="cards-wrapper">
                  {homeHighlights.map((card) => {
                    const isHovered = hoveredCardId === card.id;

                    return (
                      <div
                        key={card.id}
                        onMouseEnter={() => setHoveredCardId(card.id)}
                        onMouseLeave={() => setHoveredCardId(null)}
                        className={`info-card ${isHovered ? "active" : ""}`}
                      >
                        <div className="card-icon">
                          <i className={card.iconClassName} aria-hidden="true" />
                        </div>
                        <p className="card-text">{card.text}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="container" style={{ marginTop: "60px" }}>
            <div className="section-head style2 text-center text-black">
              <h2 className="title" style={{ fontWeight: "500" }}>
                Product Range
              </h2>
              <br />
              <p style={{ fontSize: "18px", lineHeight: "1.6" }}>
                Our comprehensive product range and reliable processes enable us
                to meet a broad spectrum of customer requirements while
                upholding the highest standards of precision, consistency, and
                quality in every bar we produce.
              </p>
            </div>

            <ShowcaseCarousel items={productCategories} ctaPath="/products" />

            <Link to="/products">
              <button
                className="site-button m-r15"
                type="button"
                style={{ margin: "20px auto", display: "block" }}
              >
                Learn More
              </button>
            </Link>
            <br />
          </div>

          <br />

          <div
            className="section-full content-inner overlay-black-middle bg-img-fix"
            style={{
              backgroundImage: `url(${siteAssets.homeTestingBackground})`,
            }}
          >
            <div className="container">
              <div className="section-head style2 text-center text-white">
                <br />
                <h2 className="title" style={{ fontWeight: "500" }}>
                  Testing Facilities
                </h2>
                <br />
                <p style={{ fontSize: "18px", lineHeight: "1.6" }}>
                  We are deeply committed to maintaining the highest standards
                  of quality, with state-of-the-art facilities that ensure every
                  product undergoes rigorous inspection and analysis.
                </p>
              </div>

              <ShowcaseCarousel items={testingFacilities} ctaPath="/testing" />

              <Link to="/testing">
                <button
                  className="site-button m-r15"
                  type="button"
                  style={{ margin: "15px auto", display: "block" }}
                >
                  Learn More
                </button>
              </Link>

              <div className="mobile-margin-bottom">
                <br />
                <br />
              </div>
            </div>
          </div>

          <br />
          <br />

          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="sort-title clearfix text-center">
                  <h4>ANCILLARIES</h4>
                  <p style={{ fontSize: "18px", lineHeight: "1.6" }}>
                    We supply to the ancillaries of these brands
                  </p>
                </div>
                <div className="section-content box-sort-in m-b30 button-example">
                  <ClientLogoCarousel hideBorder />
                </div>
              </div>
            </div>
          </div>

          <section id="navContact" style={{ marginTop: "-20px" }}></section>
          <ContactFormSection
            mapUrl="https://www.google.com/maps?q=28.6036433,77.3576776&z=17&output=embed"
          />
        </div>
      </div>

      <SiteFooter />
      <BackToTopButton className="scroltop style2 radius" />
    </>
  );
}

export default HomePage;

import { Parallax } from "react-parallax";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import BackToTopButton from "../components/BackToTopButton";
import StatsSection from "../components/StatsSection";
import InfrastructureCarousel from "../components/InfrastructureCarousel";
import ShowcaseCarousel from "../components/ShowcaseCarousel";
import {
  infrastructureGallery,
  siteAssets,
  testingFacilities,
  whyChooseUs,
} from "../data/siteContent";
import "../../pages/home/testing.css";

function InfrastructurePage() {
  return (
    <div className="skin-1">
      <SiteHeader />

      <Parallax
        bgImage={siteAssets.infrastructureCover}
        strength={200}
        className="testing-parallax"
        style={{ height: "540px" }}
      >
        <div className="hero-section pt-50 home-bnr1">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6 col-md-12">
                <div className="hero-content">
                  <br />
                  <br />
                  <br />
                  <br />
                  <h1 className="title">Plant &amp; Testing Facilities</h1>
                  <div className="description">
                    Combining modern infrastructure with decades of expertise,
                    our ISO 9001:2015-certified manufacturing facility is built
                    for consistent, high-precision output.
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-12"></div>
            </div>
          </div>
        </div>
      </Parallax>

      <div className="section-full manufacturing-section">
        <div
          className="p-lr0 d-flex dis-tbl latest-project-info wow fadeInLeft"
          data-wow-duration="2s"
          data-wow-delay="0.3s"
        >
          <div className="align-self-center manufacturing-content">
            <h2 className="manufacturing-title">Manufacturing Unit</h2>
            <p className="manufacturing-text" style={{ color: "black" }}>
              At the core of R K Engineering Corporation&apos;s operations is our
              flagship manufacturing unit, established in 1994 in Noida, Uttar
              Pradesh. Strategically located in a major industrial hub, the
              plant supports a wide network of OEMs and ancillary industries.
              Our unit is equipped with modern machinery, including combined
              drawing machines, wire drawing machines, draw bench and grinding
              machines, along with the latest shot blasting systems.
            </p>

            <div className="container infra-swiper-container">
              <div className="row">
                <div className="col-lg-12">
                  <div className="infra-swiper-wrapper">
                    <InfrastructureCarousel images={infrastructureGallery} />
                  </div>
                </div>
              </div>
            </div>

            <p
              className="manufacturing-text manufacturing-text-second"
              style={{ color: "black" }}
            >
              Each stage of production undergoes rigorous quality checks using
              advanced instruments such as hardness testers and Magnaflux
              equipment, ensuring strict conformance to ISO 9001:2015 standards.
              Supported by a skilled and safety-conscious workforce, the plant
              currently has an installed capacity of 6,000 tonnes per annum.
            </p>
          </div>
        </div>
      </div>

      <div className="container" id="navProducts" style={{ marginTop: "30px" }}>
        <div className="section-head text-center">
          <h2 className="title" style={{ fontWeight: "500" }}>
            Testing Facilities
          </h2>
          <p>
            We are deeply committed to maintaining the highest standards of
            quality. Our testing systems ensure every product undergoes rigorous
            inspection and analysis for precision, reliability, and
            consistency.
          </p>
        </div>

        <ShowcaseCarousel items={testingFacilities} ctaPath="/testing" />
      </div>

      <div
        className="section-full bg-gray content-inner"
        style={{ marginTop: "-30px" }}
      >
        <div className="container">
          <div className="section-head text-center">
            <h2 className="title">Why Choose Us?</h2>
            <p>
              Built on years of industry experience, we deliver products defined
              by precision, consistency, and uncompromising quality.
            </p>
          </div>

          <div className="section-content row">
            {whyChooseUs.map((item) => (
              <div
                key={item.title}
                className={`col-md-6 col-lg-4 col-sm-12 service-box style3 wow ${item.animationClassName}`}
                data-wow-duration="2s"
                data-wow-delay="0.2s"
              >
                <div className="icon-bx-wraper">
                  <div className="icon-lg">
                    <span className="icon-cell">
                      <i className={item.iconClassName} />
                    </span>
                  </div>
                  <div className="icon-content">
                    <h2 className="dlab-tilte">{item.title}</h2>
                    <p>{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <StatsSection />
      <SiteFooter />
      <BackToTopButton className="icon-up" />
    </div>
  );
}

export default InfrastructurePage;

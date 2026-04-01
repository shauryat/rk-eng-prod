import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import StatsSection from "../components/StatsSection";
import { siteAssets } from "../data/siteContent";
import "../../pages/page/about2.css";

function AboutPage() {
  return (
    <>
      <SiteHeader />

      <div className="page-content bg-white">
        <div
          className="dlab-bnr-inr overlay-black-middle bg-pt"
          style={{
            backgroundImage: `url(${siteAssets.aboutBanner})`,
            height: "500px",
            textAlign: "left",
          }}
        >
          <div className="container">
            <div className="dlab-bnr-inr-entry">
              <h1 className="text-white" style={{ marginTop: "120px" }}>
                "Where steel meets precision
                <br />
                and experience builds trust"
              </h1>
            </div>
          </div>
        </div>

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
                      fontSize: "18px",
                      lineHeight: "1.6",
                      color: "#555555",
                    }}
                  >
                    R K Engineering Corporation is a leading bright bar
                    manufacturing company that has been catering to the needs of
                    countless automotive ancillary units across Northern India
                    for over six decades. Established on a strong foundation of
                    engineering excellence and customer-centric values, the
                    company has built a reputation for unwavering quality,
                    reliability, and prompt delivery of goods.
                    <br />
                    <br />
                    Over the years, R K Engineering Corporation has become
                    synonymous with precision manufacturing and service
                    excellence, earning the trust of its partners in the highly
                    demanding automotive sector.
                  </p>
                </div>
              </div>

              <div
                className="col-lg-6 col-md-12 m-b30 our-story-thum wow fadeInRight"
                data-wow-duration="2s"
                data-wow-delay="0.3s"
              >
                <img
                  src={siteAssets.productCover}
                  className="radius-sm infra-image"
                  alt="RK Engineering"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="content-block">
          <StatsSection />

          <div className="section-full content-inner bg-white">
            <div className="container">
              <div className="row align-items-center">
                <div className="col-lg-6 col-md-12 m-b30">
                  <div className="our-story" style={{ marginTop: "0px" }}>
                    <span>OUR STORY</span>
                    <h2 className="title">
                      Building a Legacy of Excellence
                      <br />
                      <span className="text-primary">since 1966</span>
                    </h2>
                    <p>
                      R K Engineering Corporation began its journey in 1966 as a
                      bright steel bar trading organization. In the early years,
                      we built a robust trading network across North India,
                      supplying high-grade bright bars sourced from some of the
                      world&apos;s finest steel markets, including Europe and Japan.
                      <br />
                      <br />
                      Building on this success, we expanded into manufacturing
                      and set up our own bright steel bar production unit in
                      Noida, Uttar Pradesh, in 1994. This enabled us to move
                      closer to our customers, strengthen quality control, and
                      deliver products tailored to India&apos;s growing automobile
                      and engineering industries.
                      <br />
                      <br />
                      Today, we continue this legacy with an unwavering
                      commitment to quality, precision, and reliability, serving
                      leading OEMs, ancillary units, and engineering companies
                      across India.
                    </p>
                  </div>
                </div>

                <div className="col-lg-6 col-md-12 m-b30 our-story-thum">
                  <img
                    src={siteAssets.timelineImageOne}
                    className="radius-sm"
                    alt="RK Engineering history"
                  />
                  <br />
                  <br />
                  <img
                    src={siteAssets.timelineImageTwo}
                    className="radius-sm"
                    alt="RK Engineering milestone"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SiteFooter />
    </>
  );
}

export default AboutPage;

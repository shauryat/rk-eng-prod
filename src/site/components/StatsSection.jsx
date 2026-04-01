import AnimatedCounter from "./AnimatedCounter";
import { siteAssets } from "../data/siteContent";

function StatsSection() {
  return (
    <div
      className="section-full text-white bg-img-fix content-inner overlay-black-dark counter-staus-box"
      style={{ backgroundImage: `url(${siteAssets.statsBackground})` }}
    >
      <div className="container">
        <div className="row">
          <div
            className="col-lg-4 col-md-12 col-sm-12 wow fadeInLeft"
            data-wow-duration="2s"
            data-wow-delay="0.2s"
          >
            <div className="section-head text-white">
              <span className="popup-youtube video play-btn">
                <span>
                  <i className="fa fa-check"></i>
                </span>
                ISO 9001:2015 Certified
              </span>
              <h2 className="title">Excellence in Every Bar</h2>
            </div>
          </div>

          <div className="col-lg-8 col-md-12 col-sm-12">
            <div className="row sp20">
              <div
                className="col-md-4 col-sm-4 m-b30 wow fadeInUp"
                data-wow-duration="2s"
                data-wow-delay="0.2s"
              >
                <div className="icon-bx-wraper center counter-style-5">
                  <div className="icon-xl m-b20">
                    <span className="icon-cell">
                      <i className="flaticon-worker" />
                    </span>
                  </div>
                  <div className="icon-content">
                    <div className="dlab-separator bg-primary"></div>
                    <br />
                    <AnimatedCounter count={500} />
                    <span>+</span>
                    <p>satisfied clients</p>
                  </div>
                </div>
              </div>

              <div
                className="col-md-4 col-sm-4 m-b30 wow fadeInUp"
                data-wow-duration="2s"
                data-wow-delay="0.4s"
              >
                <div className="icon-bx-wraper center counter-style-5">
                  <div className="icon-xl m-b20">
                    <span className="icon-cell">
                      <i className="flaticon-settings" />
                    </span>
                  </div>
                  <div className="icon-content">
                    <div className="dlab-separator bg-primary"></div>
                    <br />
                    <AnimatedCounter count={60} />
                    <span style={{ fontSize: "20px" }}>+</span>
                    <p>Years of Experience</p>
                  </div>
                </div>
              </div>

              <div
                className="col-md-4 col-sm-4 m-b30 wow fadeInUp"
                data-wow-duration="2s"
                data-wow-delay="0.6s"
              >
                <div className="icon-bx-wraper center counter-style-5">
                  <div className="icon-xl m-b20">
                    <span className="icon-cell">
                      <i className="flaticon-conveyor-1" />
                    </span>
                  </div>
                  <div className="icon-content">
                    <div className="dlab-separator bg-primary"></div>
                    <br />
                    <AnimatedCounter count={100} />
                    <span>%</span>
                    <p style={{ fontSize: "20px" }}>timely delivery</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StatsSection;

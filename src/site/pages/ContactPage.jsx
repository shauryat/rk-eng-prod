import { Parallax } from "react-parallax";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import ContactFormSection from "../components/ContactFormSection";
import { siteAssets } from "../data/siteContent";
import "../../pages/hero-parallax.css";

function ContactPage() {
  return (
    <>
      <SiteHeader />

      <div className="page-content bg-white">
        <Parallax
          bgImage={siteAssets.contactBanner}
          strength={200}
          style={{ height: "540px" }}
          className="hero-parallax"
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
                    <br />
                    <br />
                    <h1 className="title">Contact Us</h1>
                    <div className="description">
                      We&apos;re always here to assist you. Reach out to us for
                      inquiries, orders, or business discussions and our team
                      will be happy to help.
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-md-12"></div>
              </div>
            </div>
          </div>
        </Parallax>

        <div className="section-full content-inner bg-white contact-style-1">
          <div className="container">
            <div className="row dzseth">
              <div className="col-lg-3 col-md-6 col-sm-6 m-b30">
                <div className="icon-bx-wraper bx-style-1 p-lr20 p-tb30 center seth radius-sm">
                  <div className="icon-lg text-primary m-b20">
                    <span className="icon-cell">
                      <i className="ti-location-pin" />
                    </span>
                  </div>
                  <div className="icon-content">
                    <h5 className="dlab-tilte text-uppercase">Head Office</h5>
                    <p>
                      Flat No. 709,
                      <br />
                      Shakuntala Building,
                      <br />
                      59 Nehru Place, New Delhi 110019
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-lg-3 col-md-6 col-sm-6 m-b30">
                <div className="icon-bx-wraper bx-style-1 p-lr20 p-tb30 center seth radius-sm">
                  <div className="icon-lg text-primary m-b20">
                    <span className="icon-cell">
                      <i className="ti-location-pin" />
                    </span>
                  </div>
                  <div className="icon-content">
                    <h5 className="dlab-tilte text-uppercase">Works</h5>
                    <p>
                      A-51, Sector-58,
                      <br />
                      Noida, District Gautam Buddh Nagar, U.P. 201301
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-lg-3 col-md-6 col-sm-6 m-b30">
                <div className="icon-bx-wraper bx-style-1 p-lr20 p-tb30 center seth radius-sm">
                  <div className="icon-lg text-primary m-b20">
                    <span className="icon-cell">
                      <i className="ti-mobile" />
                    </span>
                  </div>
                  <div className="icon-content">
                    <h5 className="dlab-tilte text-uppercase">Phone Numbers</h5>
                    <p>
                      <a href="tel:+919810162130">+91 98101 62130</a>
                      <br />
                      <a href="tel:+919810033137">+91 98100 33137</a>
                      <br />
                      <a href="tel:+919910599726">+91 99105 99726</a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-lg-3 col-md-6 col-sm-6 m-b30">
                <div className="icon-bx-wraper bx-style-1 p-lr20 p-tb30 center seth radius-sm">
                  <div className="icon-lg text-primary m-b20">
                    <span className="icon-cell">
                      <i className="ti-email" />
                    </span>
                  </div>
                  <div className="icon-content">
                    <h5 className="dlab-tilte text-uppercase">Email</h5>
                    <p>
                      <a href="mailto:rkec@rkec.info">rkec@rkec.info</a>
                      <br />
                      <a href="mailto:contact@rkec.info">contact@rkec.info</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <ContactFormSection />
      </div>

      <SiteFooter />
    </>
  );
}

export default ContactPage;

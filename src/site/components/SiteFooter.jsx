import { Link } from "react-router-dom";
import { navigationItems, siteAssets } from "../data/siteContent";

function SiteFooter() {
  const handleSubmit = (event) => {
    event.preventDefault();

    fetch(
      "https://docs.google.com/forms/d/e/1FAIpQLSfWUcIo-qUMD0E1Pmd4fmj-jfT5KE9UzTNr8-WLsCG3MWxLog/formResponse",
      {
        method: "POST",
        body: new FormData(event.target),
        mode: "no-cors",
      },
    );

    event.target.reset();
    window.alert("Thank you! We'll reach out to you soon.");
  };

  return (
    <footer className="site-footer style1">
      <div
        className="section-full p-t50 p-b20 text-white footer-info-bar"
        style={{ backgroundColor: "black" }}
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-3 col-md-6 col-sm-6 m-b30">
              <div className="icon-bx-wraper bx-style-1 p-a20 radius-sm br-col-w1">
                <div className="icon-content">
                  <h5 className="dlab-tilte">
                    <span className="icon-sm">
                      <i className="ti-location-pin" />
                    </span>
                    Head Office
                  </h5>
                  <p className="op7">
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
              <div className="icon-bx-wraper bx-style-1 p-a20 radius-sm br-col-w1">
                <div className="icon-content">
                  <h5 className="dlab-tilte">
                    <span className="icon-sm">
                      <i className="ti-location-pin" />
                    </span>
                    Works
                  </h5>
                  <p className="op7">
                    A-51, Sector-58,
                    <br />
                    Noida, District Gautam Buddh Nagar, U.P. 201301
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 col-sm-6 m-b30">
              <div className="icon-bx-wraper bx-style-1 p-a20 radius-sm br-col-w1">
                <div className="icon-content">
                  <h5 className="dlab-tilte">
                    <span className="icon-sm">
                      <i className="ti-mobile" />
                    </span>
                    Phone Numbers
                  </h5>
                  <p className="m-b0 op7">+91 98101 62130</p>
                  <p className="m-b0 op7">+91 98100 33137</p>
                  <p className="m-b0 op7">+91 99105 99726</p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 col-sm-6 m-b30">
              <div className="icon-bx-wraper bx-style-1 p-a20 radius-sm br-col-w1">
                <div className="icon-content">
                  <h5 className="dlab-tilte">
                    <span className="icon-sm">
                      <i className="ti-email" />
                    </span>
                    Email
                  </h5>
                  <p className="m-b0 op7">rkec@rkec.info</p>
                  <p className="m-b0 op7">contact@rkec.info</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="footer-top"
        style={{ backgroundImage: `url(${siteAssets.footerBackground})` }}
      >
        <div className="container">
          <div className="row">
            <div className="col-md-4 col-sm-6">
              <div className="widget widget_about">
                <h4 className="footer-title">Connect With Us</h4>
                <button
                  className="site-button google-plus m-r15"
                  type="button"
                  style={{
                    width: "220px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  onClick={() =>
                    window.open(
                      "https://share.google/ycJ7m7aOJBY8q62yI",
                      "_blank",
                      "noopener,noreferrer",
                    )
                  }
                >
                  <i className="fab fa-google" style={{ marginRight: "8px" }} />
                  Follow us on Google
                </button>

                <div style={{ marginTop: "12px" }}></div>

                <button
                  className="site-button linkedin m-r15"
                  type="button"
                  style={{
                    width: "220px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  onClick={() =>
                    window.open(
                      "https://www.linkedin.com/company/r-k-engineering-corp/",
                      "_blank",
                      "noopener,noreferrer",
                    )
                  }
                >
                  <i
                    className="fab fa-linkedin-in"
                    style={{ marginRight: "8px" }}
                  />
                  Follow us on LinkedIn
                </button>
              </div>
            </div>

            <div className="col-md-4 col-sm-6">
              <div className="widget">
                <h4 className="footer-title">Useful Links</h4>
                <ul className="list-2">
                  {navigationItems.map((item) => (
                    <li key={item.path}>
                      <Link to={item.path}>{item.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="col-md-4 col-sm-12">
              <div className="widget widget_subscribe">
                <h4 className="footer-title">Contact Us</h4>
                <p>
                  If you have any questions, leave your email and we'll reach
                  out to you.
                </p>
                <form className="dzSubscribe" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <div className="input-group">
                      <input
                        type="email"
                        name="entry.380264110"
                        className="form-control"
                        placeholder="Your Email Address"
                        required
                      />
                      <div className="input-group-addon">
                        <button
                          name="submit"
                          value="Submit"
                          type="submit"
                          className="site-button far fa-paper-plane"
                        ></button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom footer-line">
        <div className="container">
          <div className="footer-bottom-in">
            <div className="footer-bottom-logo">
              <Link to="/">
                <img src={siteAssets.headerLogo} alt="RK Engineering" />
              </Link>
            </div>
            <div className="footer-bottom-social">
              <ul className="dlab-social-icon dez-border">
                <li>
                  <a
                    className="fab fa-linkedin-in"
                    href="https://www.linkedin.com/company/r-k-engineering-corp/"
                    target="_blank"
                    rel="noreferrer"
                  ></a>
                </li>
                <li>
                  <a
                    className="fab fa-google"
                    href="https://share.google/ycJ7m7aOJBY8q62yI"
                    target="_blank"
                    rel="noreferrer"
                  ></a>
                </li>
              </ul>
            </div>
            <div className="footer-copy">
              <span>Copyright © RK Engineering Corporation</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;

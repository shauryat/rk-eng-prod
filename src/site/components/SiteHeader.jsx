import { useState } from "react";
import { NavLink } from "react-router-dom";
import Sticky from "react-stickynode";
import { navigationItems, siteAssets } from "../data/siteContent";

function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [stickyClassName, setStickyClassName] = useState("");

  const handleStickyStateChange = (status) => {
    setStickyClassName(
      status.status === Sticky.STATUS_FIXED ? "is-fixed" : "",
    );
  };

  return (
    <Sticky innerZ={999} enabled onStateChange={handleStickyStateChange}>
      <header className="site-header mo-left header header-transparent navstyle2">
        <div
          className={`sticky-header main-bar-wraper ${stickyClassName} navbar-expand-lg`}
        >
          <div className="main-bar clearfix">
            <div className="container clearfix">
              <div className="logo-header mostion">
                <NavLink to="/">
                  <img
                    src={siteAssets.headerLogo}
                    alt="RK Engineering"
                    style={{
                      marginTop: "8px",
                      marginBottom: "8px",
                      borderRadius: "4px",
                    }}
                  />
                </NavLink>
              </div>

              <button
                className={`navbar-toggler collapsed navicon justify-content-end ${
                  isMenuOpen ? "open" : ""
                }`}
                type="button"
                onClick={() => setIsMenuOpen((current) => !current)}
                aria-label="Toggle navigation"
              >
                <span></span>
                <span></span>
                <span></span>
              </button>

              <div
                className={`header-nav navbar-collapse collapse justify-content-end ${
                  isMenuOpen ? "show" : ""
                }`}
              >
                <div className="logo-header d-md-block d-lg-none">
                  <NavLink to="/" onClick={() => setIsMenuOpen(false)}>
                    <img src={siteAssets.mobileLogo} alt="RK Engineering" />
                  </NavLink>
                </div>

                <ul className="nav navbar-nav">
                  {navigationItems.map((item) => (
                    <li key={item.path}>
                      <NavLink
                        to={item.path}
                        onClick={() => setIsMenuOpen(false)}
                        className={({ isActive }) => (isActive ? "active" : "")}
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </header>
    </Sticky>
  );
}

export default SiteHeader;

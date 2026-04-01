import { Parallax } from "react-parallax";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import ModalCardGrid from "../components/ModalCardGrid";
import { leadershipMembers, siteAssets } from "../data/siteContent";
import "../../pages/hero-parallax.css";

function LeadershipPage() {
  return (
    <>
      <SiteHeader />

      <div className="page-content bg-white">
        <Parallax
          bgImage={siteAssets.leadershipBanner}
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
                    <h1 className="title">Our Leadership</h1>
                    <div className="description">
                      At the heart of our company lies a team of visionaries who
                      drive innovation, uphold values, and ensure excellence in
                      every process.
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-md-12"></div>
              </div>
            </div>
          </div>
        </Parallax>

        <div className="section-full bg-white content-inner" id="navLeadership">
          <div className="container">
            <ModalCardGrid
              items={leadershipMembers}
              titleKey="name"
              subtitleKey="role"
              contentKey="description"
              previewLines={12}
              imageHeight="450px"
            />
          </div>
        </div>
      </div>

      <SiteFooter />
    </>
  );
}

export default LeadershipPage;

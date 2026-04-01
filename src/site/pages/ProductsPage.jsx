import { Parallax } from "react-parallax";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import BackToTopButton from "../components/BackToTopButton";
import ProductMaterialsGrid from "../components/ProductMaterialsGrid";
import ModalCardGrid from "../components/ModalCardGrid";
import {
  productCategories,
  productTypes,
  siteAssets,
} from "../data/siteContent";
import "../../pages/hero-parallax.css";

function ProductsPage() {
  return (
    <div className="skin-1">
      <SiteHeader />

      <Parallax
        bgImage={siteAssets.productCover}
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
                  <h1 className="title">Products</h1>
                  <div className="description">
                    Our comprehensive product range and reliable processes
                    enable us to meet broad customer requirements while
                    upholding the highest standards of precision, consistency,
                    and quality.
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-12"></div>
            </div>
          </div>
        </div>
      </Parallax>

      <div className="container" id="navProducts" style={{ marginTop: "30px" }}>
        <div className="section-head text-center">
          <h2 className="title" style={{ fontWeight: "500" }}>
            Product Range
          </h2>
          <p>
            At R K Engineering Corporation, we specialize in drawing and
            grinding high-quality bright steel products across a wide range of
            grades and sizes. We supply material in the following forms:
          </p>
        </div>

        <ModalCardGrid
          items={productTypes}
          previewLines={3}
          imageHeight="300px"
          titleKey="title"
          subtitleKey="subtitle"
          contentKey="description"
        />

        <hr />
        <br />

        <div className="section-head text-center">
          <h2 className="title" style={{ fontWeight: "500" }}>
            Material Range
          </h2>
          <p>
            We supply bright steel products in a wide range of grades, sizes,
            and profiles to suit diverse applications, all while conforming to
            strict tolerances and customer-specific needs.
          </p>
        </div>

        <ProductMaterialsGrid items={productCategories} />
        <br />
        <br />
      </div>

      <div className="section-full bg-white content-inner">
        <div className="container">
          <div className="section-head text-center">
            <h2 className="title" style={{ fontWeight: "500" }}>
              Industries We Cater To
            </h2>
            <p>
              Our bright bars serve as a trusted raw material across a wide
              range of industries, supporting the manufacture of
              high-performance components that demand strength, accuracy, and
              reliability.
            </p>
          </div>

          <div className="row">
            <div className="col-lg-4 col-md-6 m-b30 d-flex">
              <div className="icon-bx-wraper bx-style-1 p-a30 w-100 h-100 fly-box">
                <div className="icon-content">
                  <h5
                    className="dlab-tilte text-uppercase"
                    style={{
                      fontWeight: 700,
                      fontSize: "20px",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <i className="fa fa-cogs text-primary" aria-hidden="true" />
                    <span>Auto Components</span>
                  </h5>
                  <ul className="list-angle-right">
                    <li>Shafts and rotational components</li>
                    <li>Fasteners and high-strength hardware</li>
                    <li>Engine, powertrain, and transmission components</li>
                    <li>Steering, suspension, and chassis components</li>
                    <li>Precision pins, piston rods, and linear motion parts</li>
                    <li>Wear and friction-sensitive components</li>
                    <li>Machined structural and load-bearing parts</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 m-b30 d-flex">
              <div className="icon-bx-wraper bx-style-1 p-a30 w-100 h-100 fly-box">
                <div className="icon-content">
                  <h5
                    className="dlab-tilte text-uppercase"
                    style={{
                      fontWeight: 700,
                      fontSize: "20px",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <i className="fa fa-lock text-primary" aria-hidden="true" />
                    <span>Locks and Hardware</span>
                  </h5>
                  <ul className="list-angle-right">
                    <li>Shackles</li>
                    <li>Door bolts</li>
                    <li>Handles</li>
                    <li>Latches</li>
                    <li>Lock components</li>
                    <li>Shaft and hinge pins</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 m-b30 d-flex">
              <div className="icon-bx-wraper bx-style-1 p-a30 w-100 h-100 fly-box">
                <div className="icon-content">
                  <h5
                    className="dlab-tilte text-uppercase"
                    style={{
                      fontWeight: 700,
                      fontSize: "20px",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <i
                      className="fa fa-industry text-primary"
                      aria-hidden="true"
                    />
                    <span>General Manufacturing</span>
                  </h5>
                  <ul className="list-angle-right">
                    <li>Hydraulic and pneumatic components</li>
                    <li>Fasteners and threaded products</li>
                    <li>Machine and equipment manufacturing</li>
                    <li>Tooling and dies industry</li>
                    <li>Pumps, valves, and fluid system parts</li>
                    <li>Electrical components</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SiteFooter />
      <BackToTopButton className="icon-up" />
    </div>
  );
}

export default ProductsPage;

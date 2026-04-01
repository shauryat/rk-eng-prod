import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import InfrastructurePage from "./pages/InfrastructurePage";
import ProductsPage from "./pages/ProductsPage";
import LeadershipPage from "./pages/LeadershipPage";
import ContactPage from "./pages/ContactPage";

function SiteRouter() {
  return (
    <div className="page-wraper">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about-2" element={<AboutPage />} />
        <Route path="/testing" element={<InfrastructurePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/leadership" element={<LeadershipPage />} />
        <Route path="/contact-main" element={<ContactPage />} />
      </Routes>
    </div>
  );
}

export default SiteRouter;

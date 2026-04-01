import { BrowserRouter } from "react-router-dom";
import SiteRouter from "./site/router";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "react-modal-video/css/modal-video.css";
import "swiper/css";
import "./assets/css/plugins.css";
import "./assets/css/event.css";
import "./assets/css/comman.css";
import "./assets/css/style.css";
import "./assets/css/skin/skin-1.css";
import "./assets/css/templete.min.css";
import "./assets/css/coming-soon.min.css";
import { useEffect } from "react";
import RouteScrollRestoration from "./site/components/RouteScrollRestoration";

function App() {
  useEffect(() => {
    document.body.setAttribute("data-theme-color", "skin-9-theme");
    return () => document.body.removeAttribute("data-theme-color");
  }, []);

  return (
    <BrowserRouter basename="/">
      <RouteScrollRestoration />
      <SiteRouter />
    </BrowserRouter>
  );
}

export default App;

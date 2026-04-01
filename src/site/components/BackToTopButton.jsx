import { useEffect, useState } from "react";
import { animateScroll } from "react-scroll";

function BackToTopButton({ className = "", offset = 1000 }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.pageYOffset > offset);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [offset]);

  if (!isVisible) {
    return null;
  }

  return (
    <button
      className={`scroltop ${className}`.trim()}
      type="button"
      onClick={() => animateScroll.scrollToTop()}
      style={{ display: "block" }}
    >
      <i className="fa fa-arrow-up" />
    </button>
  );
}

export default BackToTopButton;

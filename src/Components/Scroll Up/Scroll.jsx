import React, { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";
import { TfiArrowCircleUp } from "react-icons/tfi";
import "./Scroll.css";

const ScrollToTopButton = () => {
  const [show, setShow] = useState(false);
  const [isNearFooter, setIsNearFooter] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 150);

      const nearFooter =
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 100;

      setIsNearFooter(nearFooter);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    show && (
      <button
        className={`scroll-top-btn ${isNearFooter ? "up" : ""}`}
        onClick={() =>
          window.scrollTo({ top: 0, behavior: "smooth" })
        }
      >
        <FaArrowUp />
      </button>
    )
  );
};

export default ScrollToTopButton;
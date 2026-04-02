import React, { useEffect, useState, useRef } from "react";
import "./Intro.css";

import h_bg1 from "../../../assets/hero.jpeg";
import h_bg2 from "../../../assets/Hero2.jpeg";
import h_bg3 from "../../../assets/Hero3.jpeg";

import m_bg1 from "../../../assets/mobile3.jpeg";
import m_bg2 from "../../../assets/mobile2.jpeg";
import m_bg3 from "../../../assets/mobile1.jpeg";

const Intro = () => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const intervalRef = useRef(null);

  // ✅ Detect resize (important)
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ✅ Choose images based on device
  const images = isMobile
    ? [m_bg1, m_bg2, m_bg3]
    : [h_bg1, h_bg2, h_bg3];

  useEffect(() => {
    if (!paused) {
      intervalRef.current = setInterval(() => {
        setCurrent((prev) => (prev + 1) % images.length);
      }, 5000);
    }
    return () => clearInterval(intervalRef.current);
  }, [paused, images.length]);

  const nextSlide = () =>
    setCurrent((prev) => (prev + 1) % images.length);

  const prevSlide = () =>
    setCurrent((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );

  return (
    <section
      className="hero"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="slider-container">
        {images.map((img, index) => (
          <div
            key={index}
            className={`slide-fade ${index === current ? "active" : ""}`}
            style={{ backgroundImage: `url(${img})` }}
          />
        ))}

        <div className="overlay"></div>

        <button className="arrow-bni left" onClick={prevSlide}>❮</button>
        <button className="arrow-bni right" onClick={nextSlide}>❯</button>

        <div className="indicators-container">
          {images.map((_, index) => (
            <div
              key={index}
              className={`bar-indicator ${index === current ? "active" : ""}`}
              onClick={() => setCurrent(index)}
            >
              <div className="progress-fill"></div>
            </div>
          ))}
       <div className="button-group">

          <button
            className="btn-bni-red"
            onClick={() =>
              document.getElementById("join").scrollIntoView({ behavior: "smooth" })
            }
            >
            Join Now
          </button>

          <button
            className="btn-bni-red"
            onClick={() =>
              document.getElementById("network").scrollIntoView({ behavior: "smooth" })
            }
            >
            Learn More
          </button>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Intro;
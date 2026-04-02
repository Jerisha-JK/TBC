import React, { useEffect, useRef, useState } from "react";
import "./Client.css";
import { useInView } from "react-intersection-observer";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

import b1 from "../../../assets/b_logo1.png";
import b2 from "../../../assets/b_logo2.png";
import b3 from "../../../assets/b_logo3.png";
import b4 from "../../../assets/b_logo4.png";
import b5 from "../../../assets/b_logo5.png";
import b6 from "../../../assets/b_logo6.png";

const ClientSection = () => {
  const clients = [b1, b2, b3, b4, b5, b6];

  const sliderRef = useRef(null);

  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);
  const [count3, setCount3] = useState(0);

  // ✅ COUNT UP
  useEffect(() => {
    if (!inView) return;

    let start1 = 0;
    let start2 = 0;
    let start3 = 0;

    const interval = setInterval(() => {
      start1 += 100;
      start2 += 50;
      start3 += 10;

      if (start1 >= 5000) start1 = 5000;
      if (start2 >= 2350) start2 = 2350;
      if (start3 >= 500) start3 = 500;

      setCount1(start1);
      setCount2(start2);
      setCount3(start3);

      if (start1 === 5000 && start2 === 2350 && start3 === 500) {
        clearInterval(interval);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [inView]);

  // ✅ AUTO SCROLL (INFINITE)
  useEffect(() => {
    const slider = sliderRef.current;

    const autoScroll = setInterval(() => {
      if (slider) {
        slider.scrollLeft += 1;

        if (slider.scrollLeft >= slider.scrollWidth - slider.clientWidth) {
          slider.scrollLeft = 0;
        }
      }
    }, 10);

    return () => clearInterval(autoScroll);
  }, []);

  // ✅ BUTTON CONTROLS
  const scrollLeft = () => {
    sliderRef.current.scrollBy({
      left: -300,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({
      left: 300,
      behavior: "smooth",
    });
  };

  return (
    <section className="client-section">
      <div className="client-container">
        <div className="client-header">
          <h2 className="client-title">Trusted by Leading Businesses</h2>
          <p className="client-subtitle">
            Join 500+ businesses across India that rely on TBC Chamber for growth.
          </p>
        </div>

        {/* COUNTER */}
        <div className="tbc-glass-card" ref={ref}>
          <div className="stat-item">
            <div className="stat-number">{count1}+</div>
            <span className="stat-label">Registered Members</span>
          </div>

          

          <div className="stat-item">
            <div className="stat-number">{count2}+</div>
            <span className="stat-label">Districts Covered</span>
          </div>

         

          <div className="stat-item">
            <div className="stat-number">{count3}+</div>
            <span className="stat-label">Business Done</span>
          </div>
        </div>

        {/* ✅ NEW SLIDER */}
        <div className="slider" >
          

          <div className="slide-track" ref={sliderRef} >
            {[...clients, ...clients].map((client, index) => (
              <div className="slide" key={index} >
                <img
                  src={client}
                  alt="client"
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/150x50?text=Partner";
                  }}
                />
              </div>
            ))}
          </div>

        
        </div>

        <div className="client-footer">
          <p>
            Interested in partnering with us?{" "}
            <a href="#join">Get in touch</a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default ClientSection;
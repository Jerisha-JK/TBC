import React from "react";
import "./What.css";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FaChartLine, FaHandshake } from "react-icons/fa";
import { useEffect, useState } from "react";
import what from "../../../assets/What.png"; // ✅ your correct file name

const WhatIsTBC = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3, // 👈 ADD THIS
  });
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);
  const [count3, setCount3] = useState(0);

  useEffect(() => {
    if (inView) {
      let start1 = 0;
      let start2 = 0;
      let start3 = 0;

      const interval = setInterval(() => {
        start1 += 100;
        start2 += 100;
        start3 += 500;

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
    }
  }, [inView]);

  return (
    <section className="tbc-section">
      <div className="tbc-container">
        {/* LEFT */}
        <motion.div
          className="tbc-content"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="tbc-badge">About Us</h2>
          {/* <h2 className="tbc-title">What is TBC Chamber?</h2> */}

          <p className="tbc-description">
            Tamil Nadu Business Chambers (TBC) is a powerful business network
            connecting entrepreneurs across districts to promote collaboration,
            visibility, and sustainable growth.
          </p>

          <div className="tbc-features-grid">
            <div className="tbc-feature-item">
              <div className="feature-icon">
                <FaHandshake />
              </div>
              <div>
                <h4>Strategic Networking</h4>
                <p>
                  Connect with business owners and partners across Tamil Nadu.
                </p>
              </div>
            </div>

            <div className="tbc-feature-item">
              <div className="feature-icon">
                <FaChartLine />
              </div>
              <div>
                <h4>Business Growth</h4>
                <p>
                  Scale your business with strong visibility and opportunities.
                </p>
              </div>
            </div>
          </div>

          <button
            className="btn-primary tbc-cta"
            onClick={() =>
              document
                .getElementById("join")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Partner With Us
          </button>
        </motion.div>

        {/* RIGHT */}
        <div className="tbc-visual" ref={ref}>
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <img src={what} alt="TBC Network" className="tbc-image" />
            {/* GLASS CARD */}
            
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhatIsTBC;

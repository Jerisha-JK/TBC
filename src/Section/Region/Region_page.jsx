import React from "react";
import "./Region.css";

const RegionShowcase = () => {
  return (
    <section className="region-showcase">

      {/* 🌊 Background Waves */}
      <div className="wave wave1"></div>
      <div className="wave wave2"></div>

      {/* CONTENT */}
      <div className="region-left">
        <h2>
          Expanding Across{" "}
          <span className="gradient-text">Every Region</span>
        </h2>

        <p>
          We are building a strong presence across multiple regions,
          delivering consistent quality and trusted service everywhere.
        </p>

        <button
            className="btn-primary tbc-cta"
            onClick={() =>
              document
                .getElementById("join")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Join Now
          </button>
      </div>

      {/* VISUAL */}
      <div className="region-right">
        <div className="circle big"></div>
        <div className="circle medium"></div>
        <div className="circle small"></div>

        <div className="floating-box box1"></div>
        <div className="floating-box box2"></div>
      </div>

    </section>
  );
};

export default RegionShowcase;
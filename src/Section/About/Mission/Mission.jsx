import React from 'react';
import './Mission.css'
import { FaBullseye, FaRocket } from "react-icons/fa";

const MissionSection = () => {
  return (
   <section className="mission-section">
  <div className="mission-container">
    
    <div className="mission-header">
     
      <h2 className="mission-main-title">
        Driving Business Growth Across India
      </h2>
    </div>

    <div className="mission-grid">

      {/* MISSION CARD */}
      <div className="purpose-card mission-card">
        <div className="purpose-icon">
          <FaBullseye />
        </div>
        <h3>Our Mission</h3>
        <p>
          To empower entrepreneurs and businesses across Tamil Nadu by creating 
          a strong networking platform that fosters collaboration, visibility, 
          and sustainable business growth.
        </p>

        <ul className="purpose-list">
          <li>Connecting businesses across all districts</li>
          <li>Promoting local trade and entrepreneurship</li>
          <li>Supporting business growth through networking</li>
        </ul>
      </div>

      {/* VISION CARD */}
      <div className="purpose-card vision-card">
        <div className="purpose-icon">
          <FaRocket />
        </div>
        <h3>Our Vision</h3>
        <p>
          To become Tamil Nadu’s most trusted business network, building a 
          powerful ecosystem where entrepreneurs collaborate, grow, and lead 
          the future of business innovation.
        </p>

        <div className="vision-quote">
          "Building a stronger Tamil Nadu, one business at a time."
        </div>
      </div>

    </div>
  </div>
</section>
  );
};

export default MissionSection;
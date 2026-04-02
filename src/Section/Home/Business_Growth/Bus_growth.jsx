import React from 'react'
import "./Bus_growth.css"
import growthImg from "../../../assets/Network.jpg"
import { BsGraphUpArrow } from "react-icons/bs";

const Bus_growth = () => {
  return (
    <>
    <section className="growth-section">
      <div className="growth-container">

        {/* Left Content */}
        <div className="growth-left">
          <h2>Accelerate Your Business Growth</h2>
          <p>
            Unlock new opportunities, build powerful connections, and
            scale your business with the right support system.
            Join a network designed to help you grow faster and smarter.
          </p>

          <div className="growth-points">
            <div className="point">
              <h4>Expand Your Network</h4>
              <p>Connect with professionals from various industries.</p>
            </div>

            <div className="point">
              <h4>Collaboration</h4>
              <p>Partner with trusted members to grow together.</p>
            </div>

            <div className="point">
              <h4>Business Opportunities</h4>
              <p>Discover new leads and expand your reach.</p>
            </div>
          </div>

          {/* <button className="growth-btn">Start Growing</button> */}
        </div>

        {/* Right Image */}
        <div className="growth-right">
          <img src={growthImg} alt="Business Growth" />
        </div>

      </div>
    </section>
  
    </>
  )
}

export default Bus_growth
import { useNavigate } from "react-router";
import "./Hero.css";

function FranchiseHero() {

    const navigate = useNavigate();

  return (
    <section className="franchise-hero">

      <div className="franchise-overlay"></div>

      <div className="franchise-container">

        {/* LEFT CONTENT */}
        <div className="franchise-left">
          <h1>
            Start Your Own <span>TBC Franchise</span>
          </h1>

          <p>
            Build a powerful business network in your city. Partner with Tamil Nadu
            Business Chambers and unlock unlimited growth opportunities.
          </p>

          <div className="franchise-buttons">
           
                  <button
  className="primary-btn"
 
  onClick={() => navigate("/franchise_form")}
>
  Apply Now
</button>
            
            <button className="secondary-btn" onClick={() => {
    document.getElementById("learn").scrollIntoView({ behavior: "smooth" });
  }}>Learn More</button>
          </div>
        </div>

        {/* RIGHT SIDE (STATS / TRUST BOX) */}
        <div className="franchise-right">
          <div className="franchise-card">
            <h3>Why Franchise With Us?</h3>

            <ul>
              <li>Proven Business Model</li>
              <li>Strong Business Network</li>
              <li>High Growth Potential</li>
              <li>Full Training & Support</li>
            </ul>
          </div>
        </div>

      </div>

    </section>
  );
}

export default FranchiseHero;
import { useNavigate } from "react-router";
import "./CTA.css";

function FranchiseCTA() {
  const navigate = useNavigate();
  return (
    <section className="franchise-cta">
      <div className="cta-overlay">
        <div className="cta-content">
          <h2>Start Your TBC Franchise Today</h2>
          <p>
            Become a part of Tamil Nadu Business Chambers and build a powerful
            business network in your district. Take the next step towards
            leadership, growth, and success.
          </p>

          <div className="cta-buttons">
                  <button
  className="cta-primary"
 
  onClick={() => navigate("/franchise_form")}
>
  Apply for Franchise
</button>
            <button className="cta-secondary" onClick={() => navigate("/contact")}>Contact Us</button>
          </div>

 
        </div>
      </div>
    </section>
  );
}

export default FranchiseCTA;
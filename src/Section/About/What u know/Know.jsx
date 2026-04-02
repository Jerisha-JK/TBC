import "./Know.css";
import { FaCheckCircle } from "react-icons/fa";

function KnowSection() {
  const points = [
    "Open for all business categories (Retail, IT, Services, Manufacturing, etc.)",
    "Members collaborate and refer business within the network",
    "Regular meetings and networking events will be conducted",
    "Each member gets visibility and growth opportunities",
    "Professional and ethical business practices are mandatory",
    "Active participation helps maximize benefits"
  ];

  return (
    <section className="know-section">

      <div className="know-container">

        {/* LEFT */}
        <div className="know-left">
          <h2>What You Should Know</h2>
          <p>
            Before joining Tamil Nadu Business Chambers, here are some key
            things you should understand to make the most of your membership.
          </p>

          <div className="know-points">
            {points.map((item, index) => (
              <div key={index} className="know-item">
                <FaCheckCircle className="know-icon" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT (OPTIONAL IMAGE OR DESIGN BLOCK) */}
        <div className="know-right">
          <div className="know-box">
            <h3>Why It Matters?</h3>
            <p>
              Being part of a structured business network helps you grow faster,
              gain trust, and unlock opportunities that are not possible alone.
            </p>
          </div>
        </div>

      </div>

    </section>
  );
}

export default KnowSection;
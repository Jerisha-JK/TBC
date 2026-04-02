import "./Core.css";
import { FaUsers, FaHandshake, FaChartLine, FaLightbulb } from "react-icons/fa";

function CoreSection() {
  return (
    <section className="core-section">

      <div className="core-header">
        <h2>Our Core Strengths</h2>
        <p>
          Empowering businesses through collaboration, innovation, and growth-driven strategies.
        </p>
      </div>

      <div className="core-grid">

        <div className="core-card">
          <FaUsers className="core-icon" />
          <h3>Strong Network</h3>
          <p>
            Connect with entrepreneurs, professionals, and business leaders across Tamil Nadu.
          </p>
        </div>

        <div className="core-card">
          <FaHandshake className="core-icon" />
          <h3>Business Collaboration</h3>
          <p>
            Build meaningful partnerships and grow together with trusted members.
          </p>
        </div>

        <div className="core-card">
          <FaChartLine className="core-icon" />
          <h3>Growth Opportunities</h3>
          <p>
            Discover new leads, markets, and expansion opportunities for your business.
          </p>
        </div>

        <div className="core-card">
          <FaLightbulb className="core-icon" />
          <h3>Innovation & Learning</h3>
          <p>
            Stay ahead with insights, ideas, and strategies from industry experts.
          </p>
        </div>

      </div>

    </section>
  );
}

export default CoreSection;
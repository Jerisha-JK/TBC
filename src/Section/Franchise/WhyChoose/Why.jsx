import "./Why.css";
import { FaChartLine, FaUsers, FaHandshake, FaBullhorn } from "react-icons/fa";

function FranchiseWhy() {
  const data = [
    {
      icon: <FaChartLine />,
      title: "Proven Business Model",
      desc: "Operate with a structured system designed for consistent growth."
    },
    {
      icon: <FaUsers />,
      title: "Strong Network",
      desc: "Connect with entrepreneurs and professionals across regions."
    },
    {
      icon: <FaHandshake />,
      title: "Full Support",
      desc: "Get training, guidance, and continuous business support."
    },
    {
      icon: <FaBullhorn />,
      title: "Marketing Assistance",
      desc: "Leverage branding and marketing strategies from TBC."
    }
  ];

  return (
    <section className="franchise-why">

      <div className="why-header">
        <h2>Why Choose TBC Franchise?</h2>
        <p>
          A structured approach to help you build, grow, and succeed in your region.
        </p>
      </div>

      <div className="why-timeline">

        {data.map((item, index) => (
          <div className="timeline-item" key={index}>

            <div className="timeline-icon">
              {item.icon}
            </div>

            <div className="timeline-content">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default FranchiseWhy;
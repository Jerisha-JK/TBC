import "./Process.css";

function FranchiseProcess() {
  const steps = [
    {
      number: "01",
      title: "Apply Online",
      desc: "Fill out the franchise application form with your details."
    },
    {
      number: "02",
      title: "Screening & Discussion",
      desc: "Our team will review your application and connect with you."
    },
    {
      number: "03",
      title: "Approval",
      desc: "Once approved, you’ll receive confirmation and next steps."
    },
    {
      number: "04",
      title: "Training",
      desc: "Get complete guidance and training to run your franchise."
    },
    {
      number: "05",
      title: "Launch",
      desc: "Start your TBC chapter and grow your business network."
    }
  ];

  return (
    <section className="process-section" id="learn">

      <div className="process-header">
        <h2>How It Works</h2>
        <p>
          A simple and structured process to start your TBC franchise journey.
        </p>
      </div>

      <div className="process-flow">

        {steps.map((step, index) => (
          <div className="process-step" key={index}>

            <div className="step-number">{step.number}</div>

            <h3>{step.title}</h3>
            <p>{step.desc}</p>

            {/* Connector Line */}
            {index !== steps.length - 1 && <div className="step-line"></div>}

          </div>
        ))}

      </div>

    </section>
  );
}

export default FranchiseProcess;
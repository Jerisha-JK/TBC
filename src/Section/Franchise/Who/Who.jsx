import "./Who.css";

function FranchiseEligibility() {

  const eligibility = [
    "Entrepreneurs who want to build a strong business network",
    "Business owners looking to expand their influence",
    "Professionals with leadership and communication skills",
    "Individuals passionate about business growth and networking"
  ];

 const conditions = [
     "Minimum age of 21 years",
  "One-time registration fee of ₹1000 is required",
  "The applicant must possess or establish an office/workspace under their name",
  "Capability to form and manage structured business groups in the region",
  "Commitment to actively promote and support businesses within the network"
];

  return (
    <section className="eligibility-section">

      {/* HEADER */}
      <div className="eligibility-header">
        <h2>Franchise Eligibility & Requirements</h2>
        <p>
          We are looking for passionate individuals who can lead and grow
          a strong business community in their region.
        </p>
      </div>

      {/* TOP: WHO CAN APPLY */}
      <div className="eligibility-block">

        <h3 className="block-title">Who Can Apply?</h3>

        <div className="eligibility-container">
          {eligibility.map((item, index) => (
            <div className="eligibility-item" key={index}>
              <span className="dot"></span>
              <p>{item}</p>
            </div>
          ))}
        </div>

      </div>

      {/* BOTTOM: CONDITIONS */}
      <div className="condition-block">

        <h3 className="block-title">Mandatory Conditions</h3>
         {/* NOTE */}
      {/* <div className="eligibility-note">
        ⚠️ Only serious and committed individuals should apply. This is a
        leadership role requiring dedication and long-term vision.
      </div> */}

        <div className="condition-container">
          {conditions.map((item, index) => (
            <div className="condition-item" key={index}>

              <div className="condition-number">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="condition-text">
                {item}
              </div>

            </div>
          ))}
        </div>
        <div className="eligibility-note">
  💼 This is a leadership-based role. Applicants are expected to take
  ownership in building and growing a strong business community.
</div>

      </div>

     

    </section>
  );
}

export default FranchiseEligibility;
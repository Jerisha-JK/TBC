import "./JoinForm.css";
import { useState } from "react";
import Select from "react-select";
import { State, City } from "country-state-city";
import { useNavigate } from "react-router";

function JoinForm() {
  const WHATSAPP_NUMBER = "919384223102";
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    businessName: "",
    category: "",
    state: null,
    district: null,
    city: "",
    phone: ""
  });

  const [errors, setErrors] = useState({});

  const states = State.getStatesOfCountry("IN").map((s) => ({
    label: s.name,
    value: s.isoCode
  }));

  const districts = formData.state
    ? City.getCitiesOfState("IN", formData.state.value).map((c) => ({
        label: c.name,
        value: c.name
      }))
    : [];

  // 🔥 Validation Function
  const validateField = (field, value) => {
    let error = "";

    const nameRegex = /^[A-Za-z\s]{3,50}$/;
    const businessRegex = /^[A-Za-z0-9\s&.-]{3,100}$/;
    const categoryRegex = /^[A-Za-z\s]{3,50}$/;
    const cityRegex = /^[A-Za-z\s]{2,50}$/;
    const phoneRegex = /^[6-9]\d{9}$/;

    switch (field) {
      case "name":
        if (!nameRegex.test(value)) error = "Invalid name";
        break;
      case "businessName":
        if (!businessRegex.test(value)) error = "Invalid business name";
        break;
      case "category":
        if (!categoryRegex.test(value)) error = "Invalid category";
        break;
      case "city":
        if (!cityRegex.test(value)) error = "Invalid city";
        break;
      case "phone":
        if (!phoneRegex.test(value)) error = "Invalid phone number";
        break;
      case "state":
        if (!value) error = "Select state";
        break;
      case "district":
        if (!value) error = "Select district";
        break;
      default:
        break;
    }

    return error;
  };

  // 🔥 Handle Change
  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    setErrors({ ...errors, [field]: validateField(field, value) });
  };

  // 🔥 Check Form Valid
  const isFormValid =
    Object.values(errors).every((err) => !err) &&
    formData.name &&
    formData.businessName &&
    formData.category &&
    formData.state &&
    formData.district &&
    formData.city &&
    formData.phone;

  // 🔥 Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
*New Membership Application*

Name: ${formData.name}
Business: ${formData.businessName}
Category: ${formData.category}
State: ${formData.state.label}
District: ${formData.district.label}
City: ${formData.city}
Phone: ${formData.phone}
    `;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <div className="join-section" id="join">

  {/* LEFT */}
  <div className="join-left">
    <div className="join-content">
      <h1>Grow Your Business With Us</h1>
      <p>Join a powerful network of business owners across India.</p>

      <div className="join-benefits">
        <div className="benefit-item">🚀 <span>Expand your network</span></div>
        <div className="benefit-item">🤝 <span>Build partnerships</span></div>
        <div className="benefit-item">📈 <span>Increase visibility</span></div>
        <div className="benefit-item">💡 <span>New opportunities</span></div>
      </div>
    </div>
  </div>

  {/* RIGHT */}
  <div className="join-right">
    <div className="join-container">
      <h2>Join Our Network</h2>
      <p className="form-subtitle">Register your business in seconds</p>

      <form onSubmit={handleSubmit} className="join-form">
        <div className="form-grid">

          {["name","businessName","category","city","phone"].map((field, i) => (
            <div className="input-group" key={i}>
              <input
                value={formData[field]}
                placeholder={
                  field === "businessName" ? "Business Name" :
                  field === "city" ? "City / Taluk" :
                  field.charAt(0).toUpperCase() + field.slice(1)
                }
                className={
                  errors[field]
                    ? "error-input"
                    : formData[field]
                    ? "success-input"
                    : ""
                }
                onChange={(e) => handleChange(field, e.target.value)}
              />
              {formData[field] && !errors[field] && (
                <span className="success-icon">✔</span>
              )}
              {errors[field] && (
                <span className="error-text">{errors[field]}</span>
              )}
            </div>
          ))}

          <Select
            classNamePrefix="custom-select"
            value={formData.state}
            options={states}
            placeholder="State"
            onChange={(val) => handleChange("state", val)}
          />

          <Select
            classNamePrefix="custom-select"
            value={formData.district}
            options={districts}
            placeholder="District"
            isDisabled={!formData.state}
            onChange={(val) => handleChange("district", val)}
          />

        </div>
     
        <button className="join-btn"  disabled={!isFormValid}>
          Join Now
        </button>
      </form>
    </div>
  </div>

</div>
  );
}

export default JoinForm;
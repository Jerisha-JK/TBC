import React, { useState } from "react";
import Select from "react-select";

import { State, City } from "country-state-city";
import "./Franchise_form.css";

const stateOptions = State.getStatesOfCountry("IN").map((s) => ({
  label: s.name,
  value: s.isoCode,
}));

const TbcFranchiseForm = () => {
  const WHATSAPP_NUMBER = "919384223102"; // 🔥 your number with country code
  const [formData, setFormData] = useState({
    Name: "",
    Taluk: "",
    city: "",
    state: "",
    district: "",
    pincode: "",
    mobile: "",
    email: "",
    comments: "",
    english: "",
    region: "",
    whatsapp: "",
    whatsappNumber: "",
  });

  const [errors, setErrors] = useState({});

  const patterns = {
    name: /^[A-Za-z\s]{2,50}$/,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    mobile: /^[6-9]\d{9}$/,
    pincode: /^[1-9][0-9]{5}$/,
  };

  const validate = () => {
    let err = {};

    if (!patterns.name.test(formData.Name))
      err.Name = "Enter valid name";

    if (!patterns.email.test(formData.email))
      err.email = "Invalid email";

    if (!patterns.mobile.test(formData.mobile))
      err.mobile = "Invalid mobile number";

    if (!patterns.pincode.test(formData.pincode))
      err.pincode = "Invalid PIN code";

    if (!formData.state) err.state = "Select state";
    if (!formData.district) err.district = "Select district";

    // ✅ Mandatory region
    if (!formData.region.trim())
      err.region = "Interested region is required";

    // ✅ WhatsApp validation
    if (formData.whatsapp === "Yes") {
      if (!patterns.mobile.test(formData.whatsappNumber)) {
        err.whatsappNumber = "Enter valid WhatsApp number";
      }
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  if (validate()) {
    const message = `
*Franchise Registration Details*

Name: ${formData.Name}
Taluk: ${formData.Taluk}
City: ${formData.city}
State: ${formData.state}
District: ${formData.district}
Pincode: ${formData.pincode}
Mobile: ${formData.mobile}
Email: ${formData.email}
Region: ${formData.region}
English: ${formData.english}
WhatsApp: ${formData.whatsapp}
WhatsApp Number: ${formData.whatsappNumber}
Comments: ${formData.comments}
`;

    const encodedMessage = encodeURIComponent(message);

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    window.open(whatsappURL, "_blank");
  }
};

  const handleReset = () => {
    setFormData({
      Name: "",
      Taluk: "",
      city: "",
      state: "",
      district: "",
      pincode: "",
      mobile: "",
      email: "",
      comments: "",
      english: "",
      region: "",
      whatsapp: "",
      whatsappNumber: "",
    });
    setErrors({});
  };

const districtOptions = formData.state
  ? City.getCitiesOfState("IN", formData.state).map((c) => ({
      label: c.name,
      value: c.name,
    }))
  : [];

  return (
    <div className="container">
      <form onSubmit={handleSubmit}>
        <div className="form-header">
          <h2>Franchise Registration</h2>
          <p>
            Join our growing network and expand your business opportunities.
          </p>
        </div>

        <div className="grid">
          {/* Name */}
          <div>
            <label>* Name</label>
            <input
              value={formData.Name}
              onChange={(e) =>
                setFormData({ ...formData, Name: e.target.value })
              }
            />
            <span className="error">{errors.Name}</span>
          </div>

          {/* Taluk */}
          <div>
            <label>* Taluk</label>
            <input
              value={formData.Taluk}
              onChange={(e) =>
                setFormData({ ...formData, Taluk: e.target.value })
              }
            />
          </div>

          {/* City */}
          <div>
            <label>* City</label>
            <input
              value={formData.city}
              onChange={(e) =>
                setFormData({ ...formData, city: e.target.value })
              }
            />
          </div>

          {/* Country */}
          <div>
            <label>* Country</label>
            <input value="India" disabled />
          </div>

          {/* State */}
          <div>
            <label>* State</label>
            <Select
  options={stateOptions}
  value={stateOptions.find(
    (s) => s.value === formData.state
  )}
  onChange={(selected) =>
    setFormData({
      ...formData,
      state: selected.value, // isoCode stored
      district: "",
    })
  }
/>
            <span className="error">{errors.state}</span>
          </div>

          {/* District */}
          <div>
            <label>* District</label>
            <Select
              options={districtOptions}
              value={districtOptions.find(
                (d) => d.value === formData.district
              )}
              onChange={(selected) =>
                setFormData({ ...formData, district: selected.value })
              }
              isDisabled={!formData.state}
            />
            <span className="error">{errors.district}</span>
          </div>

          {/* Pincode */}
          <div>
            <label>* Postal Code</label>
            <input
              value={formData.pincode}
              onChange={(e) =>
                setFormData({ ...formData, pincode: e.target.value })
              }
            />
            <span className="error">{errors.pincode}</span>
          </div>

          {/* Mobile */}
          <div>
            <label>* Mobile</label>
            <input
              value={formData.mobile}
              onChange={(e) =>
                setFormData({ ...formData, mobile: e.target.value })
              }
            />
            <span className="error">{errors.mobile}</span>
          </div>

          {/* Email */}
          <div>
            <label>* Email</label>
            <input
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
            <span className="error">{errors.email}</span>
          </div>

          {/* English */}
          <div>
            <label>English Proficiency</label>
            <select
              value={formData.english}
              onChange={(e) =>
                setFormData({ ...formData, english: e.target.value })
              }
            >
              <option value="">Select</option>
              <option>Basic</option>
              <option>Medium</option>
              <option>Fluent</option>
            </select>
          </div>

          {/* Region (MANDATORY) */}
          <div>
            <label>* Interested Region</label>
            <input
              value={formData.region}
              onChange={(e) =>
                setFormData({ ...formData, region: e.target.value })
              }
            />
            <span className="error">{errors.region}</span>
          </div>

          {/* Comments */}
          <div className="full">
            <label>* Comments</label>
            <textarea
              value={formData.comments}
              onChange={(e) =>
                setFormData({ ...formData, comments: e.target.value })
              }
            />
          </div>
        </div>

        <h3 className="section">WhatsApp Info</h3>

        <div className="grid">
          {/* WhatsApp Radio */}
          <div>
            <label>Do you have WhatsApp?</label>
            <div className="radio-group">
              <label className="radio-item">
                <input
                  type="radio"
                  value="Yes"
                  checked={formData.whatsapp === "Yes"}
                  onChange={(e) =>
                    setFormData({ ...formData, whatsapp: e.target.value })
                  }
                />{" "}
                Yes
              </label>

              <label className="radio-item">
                <input
                  type="radio"
                  value="No"
                  checked={formData.whatsapp === "No"}
                  onChange={(e) =>
                    setFormData({ ...formData, whatsapp: e.target.value })
                  }
                />{" "}
                No
              </label>
            </div>
          </div>

          {/* WhatsApp Number */}
          <div>
            <label>WhatsApp Number</label>
            <input
              value={formData.whatsappNumber}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  whatsappNumber: e.target.value,
                })
              }
            />
            <span className="error">{errors.whatsappNumber}</span>
          </div>
        </div>

        <div className="buttons">
          <button className="submit">Submit</button>
          <button type="button" className="reset" onClick={handleReset}>
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default TbcFranchiseForm;
import React, { useState } from "react";
import "./Contact.css";
import { FaMapMarkerAlt, FaPhoneAlt, FaClock } from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const WHATSAPP_NUMBER = "919384223102"; // your number (no +)
  const patterns = {
  name: /^[A-Za-z\s]{2,50}$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^[6-9]\d{9}$/,
  message: /^.{5,500}$/,
};

  const handleChange = (e) => {
  const { name, value } = e.target;

  setFormData({ ...formData, [name]: value });

  let errMsg = "";

  if (patterns[name] && !patterns[name].test(value)) {
    errMsg = `Invalid ${name}`;
  }

  setErrors({ ...errors, [name]: errMsg });
};

const handleSubmit = (e) => {
  e.preventDefault();

  let err = {};

  if (!patterns.name.test(formData.name))
    err.name = "Enter valid name";

  if (!patterns.email.test(formData.email))
    err.email = "Enter valid email";

  if (!patterns.phone.test(formData.phone))
    err.phone = "Enter valid mobile number";

  if (!patterns.message.test(formData.message))
    err.message = "Message must be at least 5 characters";

  setErrors(err);

  if (Object.keys(err).length > 0) return;

  const message = `
*New Enquiry*

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Message: ${formData.message}
`;

  const encodedMessage = encodeURIComponent(message);

  const whatsappURL = `https://wa.me/919384223102?text=${encodedMessage}`;

  window.open(whatsappURL, "_blank");
};

  return (
    <div className="contact-page">

      {/* HERO */}
      <div className="contact-hero">
        <h1>Let’s Connect</h1>
        <p>We’d love to hear from you. Reach out anytime.</p>
      </div>

      {/* ICON CARDS */}
      <div className="contact-cards">

        <div className="card">
          <div className="icon-box">
            <FaMapMarkerAlt />
          </div>
          <h3>Business Office</h3>
          <p>1/3,Near Annai Hospital,Karungal</p>
         
        </div>

        <div className="card">
          <div className="icon-box">
            <FaPhoneAlt />
          </div>
          <h3>Call Us</h3>
          <p>+91 93842 23102</p>
        </div>

      

      </div>

      {/* MAIN */}
      <div className="contact-main">

        {/* MAP */}
        <div className="map-box">
  <div className="brand-panel">

    <h2>TBC Chambers</h2>

    <div className="divider"></div>

    <p className="brand-line">
      Empowering Businesses Across India
    </p>

    <p className="brand-desc">
      We connect entrepreneurs, create opportunities, and support business growth through a trusted network.
    </p>

    <div className="brand-values">
  <div className="value">
    <h4>Trust</h4>
    <p>Building reliable business relationships.</p>
  </div>

  <div className="value">
    <h4>Growth</h4>
    <p>Empowering businesses to scale and succeed.</p>
  </div>

  <div className="value">
    <h4>Connection</h4>
    <p>Creating strong professional networks.</p>
  </div>
</div>

  </div>
</div>

        {/* FORM */}
        <div className="form-box">
          <h3>Send Enquiry</h3>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <input type="text" name="name" required onChange={handleChange} />
              <label>Your Name</label>
              <span className="error">{errors.name}</span>
            </div>

            <div className="input-group">
              <input type="email" name="email" required onChange={handleChange} />
              <label>Email Address</label>
              <span className="error">{errors.email}</span>
            </div>

            <div className="input-group">
              <input type="text" name="phone" required onChange={handleChange} />
              <label>Mobile Number</label>
              <span className="error">{errors.phone}</span>
            </div>

            <div className="input-group">
              <textarea name="message" required onChange={handleChange}></textarea>
              <label>Your Message</label>
              <span className="error">{errors.message}</span>
            </div>

            <button type="submit">Submit Enquiry</button>
          </form>
        </div>

      </div>

    </div>
  );
}

export default Contact;
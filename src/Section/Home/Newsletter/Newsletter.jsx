import "./Newsletter.css";
import { useState } from "react";

function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return alert("Please enter your email");
    alert("Subscribed successfully!");
    setEmail("");
  };

  return (
    <section className="newsletter">
      <div className="newsletter-container">

        {/* LEFT CONTENT */}
        <div className="newsletter-text">
          <h2>Subscribe to Our Newsletter</h2>
          <p>
            Stay updated with the latest business opportunities, networking
            events, and growth insights.
          </p>
        </div>

        {/* RIGHT FORM */}
        <form className="newsletter-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit">Subscribe</button>
        </form>

      </div>
    </section>
  );
}

export default Newsletter;
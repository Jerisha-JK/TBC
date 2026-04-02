import React, { useEffect, useState } from "react";
import "./Terms.css";

const termsData = [
 
  {
    title: "1. Introduction",
    content:
      "By accessing and using our platform, you agree to be bound by these Terms & Conditions. These terms govern your use of our services, and it is your responsibility to review them carefully before proceeding."
  },
  {
    title: "2. Use of Services",
    content:
      "You agree to use our services strictly for lawful purposes. Any misuse, unauthorized access, or activities that disrupt the platform’s functionality or harm other users are strictly prohibited."
  },
  {
    title: "3. User Responsibilities",
    content:
      "Users are responsible for providing accurate and up-to-date information. You must maintain the confidentiality of your account credentials and are accountable for all activities conducted under your account."
  },
  {
    title: "4. Intellectual Property",
    content:
      "All content, including text, images, logos, and designs available on this platform, are the exclusive property of the company. Unauthorized use, reproduction, or distribution is strictly prohibited."
  },
  {
    title: "5. Limitation of Liability",
    content:
      "We shall not be held liable for any indirect, incidental, or consequential damages arising from the use or inability to use our services. Users access the platform at their own risk."
  },
  {
    title: "6. Termination",
    content:
      "We reserve the right to suspend or terminate user access at any time without prior notice if any violation of these terms is detected or suspected."
  },
  {
    title: "7. Changes to Terms",
    content:
      "We may update or modify these Terms & Conditions at any time. Continued use of the platform after changes are made implies your acceptance of the revised terms."
  },
  {
    title: "8. Contact Us",
    content:
      "If you have any questions, concerns, or feedback regarding these Terms & Conditions, please contact us via email at tamilnadubusinesschambers@gmail.com"
  }

];

const Terms = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [scroll, setScroll] = useState(0);

  // Scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      setScroll((window.scrollY / totalHeight) * 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Animation observer
  useEffect(() => {
    const sections = document.querySelectorAll(".fade-in");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="terms-page">

      {/* SCROLL BAR */}
      <div className="scroll-progress">
        <div className="scroll-bar" style={{ width: `${scroll}%` }}></div>
      </div>

      {/* HERO */}
      <div className="terms-hero">
  <div className="hero-content">
    
    <div className="hero-text">
      <span className="hero-badge">Legal</span>
      <h1>Terms & Conditions</h1>
      <p>
        Please read these terms carefully before using our services.
        They outline your rights, responsibilities, and usage policies.
      </p>
    </div>

    <div className="hero-card">
      <h3>Quick Info</h3>
      <ul>
        <li>✔ Updated: March 2026</li>
        <li>✔ Applies to all users</li>
        <li>✔ Legally binding terms</li>
      </ul>
    </div>

  </div>
</div>

      {/* FAQ STYLE CONTENT */}
      <div className="terms-container">
        {termsData.map((item, index) => (
          <div
            key={index}
            className={`faq-item fade-in ${
              activeIndex === index ? "active" : ""
            }`}
          >
            <div className="faq-title" onClick={() => toggle(index)}>
              {item.title}
              <span>{activeIndex === index ? "-" : "+"}</span>
            </div>

            <div className="faq-content">
              <p>{item.content}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Terms;
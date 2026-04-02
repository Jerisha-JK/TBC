import React, { useEffect, useState } from "react";
import "./Privacy.css";

const privacyData = [
  {
    title: "1. Information We Collect",
    content:
      "We collect personal information such as your name, email address, phone number, and any other details you provide when using our services or filling out forms.",
  },
  {
    title: "2. How We Use Your Information",
    content:
      "Your information is used to provide, improve, and personalize our services. We may also use it to communicate updates, offers, or important notifications.",
  },
  {
    title: "3. Data Sharing and Disclosure",
    content:
      "We do not sell or rent your personal information. We may share data with trusted partners only when necessary to operate our services or comply with legal obligations.",
  },
  {
    title: "4. Data Security",
    content:
      "We implement appropriate security measures to protect your data from unauthorized access, misuse, or disclosure. However, no method of transmission is completely secure.",
  },
  {
    title: "5. Cookies and Tracking",
    content:
      "We may use cookies and similar technologies to enhance user experience, analyze traffic, and understand user behavior on our platform.",
  },
  {
    title: "6. Your Rights",
    content:
      "You have the right to access, update, or delete your personal data. You may also opt out of receiving promotional communications at any time.",
  },
  {
    title: "7. Third-Party Links",
    content:
      "Our platform may contain links to external websites. We are not responsible for the privacy practices of those third-party sites.",
  },
  {
    title: "8. Changes to This Policy",
    content:
      "We may update this Privacy Policy from time to time. Continued use of our services indicates your acceptance of any changes.",
  },
  {
    title: "9. Contact Us",
    content:
      "If you have any questions regarding this Privacy Policy, please contact us at tamilnadubusinesschambers@gmai.com.",
  },
];

const Privacy = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [scroll, setScroll] = useState(0);

  // Scroll Progress
  useEffect(() => {
    const handleScroll = () => {
      const total =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      setScroll((window.scrollY / total) * 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Animation
  useEffect(() => {
    const items = document.querySelectorAll(".fade-in");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="privacy-page">
      {/* SCROLL BAR */}
      <div className="scroll-progress">
        <div className="scroll-bar" style={{ width: `${scroll}%` }}></div>
      </div>

      {/* HERO */}
      <div className="privacy-hero">
  <div className="hero-content">

    {/* LEFT TEXT */}
    <div className="hero-text">
      <span className="hero-badge">Legal</span>
      <h1>Privacy Policy</h1>
      <p>
        We value your trust. This policy explains how we collect, use,
        and safeguard your personal information with full transparency.
      </p>
    </div>

    {/* RIGHT TRUST STRIP */}
    <div className="hero-trust">
      <div className="trust-item">
        <h3>100%</h3>
        <span>Data Protection</span>
      </div>

      <div className="trust-item">
        <h3>0%</h3>
        <span>Data Selling</span>
      </div>

      <div className="trust-item">
        <h3>24/7</h3>
        <span>Security Monitoring</span>
      </div>
    </div>

  </div>
</div>

      {/* FAQ CONTENT */}
      <div className="privacy-container">
        {privacyData.map((item, index) => (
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

export default Privacy;

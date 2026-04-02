import { useState } from "react";
import { motion } from "framer-motion";
import "./FAQ_layout.css";

function FAQLayout({
  title,
  subtitle,
  faqs = []
}) {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <div className="faq-wrapper">

        {/* LEFT SIDE */}
        <motion.div
          className="faq-left"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 dangerouslySetInnerHTML={{ __html: title }} />
          <p>{subtitle}</p>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          className="faq-right"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`faq-item ${activeIndex === index ? "active" : ""}`}
            >
              <div
                className="faq-question"
                onClick={() => toggleFAQ(index)}
              >
                <h4>{faq.question}</h4>
                <span>{activeIndex === index ? "−" : "+"}</span>
              </div>

              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

export default FAQLayout;
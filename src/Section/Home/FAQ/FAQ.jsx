import FAQLayout from "../../../Layout/FAQ/FAQ_layout.jsx";

function FAQ() {
  return (
    <FAQLayout
      title={`TBC <span class="highlight">FAQs</span>`}
      subtitle="Find answers to common questions about our networking organization"

      faqs={[
        {
    question: "What is a business networking organization?",
    answer:
      "A business networking organization helps professionals connect, share referrals, and grow their business through trusted relationships."
  },
  {
    question: "How can I join the network?",
    answer:
      "You can join by filling out the membership form and completing the registration process through our platform."
  },
  {
    question: "What are the benefits of joining?",
    answer:
      "Members gain access to referrals, networking events, training sessions, and collaboration opportunities."
  },
  {
    question: "Is there a membership fee?",
    answer:
      "Yes, a membership fee applies. It varies depending on the plan and services offered."
  },
  {
    question: "Who can join this organization?",
    answer:
      "Entrepreneurs, business owners, freelancers, and professionals from various industries can join."
  },
  {
    question: "How does referral networking work?",
    answer:
      "Members recommend each other’s services, helping generate qualified leads and business growth."
  }
      ]}
    />
  );
}

export default FAQ;
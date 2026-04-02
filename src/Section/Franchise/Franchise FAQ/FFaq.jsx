import FAQLayout from "../../../Layout/FAQ/FAQ_layout.jsx";

function FranchiseFAQ() {
  return (
    <FAQLayout
      title={`TBC <span class="highlight">Franchise FAQs</span>`}
      subtitle="Everything you need to know before starting your franchise"

      faqs={[
        {
          question: "What is TBC Franchise?",
          answer: "It allows you to manage business networking in your district."
        },
        {
  question: "What are the responsibilities of a franchise owner?",
  answer: "You will manage local members, organize networking meetings, and promote business collaborations in your area."
},
{
  question: "Will I receive support from TBC?",
  answer: "Yes, TBC provides branding, marketing guidance, and continuous support to help you grow your network."
},
{
  question: "Can I operate the franchise part-time?",
  answer: "Yes, you can run the franchise alongside your existing business or profession."
},
{
  question: "Is there any renewal or additional cost?",
  answer: "Any renewal or additional charges will be informed transparently as per TBC policies."
},
{
  question: "How long does the approval process take?",
  answer: "Once you apply, the approval process is usually quick and depends on verification of your details."
},
        {
          question: "Who can apply?",
          answer: "Entrepreneurs, business owners, and professionals."
        },
        {
          question: "What is the registration fee?",
          answer: "The registration fee is ₹1000."
        },
        {
          question: "Do I need an office?",
          answer: "Yes, an office or workspace is required."
        }
      ]}
    />
  );
}

export default FranchiseFAQ;
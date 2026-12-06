
import { useState } from "react";
import "./FAQ.css";

const faqItems = [
  {
    question: "Where is Eastwood City located?",
    answer:
      "Eastwood City is a mixed-use development located in Bagumbayan, Quezon City, Philippines.",
  },
  {
    question: "What can I do in Eastwood City?",
    answer:
      "You can explore shopping centers, restaurants, entertainment destinations, outdoor spaces, and various attractions.",
  },
  {
    question: "How can I find the locations of attractions?",
    answer:
      "Visit the Explore section of our website and click on an attraction image to open its location in Google Maps.",
  },
  {
    question: "Are there events and activities in Eastwood City?",
    answer:
      "Eastwood City features outdoor spaces and event venues that host activities such as concerts, festivals, and community gatherings.",
  },
  {
    question: "Is Eastwood City suitable for visitors and families?",
    answer:
      "Yes. Its mix of dining, shopping, entertainment, and outdoor destinations offers different experiences for visitors of various ages.",
  },
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="footer-faq">
      <div className="faq-heading">
        <span className="faq-eyebrow">NEED HELP?</span>
        <h2>Frequently Asked Questions</h2>
        <p>
          Find answers to common questions about exploring Eastwood City.
        </p>
      </div>

      <div className="faq-container">
        {faqItems.map((item, index) => (
          <div
            className={`faq-item ${
              activeIndex === index ? "active" : ""
            }`}
            key={index}
          >
            <button
              className="faq-question"
              onClick={() => toggleFAQ(index)}
              aria-expanded={activeIndex === index}
              aria-controls={`faq-answer-${index}`}
            >
              <span>{item.question}</span>

              <span className="faq-icon" aria-hidden="true">
                +
              </span>
            </button>

            <div
              id={`faq-answer-${index}`}
              className="faq-answer"
              aria-hidden={activeIndex !== index}
            >
              <div className="faq-answer-content">
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;

import React, { useState } from "react";
import "./FAQ.css";

const faqItems = [
  {
    id: 1,
    question: "Which exams does Uluka focus on?",
    answer:
      "Uluka focuses on major government exams like SSC, Railway, NDA, and CDS, and more exams will be added over time.",
  },
  {
    id: 2,
    question: "Is Uluka free or paid?",
    answer:
      "Right now most content is planned to be free, with structured premium courses and test series coming later.",
  },
  {
    id: 3,
    question: "In which language are the videos?",
    answer:
      "Explanations will use simple Hindi with English terms so that exam vocabulary stays familiar.",
  },
  {
    id: 4,
    question: "Do I need an account to use Uluka?",
    answer:
      "You can explore some content without logging in, but creating a free account lets you save progress and get personalized suggestions.",
  },
  {
    id: 5,
    question: "How can I ask doubts?",
    answer:
      "You’ll be able to ask doubts through comments or dedicated doubt channels (WhatsApp/Telegram) linked from inside Uluka.",
  },
];

function FAQ() {
  const [openId, setOpenId] = useState(faqItems[0]?.id || null);

  const toggleItem = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section className="about-section faq-section">
      <h2 className="section-title">FAQ</h2>
      <div className="faq-list">
        {faqItems.map((item) => {
          const isOpen = item.id === openId;
          return (
            <div
              key={item.id}
              className={`faq-item ${isOpen ? "open" : ""}`}
            >
              <button
                className="faq-question"
                onClick={() => toggleItem(item.id)}
              >
                <span>{item.question}</span>
                <span className="faq-icon">{isOpen ? "−" : "+"}</span>
              </button>
              {isOpen && (
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default FAQ;

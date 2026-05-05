import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "1. What services do you offer?",
    a: "I offer a range of digital services including web development, graphic design, motion design, 3D modeling, and video editing. This allows me to handle complete projects from concept to final delivery.",
  },
  {
    q: "2. What kind of clients do you work with?",
    a: "I work with startups, businesses, and individuals from around the world, helping them create high-quality digital products and visual content.",
  },
  {
    q: "3. How does the project process work?",
    a: "We start with a discussion to understand your needs and goals. Then I plan, design, and develop your project while keeping you updated throughout the process. Feedback is always welcome to ensure the final result meets your expectations.",
  },
  {
    q: "4. What are your rates?",
    a: "Rates vary depending on the scope and complexity of the project. I offer flexible pricing to suit different budgets. Reach out with your project details and I'll provide a tailored quote.",
  },
  {
    q: "5. How long does a project take?",
    a: "Timelines depend on the project type and complexity. A simple website might take 1–2 weeks, while a full brand identity or complex app can take several weeks. I always provide a clear timeline upfront.",
  },
];

function FaqItem({ item, index }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      className="faq-item"
      animate={isOpen ? { rotate: [0, -1.5, 1.5, -1, 1, 0] } : {}}
      transition={{ duration: 0.45, ease: "easeInOut" }}
    >
      <button
        className="faq-question"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
      >
        <img src="/golden.png" alt="bullet" className="faq-bullet" />
        <span>{item.q}</span>
        <motion.span
          className="faq-chevron"
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          ▾
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            className="faq-answer"
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
          >
            <p>{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function Faq() {
  return (
    <section className="faqContainer">
      <h2 className="faq-title">FAQ — Your Questions</h2>
      <div className="faq-list">
        {faqs.map((item, i) => (
          <FaqItem key={i} item={item} index={i} />
        ))}
      </div>
    </section>
  );
}

export default Faq;
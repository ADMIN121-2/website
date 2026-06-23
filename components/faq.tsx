"use client";

import { motion } from "framer-motion";

const faqs = [
  {
    question: "Do you offer same day delivery?",
    answer: "Yes, same day delivery is available for selected cakes in Delhi NCR.",
  },
  {
    question: "Can I order a custom cake?",
    answer: "Absolutely. We create custom cakes for birthdays, weddings and special occasions.",
  },
  {
    question: "Do you deliver across Delhi NCR?",
    answer: "Yes, we provide delivery across Delhi, Noida, Gurgaon, Ghaziabad and nearby areas.",
  },
  {
    question: "How much advance notice is needed?",
    answer: "For custom cakes we recommend ordering at least 24-48 hours in advance.",
  },
];

export default function FAQ() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">

      <h2 className="text-5xl font-black text-center">
        Frequently Asked
        <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
          {" "}Questions
        </span>
      </h2>

      <p className="text-center text-gray-400 mt-4">
        Everything you need to know before placing an order
      </p>

      <div className="max-w-4xl mx-auto mt-16 space-y-6">

        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.02 }}
            className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6"
          >
            <h3 className="text-xl font-bold text-white">
              {faq.question}
            </h3>

            <p className="text-gray-400 mt-3">
              {faq.answer}
            </p>
          </motion.div>
        ))}

      </div>

    </section>
  );
}
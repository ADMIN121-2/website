"use client";

import { motion } from "framer-motion";

const stats = [
  { number: "500+", label: "Happy Customers" },
  { number: "1000+", label: "Cakes Delivered" },
  { number: "4.9★", label: "Customer Rating" },
  { number: "24/7", label: "WhatsApp Support" },
];

export default function Stats() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">

      <h2 className="text-5xl font-black text-center">
        Our
        <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
          {" "}Achievements
        </span>
      </h2>

      <p className="text-center text-gray-400 mt-4">
        Numbers that reflect our quality and customer trust
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

        {stats.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8 text-center"
          >
            <h2 className="text-5xl font-black bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              {item.number}
            </h2>

            <p className="mt-3 text-gray-300">
              {item.label}
            </p>
          </motion.div>
        ))}

      </div>

    </section>
  );
}
"use client";

import { motion } from "framer-motion";

const reviews = [
  {
    name: "Rahul",
    review: "Best cake I ever ordered. Fresh and delicious!",
  },
  {
    name: "Priya",
    review: "Beautiful design and on-time delivery.",
  },
  {
    name: "Aman",
    review: "Everyone loved the birthday cake.",
  },
];

export default function Reviews() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">

      <h2 className="text-5xl font-black text-center">
        Customer
        <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
          {" "}Reviews
        </span>
      </h2>

      <div className="grid md:grid-cols-3 gap-8 mt-16">

        {reviews.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8"
          >

            <div className="text-yellow-400 text-xl">
              ⭐⭐⭐⭐⭐
            </div>

            <p className="mt-4 text-gray-300">
              {item.review}
            </p>

            <h4 className="mt-6 font-bold">
              {item.name}
            </h4>

          </motion.div>
        ))}

      </div>

    </section>
  );
}
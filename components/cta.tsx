"use client";

import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="px-6 py-24">

      <motion.div
        whileHover={{ scale: 1.01 }}
        className="max-w-6xl mx-auto rounded-[40px] overflow-hidden relative border border-pink-500/20"
      >

        <div className="absolute inset-0 bg-gradient-to-r from-pink-600/20 to-purple-600/20"></div>

        <div className="absolute top-0 left-0 w-96 h-96 bg-pink-500/20 blur-[160px] rounded-full"></div>

        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 blur-[160px] rounded-full"></div>

        <div className="relative z-10 text-center py-24 px-8">

          <h2 className="text-5xl md:text-6xl font-black">

            Ready To Order

            <span className="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              Your Dream Cake?
            </span>

          </h2>

          <p className="text-gray-300 mt-6 max-w-2xl mx-auto text-lg">
            Freshly baked premium cakes delivered across Delhi NCR.
            Order now and make your celebration unforgettable.
          </p>

          <a
            href="https://wa.me/919999999999"
            target="_blank"
            className="inline-block mt-10 px-10 py-5 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 font-bold text-lg hover:scale-105 transition"
          >
            Order On WhatsApp
          </a>

        </div>

      </motion.div>

    </section>
  );
}
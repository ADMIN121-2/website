"use client";

import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <main className="relative overflow-hidden">

      {/* Background Glow */}

      <div className="absolute top-20 left-10 w-96 h-96 bg-pink-500/20 blur-[180px] rounded-full"></div>

      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 blur-[180px] rounded-full"></div>

      {/* Hero */}

      <section className="max-w-7xl mx-auto px-6 pt-32 pb-20 text-center relative z-10">

        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-8xl font-black"
        >
          Contact
          <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            {" "}Us
          </span>
        </motion.h1>

        <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
          We'd love to hear from you. Order cakes, ask questions,
          or discuss custom cake designs.
        </p>

      </section>

      {/* Contact Grid */}

      <section className="max-w-7xl mx-auto px-6 pb-24">

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Contact Form */}

          <motion.div
            whileHover={{ scale: 1.01 }}
            className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8"
          >

            <h2 className="text-3xl font-bold mb-8">
              Send a Message
            </h2>

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 outline-none"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 outline-none"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 outline-none"
              />

              <textarea
                rows={5}
                placeholder="Tell us about your cake requirement..."
                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 outline-none resize-none"
              />

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 font-bold"
              >
                Send Message
              </button>

            </form>

          </motion.div>

          {/* Contact Info */}

          <div className="space-y-6">

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8"
            >

              <h3 className="text-2xl font-bold">
                WhatsApp Orders
              </h3>

              <p className="text-gray-400 mt-3">
                Fastest way to place your cake order.
              </p>

              <a
                href="https://wa.me/919999999999"
                target="_blank"
                className="inline-block mt-5 px-6 py-3 rounded-xl bg-green-600 hover:bg-green-700 transition"
              >
                Chat on WhatsApp
              </a>

            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8"
            >

              <h3 className="text-2xl font-bold">
                Call Us
              </h3>

              <p className="text-gray-400 mt-3">
                +91 9999999999
              </p>

            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8"
            >

              <h3 className="text-2xl font-bold">
                Email
              </h3>

              <p className="text-gray-400 mt-3">
                hello@bakenest.in
              </p>

            </motion.div>

          </div>

        </div>

      </section>

      {/* Delhi NCR Coverage */}

      <section className="max-w-7xl mx-auto px-6 pb-24">

        <h2 className="text-5xl font-black text-center">
          Delivery
          <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            {" "}Coverage
          </span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          {["Delhi", "Noida", "Gurgaon", "Ghaziabad"].map((city) => (
            <motion.div
              key={city}
              whileHover={{ scale: 1.05 }}
              className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8 text-center"
            >
              <h3 className="text-2xl font-bold">
                {city}
              </h3>
            </motion.div>
          ))}

        </div>

      </section>

      {/* Business Hours */}

      <section className="max-w-5xl mx-auto px-6 pb-24">

        <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-10 text-center">

          <h2 className="text-4xl font-black">
            Business Hours
          </h2>

          <p className="text-gray-400 mt-5">
            Monday - Sunday
          </p>

          <p className="text-2xl font-bold mt-2">
            9:00 AM - 10:00 PM
          </p>

        </div>

      </section>

      {/* Map Placeholder */}

      <section className="max-w-7xl mx-auto px-6 pb-32">

        <div className="h-[400px] rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl flex items-center justify-center">

          <h2 className="text-3xl font-bold text-gray-400">
            Google Map Location
          </h2>

        </div>

      </section>

    </main>
  );
}
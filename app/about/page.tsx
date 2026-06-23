"use client";

import { motion } from "framer-motion";
import { Cake, Heart, Rocket, Star } from "lucide-react";

const stats = [
  { number: "500+", label: "Happy Customers" },
  { number: "1000+", label: "Cakes Delivered" },
  { number: "4.9★", label: "Customer Rating" },
  { number: "24/7", label: "WhatsApp Support" },
];

const timeline = [
  {
    year: "2024",
    title: "Bake Nest Started",
    desc: "Started with a passion for creating premium cakes.",
  },
  {
    year: "2025",
    title: "Delhi NCR Expansion",
    desc: "Expanded cake delivery across Delhi NCR.",
  },
  {
    year: "2026",
    title: "Custom Cake Studio",
    desc: "Offering designer and theme-based cakes.",
  },
  {
    year: "Future",
    title: "Online Ordering",
    desc: "Full online ordering and payment system.",
  },
];

const features = [
  {
    icon: Cake,
    title: "Premium Ingredients",
    desc: "Fresh and high-quality ingredients in every cake.",
  },
  {
    icon: Heart,
    title: "Made With Love",
    desc: "Every cake is crafted with passion and care.",
  },
  {
    icon: Rocket,
    title: "Fast Delivery",
    desc: "Quick delivery across Delhi NCR.",
  },
  {
    icon: Star,
    title: "Customer Favorite",
    desc: "Loved by hundreds of happy customers.",
  },
];

export default function AboutPage() {
  return (
    <main className="relative overflow-hidden">

      {/* Glow Effects */}

      <div className="absolute top-20 left-10 w-96 h-96 bg-pink-500/20 blur-[180px] rounded-full"></div>

      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 blur-[180px] rounded-full"></div>

      {/* HERO */}

      <section className="max-w-7xl mx-auto px-6 pt-32 pb-24 text-center relative z-10">

        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-8xl font-black"
        >
          About
          <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            {" "}Bake Nest
          </span>
        </motion.h1>

        <p className="max-w-3xl mx-auto text-gray-400 text-lg mt-8">
          Crafting sweet memories with premium cakes, desserts and
          custom creations delivered fresh across Delhi NCR.
        </p>

      </section>

      {/* STORY */}

      <section className="max-w-6xl mx-auto px-6 pb-24">

        <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-10">

          <h2 className="text-5xl font-black text-center">
            Our Story
          </h2>

          <p className="text-gray-300 mt-8 leading-8 text-center max-w-4xl mx-auto">
            Bake Nest was created with one simple mission:
            to make celebrations sweeter. From birthdays and anniversaries
            to weddings and corporate events, we create handcrafted cakes
            that not only look stunning but taste unforgettable.
            Every order is prepared using premium ingredients and
            delivered fresh across Delhi NCR.
          </p>

        </div>

      </section>

      {/* MISSION & VISION */}

      <section className="max-w-7xl mx-auto px-6 pb-24">

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-10">
            <h2 className="text-4xl font-black">
              Mission
            </h2>

            <p className="text-gray-400 mt-5 leading-7">
              To deliver premium cakes and desserts that create
              unforgettable memories for every celebration.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-10">
            <h2 className="text-4xl font-black">
              Vision
            </h2>

            <p className="text-gray-400 mt-5 leading-7">
              To become the most loved premium bakery brand
              across Delhi NCR and beyond.
            </p>
          </div>

        </div>

      </section>

      {/* STATS */}

      <section className="max-w-7xl mx-auto px-6 pb-24">

        <h2 className="text-5xl font-black text-center mb-16">
          Our
          <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            {" "}Achievements
          </span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center backdrop-blur-xl"
            >
              <h3 className="text-5xl font-black bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                {item.number}
              </h3>

              <p className="mt-3 text-gray-300">
                {item.label}
              </p>
            </motion.div>
          ))}

        </div>

      </section>

      {/* TIMELINE */}

      <section className="max-w-5xl mx-auto px-6 pb-24">

        <h2 className="text-5xl font-black text-center mb-16">
          Our Journey
        </h2>

        <div className="space-y-8">

          {timeline.map((item, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl"
            >
              <span className="text-pink-400 font-bold">
                {item.year}
              </span>

              <h3 className="text-2xl font-bold mt-2">
                {item.title}
              </h3>

              <p className="text-gray-400 mt-3">
                {item.desc}
              </p>
            </div>
          ))}

        </div>

      </section>

      {/* WHY LOVE US */}

      <section className="max-w-7xl mx-auto px-6 pb-24">

        <h2 className="text-5xl font-black text-center mb-16">
          Why Customers Love Us
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl"
              >
                <Icon size={40} />

                <h3 className="text-xl font-bold mt-5">
                  {item.title}
                </h3>

                <p className="text-gray-400 mt-3">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}

        </div>

      </section>

      {/* FINAL CTA */}

      <section className="max-w-5xl mx-auto px-6 pb-32">

        <div className="bg-white/5 border border-white/10 rounded-3xl p-12 text-center backdrop-blur-xl">

          <h2 className="text-5xl font-black">
            Let's Create Your
            <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              {" "}Dream Cake
            </span>
          </h2>

          <p className="text-gray-400 mt-5">
            Contact us today and make your celebration unforgettable.
          </p>

          <a
            href="https://wa.me/919999999999"
            target="_blank"
            className="inline-block mt-8 px-8 py-4 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 font-bold hover:scale-105 transition"
          >
            Order on WhatsApp
          </a>

        </div>

      </section>

    </main>
  );
}
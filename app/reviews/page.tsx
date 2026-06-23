"use client";

import { motion } from "framer-motion";

const reviews = [
  {
    name: "Rahul Sharma",
    review:
      "Amazing cake quality and super fast delivery. Everyone loved the taste.",
  },
  {
    name: "Priya Verma",
    review:
      "The custom birthday cake looked exactly like the design I requested.",
  },
  {
    name: "Aman Gupta",
    review:
      "Fresh, delicious and beautifully packed. Highly recommended.",
  },
  {
    name: "Sneha Kapoor",
    review:
      "Best bakery experience I've had in Delhi NCR.",
  },
  {
    name: "Vikas Singh",
    review:
      "Ordered for my anniversary and it was absolutely perfect.",
  },
  {
    name: "Neha Jain",
    review:
      "Premium quality and excellent customer support.",
  },
  {
    name: "Rohan Mehta",
    review:
      "Cake was fresh and delivered exactly on time.",
  },
  {
    name: "Anjali Arora",
    review:
      "Loved the presentation and taste. Will order again.",
  },
];

export default function ReviewsPage() {
  return (
    <main className="relative overflow-hidden">

      {/* Glow Effects */}

      <div className="absolute top-20 left-10 w-96 h-96 bg-pink-500/20 blur-[180px] rounded-full"></div>

      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 blur-[180px] rounded-full"></div>

      {/* Hero */}

      <section className="max-w-7xl mx-auto px-6 pt-32 pb-20 text-center relative z-10">

        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-8xl font-black"
        >
          Customer
          <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            {" "}Reviews
          </span>
        </motion.h1>

        <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
          Thousands of happy moments created with Bake Nest.
        </p>

      </section>

      {/* Rating Banner */}

      <section className="max-w-5xl mx-auto px-6 pb-24">

        <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-12 text-center">

          <div className="text-6xl mb-4">
            ⭐
          </div>

          <h2 className="text-7xl font-black bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            4.9
          </h2>

          <p className="text-xl mt-4 text-gray-300">
            Average Customer Rating
          </p>

          <p className="text-gray-400 mt-2">
            Based on 500+ happy customers
          </p>

        </div>

      </section>

      {/* Review Stats */}

      <section className="max-w-7xl mx-auto px-6 pb-24">

        <div className="grid md:grid-cols-4 gap-8">

          {[
            { value: "500+", label: "Happy Customers" },
            { value: "1000+", label: "Orders Delivered" },
            { value: "98%", label: "Repeat Customers" },
            { value: "4.9★", label: "Average Rating" },
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center backdrop-blur-xl"
            >
              <h3 className="text-5xl font-black bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                {item.value}
              </h3>

              <p className="mt-3 text-gray-300">
                {item.label}
              </p>
            </motion.div>
          ))}

        </div>

      </section>

      {/* Reviews Grid */}

      <section className="max-w-7xl mx-auto px-6 pb-24">

        <h2 className="text-5xl font-black text-center mb-16">
          What Our Customers Say
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {reviews.map((review, index) => (
            <motion.div
              key={index}
              whileHover={{
                scale: 1.05,
                y: -8,
              }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl"
            >

              <div className="text-yellow-400 text-xl">
                ⭐⭐⭐⭐⭐
              </div>

              <p className="mt-4 text-gray-300">
                {review.review}
              </p>

              <h3 className="mt-6 font-bold text-lg">
                {review.name}
              </h3>

            </motion.div>
          ))}

        </div>

      </section>

      {/* Customer Photos Placeholder */}

      <section className="max-w-7xl mx-auto px-6 pb-24">

        <h2 className="text-5xl font-black text-center mb-16">
          Customer Moments
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-72 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-500"
            >
              Customer Photo
            </div>
          ))}

        </div>

      </section>

      {/* Video Review Placeholder */}

      <section className="max-w-5xl mx-auto px-6 pb-24">

        <div className="h-[400px] rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 text-2xl backdrop-blur-xl">
          Video Review Section
        </div>

      </section>

      {/* CTA */}

      <section className="max-w-5xl mx-auto px-6 pb-32">

        <div className="bg-white/5 border border-white/10 rounded-3xl p-12 text-center backdrop-blur-xl">

          <h2 className="text-5xl font-black">
            Ready To Taste
            <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              {" "}The Difference?
            </span>
          </h2>

          <p className="text-gray-400 mt-5">
            Join hundreds of happy customers across Delhi NCR.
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
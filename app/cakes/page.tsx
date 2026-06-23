"use client";

import { motion } from "framer-motion";

const cakes = [
  {
    name: "Chocolate Truffle",
    price: "₹699",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    badge: "Best Seller",
  },
  {
    name: "Red Velvet",
    price: "₹799",
    image:
      "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=80",
    badge: "Popular",
  },
  {
    name: "Black Forest",
    price: "₹649",
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80",
    badge: "Hot",
  },
  {
    name: "Butterscotch",
    price: "₹749",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80",
    badge: "New",
  },
  {
    name: "Custom Theme Cake",
    price: "₹1499",
    image:
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=80",
    badge: "Premium",
  },
  {
    name: "Fruit Cake",
    price: "₹899",
    image:
      "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=800&q=80",
    badge: "Fresh",
  },
  {
    name: "KitKat Cake",
    price: "₹999",
    image:
      "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?auto=format&fit=crop&w=800&q=80",
    badge: "Trending",
  },
  {
    name: "Birthday Special",
    price: "₹1299",
    image:
      "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=800&q=80",
    badge: "Special",
  },
];

export default function CakesPage() {
  return (
    <main className="relative overflow-hidden">

      {/* BACKGROUND GLOWS */}

      <div className="absolute top-20 left-10 w-96 h-96 bg-pink-500/20 blur-[180px] rounded-full"></div>

      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 blur-[180px] rounded-full"></div>

      {/* HERO */}

      <section className="max-w-7xl mx-auto px-6 pt-32 pb-20 text-center relative z-10">

        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-8xl font-black"
        >
          Our
          <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            {" "}Cakes
          </span>
        </motion.h1>

        <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
          Discover handcrafted premium cakes made with love and
          delivered fresh across Delhi NCR.
        </p>

      </section>

      {/* CATEGORY BUTTONS */}

      <section className="max-w-7xl mx-auto px-6">

        <div className="flex flex-wrap justify-center gap-4 mb-16">

          <button className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 font-semibold">
            All Cakes
          </button>

          <button className="px-6 py-3 rounded-full border border-white/20 hover:bg-white/10">
            Birthday
          </button>

          <button className="px-6 py-3 rounded-full border border-white/20 hover:bg-white/10">
            Wedding
          </button>

          <button className="px-6 py-3 rounded-full border border-white/20 hover:bg-white/10">
            Custom
          </button>

          <button className="px-6 py-3 rounded-full border border-white/20 hover:bg-white/10">
            Premium
          </button>

        </div>

      </section>

      {/* CAKE GRID */}

      <section className="max-w-7xl mx-auto px-6 pb-24">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {cakes.map((cake, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{
                scale: 1.05,
                y: -10,
              }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden"
            >

              <div className="relative">

                <img
                  src={cake.image}
                  alt={cake.name}
                  className="w-full h-64 object-cover"
                />

                <span className="absolute top-4 left-4 bg-pink-500 text-white text-sm px-3 py-1 rounded-full">
                  {cake.badge}
                </span>

              </div>

              <div className="p-6">

                <div className="text-yellow-400">
                  ⭐⭐⭐⭐⭐
                </div>

                <h3 className="text-2xl font-bold mt-3">
                  {cake.name}
                </h3>

                <p className="text-pink-300 text-xl mt-2 font-semibold">
                  {cake.price}
                </p>

                <button className="mt-5 w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 hover:scale-105 transition">
                  Order Now
                </button>

              </div>

            </motion.div>
          ))}

        </div>

      </section>

      {/* CTA */}

      <section className="max-w-5xl mx-auto px-6 pb-32">

        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-12 text-center">

          <h2 className="text-5xl font-black">
            Need a
            <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              {" "}Custom Cake?
            </span>
          </h2>

          <p className="text-gray-400 mt-5">
            Share your design and we'll create a unique cake
            specially for your celebration.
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
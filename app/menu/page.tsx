"use client";

import { motion } from "framer-motion";

const menuCategories = [
  {
    title: "Premium Cakes",
    items: [
      { name: "Chocolate Truffle", price: "₹699" },
      { name: "Red Velvet", price: "₹799" },
      { name: "Black Forest", price: "₹649" },
      { name: "Butterscotch Cake", price: "₹749" },
    ],
  },
  {
    title: "Cupcakes",
    items: [
      { name: "Chocolate Cupcake", price: "₹99" },
      { name: "Vanilla Cupcake", price: "₹89" },
      { name: "Red Velvet Cupcake", price: "₹119" },
      { name: "Oreo Cupcake", price: "₹129" },
    ],
  },
  {
    title: "Pastries",
    items: [
      { name: "Chocolate Pastry", price: "₹129" },
      { name: "Pineapple Pastry", price: "₹109" },
      { name: "Black Forest Pastry", price: "₹119" },
      { name: "Strawberry Pastry", price: "₹139" },
    ],
  },
  {
    title: "Cookies",
    items: [
      { name: "Choco Chip Cookies", price: "₹199" },
      { name: "Butter Cookies", price: "₹179" },
      { name: "Oatmeal Cookies", price: "₹229" },
      { name: "Nut Cookies", price: "₹249" },
    ],
  },
  {
    title: "Desserts",
    items: [
      { name: "Brownie", price: "₹149" },
      { name: "Chocolate Mousse", price: "₹199" },
      { name: "Tiramisu", price: "₹249" },
      { name: "Cheesecake Slice", price: "₹299" },
    ],
  },
  {
    title: "Beverages",
    items: [
      { name: "Cold Coffee", price: "₹149" },
      { name: "Hot Chocolate", price: "₹179" },
      { name: "Cappuccino", price: "₹169" },
      { name: "Milkshake", price: "₹199" },
    ],
  },
];

export default function MenuPage() {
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
          Our
          <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            {" "}Menu
          </span>
        </motion.h1>

        <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
          Freshly baked cakes, pastries, desserts and beverages
          crafted with premium ingredients.
        </p>

      </section>

      {/* Menu Categories */}

      <section className="max-w-7xl mx-auto px-6 pb-24">

        <div className="grid lg:grid-cols-2 gap-8">

          {menuCategories.map((category, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl"
            >

              <h2 className="text-3xl font-black mb-8 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                {category.title}
              </h2>

              <div className="space-y-5">

                {category.items.map((item, i) => (
                  <div
                    key={i}
                    className="flex justify-between border-b border-white/10 pb-3"
                  >
                    <span className="text-gray-200">
                      {item.name}
                    </span>

                    <span className="text-pink-300 font-bold">
                      {item.price}
                    </span>
                  </div>
                ))}

              </div>

            </motion.div>
          ))}

        </div>

      </section>

      {/* Best Sellers */}

      <section className="max-w-7xl mx-auto px-6 pb-24">

        <h2 className="text-5xl font-black text-center mb-16">
          Best
          <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            {" "}Sellers
          </span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {[
            "Chocolate Truffle",
            "Red Velvet",
            "Custom Theme Cake",
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center backdrop-blur-xl"
            >

              <div className="text-yellow-400 text-2xl">
                ⭐⭐⭐⭐⭐
              </div>

              <h3 className="text-2xl font-bold mt-4">
                {item}
              </h3>

              <p className="text-gray-400 mt-3">
                Customer Favorite
              </p>

            </motion.div>
          ))}

        </div>

      </section>

      {/* CTA */}

      <section className="max-w-5xl mx-auto px-6 pb-32">

        <div className="bg-white/5 border border-white/10 rounded-3xl p-12 text-center backdrop-blur-xl">

          <h2 className="text-5xl font-black">
            Ready To
            <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              {" "}Order?
            </span>
          </h2>

          <p className="text-gray-400 mt-5">
            Contact us on WhatsApp and place your order instantly.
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
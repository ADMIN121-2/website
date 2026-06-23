"use client";

import { motion } from "framer-motion";

const galleryImages = [
  {
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80",
    title: "Chocolate Truffle",
  },
  {
    image:
      "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=1200&q=80",
    title: "Red Velvet Cake",
  },
  {
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1200&q=80",
    title: "Black Forest",
  },
  {
    image:
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=1200&q=80",
    title: "Designer Cake",
  },
  {
    image:
      "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=1200&q=80",
    title: "Birthday Cake",
  },
  {
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=80",
    title: "Premium Fruit Cake",
  },
  {
    image:
      "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=1200&q=80",
    title: "Vanilla Cake",
  },
  {
    image:
      "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?auto=format&fit=crop&w=1200&q=80",
    title: "KitKat Cake",
  },
];

export default function GalleryPage() {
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
          Cake
          <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            {" "}Gallery
          </span>
        </motion.h1>

        <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
          Explore our premium cake creations crafted for birthdays,
          weddings, anniversaries and special occasions.
        </p>

      </section>

      {/* Filter Buttons */}

      <section className="max-w-7xl mx-auto px-6">

        <div className="flex flex-wrap justify-center gap-4 mb-16">

          <button className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-600">
            All
          </button>

          <button className="px-6 py-3 rounded-full border border-white/20 hover:bg-white/10">
            Birthday
          </button>

          <button className="px-6 py-3 rounded-full border border-white/20 hover:bg-white/10">
            Wedding
          </button>

          <button className="px-6 py-3 rounded-full border border-white/20 hover:bg-white/10">
            Anniversary
          </button>

          <button className="px-6 py-3 rounded-full border border-white/20 hover:bg-white/10">
            Custom
          </button>

        </div>

      </section>

      {/* Gallery Grid */}

      <section className="max-w-7xl mx-auto px-6 pb-24">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {galleryImages.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.04,
                y: -10,
              }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl"
            >

              <img
                src={item.image}
                alt={item.title}
                className="w-full h-80 object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-500 flex items-end">

                <div className="p-6">

                  <h3 className="text-2xl font-bold text-white">
                    {item.title}
                  </h3>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </section>

      {/* CTA */}

      <section className="max-w-5xl mx-auto px-6 pb-32">

        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-12 text-center">

          <h2 className="text-5xl font-black">

            Want Your Own

            <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              {" "}Custom Cake?
            </span>

          </h2>

          <p className="text-gray-400 mt-5">
            Share your idea and we'll create a unique masterpiece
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
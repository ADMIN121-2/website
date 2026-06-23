"use client";

import { motion } from "framer-motion";

const galleryImages = [
  "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=900&q=80",
];

export default function GalleryPreview() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">

      <h2 className="text-5xl font-black text-center">
        Cake
        <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
          {" "}Gallery
        </span>
      </h2>

      <p className="text-center text-gray-400 mt-4">
        A glimpse of our premium creations
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

        {galleryImages.map((img, index) => (
          <motion.div
            key={index}
            whileHover={{
              scale: 1.05,
              y: -10,
            }}
            className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl"
          >
            <div className="overflow-hidden">
              <img
                src={img}
                alt="Cake"
                className="w-full h-80 object-cover transition duration-700 group-hover:scale-110"
              />
            </div>
          </motion.div>
        ))}

      </div>

      <div className="text-center mt-14">

        <a
          href="/gallery"
          className="inline-block px-8 py-4 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 font-bold hover:scale-105 transition"
        >
          View Full Gallery
        </a>

      </div>

    </section>
  );
}
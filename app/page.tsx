"use client";

import { motion } from "framer-motion";
import WhyChooseUs from "../components/whychooseus";
import Stats from "../components/stats";
import Reviews from "../components/reviews";
import GalleryPreview from "../components/gallerypreview";
import FAQ from "../components/faq";
import CTA from "../components/cta";
import FloatingWhatsapp from "../components/floatingwhatsapp";
const cakes = [
  {
    name: "Chocolate Truffle",
    price: "₹699",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Red Velvet",
    price: "₹799",
    image:
      "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Black Forest",
    price: "₹649",
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Custom Cake",
    price: "₹1199",
    image:
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Home() {
  return (
    <main>

      {/* HERO SECTION */}

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, 60, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
          }}
          className="absolute top-10 left-10 w-80 h-80 bg-pink-500/20 rounded-full blur-[140px]"
        />

        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, -60, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
          }}
          className="absolute bottom-10 right-10 w-80 h-80 bg-purple-500/20 rounded-full blur-[140px]"
        />

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="px-4 py-2 rounded-full border border-pink-500/30 bg-white/5 text-pink-300">
              Premium Bakery • Delhi NCR
            </span>

            <h1 className="mt-6 text-6xl md:text-8xl font-black leading-tight">
              Bake
              <span className="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                Nest
              </span>
            </h1>

            <p className="mt-8 text-xl text-gray-300 max-w-xl">
              Fresh homemade cakes, pastries and desserts crafted
              with love and delivered across Delhi NCR.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <a
                href="/cakes"
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 font-bold hover:scale-105 transition"
              >
                Explore Cakes
              </a>

              <a
                href="/menu"
                className="px-8 py-4 rounded-xl border border-white/20 hover:bg-white/10 transition"
              >
                View Menu
              </a>

            </div>
          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="grid grid-cols-2 gap-5"
          >

            <img
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80"
              alt="Cake"
              className="rounded-3xl h-72 object-cover shadow-2xl"
            />

            <img
              src="https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=80"
              alt="Cake"
              className="rounded-3xl h-72 object-cover shadow-2xl mt-12"
            />

            <img
              src="https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80"
              alt="Cake"
              className="rounded-3xl h-72 object-cover shadow-2xl"
            />

            <img
              src="https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=80"
              alt="Cake"
              className="rounded-3xl h-72 object-cover shadow-2xl mt-12"
            />

          </motion.div>

        </div>

      </section>

      {/* BEST SELLERS */}

      <section className="max-w-7xl mx-auto px-6 py-24">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >

          <h2 className="text-5xl font-black text-center">

            Best

            <span className="bg-gradient-to-r from-pink-400 to-purple-400 text-transparent bg-clip-text">
              {" "}Sellers
            </span>

          </h2>

          <p className="text-center text-gray-400 mt-4">
            Most loved cakes by our customers
          </p>

        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          {cakes.map((cake, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.05,
                y: -10,
              }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden"
            >

              <img
                src={cake.image}
                alt={cake.name}
                className="w-full h-60 object-cover"
              />

              <div className="p-6">

                <div className="text-yellow-400 mb-2">
                  ⭐⭐⭐⭐⭐
                </div>

                <h3 className="text-2xl font-bold">
                  {cake.name}
                </h3>

                <p className="mt-2 text-pink-300 text-xl font-semibold">
                  {cake.price}
                </p>

                <button className="mt-5 w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 hover:opacity-90 transition">
                  Order Now
                </button>

              </div>

            </motion.div>
          ))}

        </div>

      </section>
      
      <WhyChooseUs />

      <Stats />

      <Reviews />

      <GalleryPreview />

      <FAQ />

      <CTA />

      <FloatingWhatsapp />

    </main>
  );
}
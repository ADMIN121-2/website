"use client";

import { motion } from "framer-motion";
import { Cake, Truck, Sparkles, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: Cake,
    title: "Fresh Ingredients",
    desc: "Premium quality ingredients in every cake.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    desc: "Quick delivery across Delhi NCR.",
  },
  {
    icon: Sparkles,
    title: "Custom Designs",
    desc: "Unique cakes made just for your occasion.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Guaranteed",
    desc: "Freshness and taste you can trust.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <h2 className="text-5xl font-black text-center">
        Why Choose{" "}
        <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
          Bake Nest
        </span>
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
        {features.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl"
            >
              <Icon size={40} />
              <h3 className="mt-4 text-xl font-bold">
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
  );
}
"use client";

import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div className="fixed inset-0 bg-[#0f0a1f] flex items-center justify-center z-[99999]">

      <div className="text-center">

        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 0.8,
          }}
          className="text-6xl md:text-8xl font-black"
        >
          <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            Bake Nest
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, 1, 0.5, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="text-gray-400 mt-6 text-lg"
        >
          Crafting Sweet Memories...
        </motion.p>

        <motion.div
          initial={{ width: 0 }}
          animate={{
            width: "220px",
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
          className="h-1 mx-auto mt-8 rounded-full bg-gradient-to-r from-pink-500 to-purple-600"
        />

      </div>

    </div>
  );
}
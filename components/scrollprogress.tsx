"use client";

import { motion, useScroll } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 z-[9999] bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-600 origin-left"
      style={{
        scaleX: scrollYProgress,
      }}
    />
  );
}
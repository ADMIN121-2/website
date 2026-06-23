"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Cakes", href: "/cakes" },
    { name: "Menu", href: "/menu" },
    { name: "Gallery", href: "/gallery" },
    { name: "Reviews", href: "/reviews" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#0f0a1f]/80 border-b border-pink-500/20">

        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

          {/* Logo */}

          <Link
            href="/"
            className="text-3xl font-black bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent"
          >
            Bake Nest
          </Link>

          {/* Desktop Menu */}

          <div className="hidden md:flex items-center gap-8 text-white">

            {navLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="hover:text-pink-400 transition"
              >
                {item.name}
              </Link>
            ))}

          </div>

          {/* Mobile Button */}

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white"
          >
            {isOpen ? <X size={30} /> : <Menu size={30} />}
          </button>

        </div>

      </nav>

      {/* Mobile Menu */}

      <AnimatePresence>

        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 right-0 w-[80%] h-screen z-50 bg-[#120a24] border-l border-pink-500/20 backdrop-blur-xl"
          >

            <div className="flex justify-end p-6">

              <button
                onClick={() => setIsOpen(false)}
                className="text-white"
              >
                <X size={32} />
              </button>

            </div>

            <div className="flex flex-col gap-6 px-8 mt-10">

              {navLinks.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-xl font-semibold text-white hover:text-pink-400 transition"
                >
                  {item.name}
                </Link>
              ))}

            </div>

          </motion.div>
        )}

      </AnimatePresence>
    </>
  );
}
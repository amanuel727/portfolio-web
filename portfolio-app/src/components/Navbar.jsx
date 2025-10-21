import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      className="bg-transparent"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="flex justify-end items-center gap-6">
        {/* Desktop Links */}
        <ul className="hidden md:flex space-x-8 text-gray-900 dark:text-gray-800 font-medium">
          <li>
            <a href="#hero" className="hover:text-gray-100 transition">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-gray-100 transition">
              About
            </a>
          </li>
          <li>
            <a href="#projects" className="hover:text-gray-100 transition">
              Projects
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-gray-100 transition">
              Contact
            </a>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-700 dark:text-gray-200 hover:text-indigo-500 transition"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu (Animated) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white/90 dark:bg-gray-900/90 shadow-md mt-2 rounded-xl"
          >
            <ul className="flex flex-col items-center py-4 space-y-4 text-gray-800 dark:text-gray-900 font-medium">
              <li>
                <a
                  href="#hero"
                  className="hover:text-indigo-500 transition"
                  onClick={() => setIsOpen(false)}
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="hover:text-indigo-500 transition"
                  onClick={() => setIsOpen(false)}
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="hover:text-indigo-500 transition"
                  onClick={() => setIsOpen(false)}
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-indigo-500 transition"
                  onClick={() => setIsOpen(false)}
                >
                  Contact
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

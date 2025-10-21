import React, { useState, useEffect } from "react";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import logo from "./assets/logo.png";
import { Sun, Moon } from "lucide-react";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className="font-sans text-gray-900  dark:text-gray-900 transition-colors duration-500">
      {/* Sticky Navbar */}
      <nav className="fixed w-full top-0 z-50 backdrop-blur-md py-3 px-6 md:px-12 flex justify-between items-center transition-colors duration-500">
        {/* Left: Logo + Name */}
        <div className="flex items-center space-x-3">
          <img
            src={logo}
            alt="AG Logo"
            className="w-10 h-10 rounded-full object-contain"
          />
          <h1 className="text-lg md:text-xl font-semibold text-gray-800 dark:text-gray-100 tracking-wide">
            <span className="text-indigo-700">Amanuel G</span>
            <span className="text-gray-600 dark:text-gray-950">
              &nbsp;|&nbsp;Frontend Developer & AI Builder
            </span>
          </h1>
        </div>

        {/* Right: Navbar + Toggle */}
        <div className="flex items-center gap-6">
          <Navbar />
          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </nav>

      {/* Sections */}
      <main className="pt-24">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>

      {/* Footer */}
      <footer>
        <Footer />
      </footer>
    </div>
  );
}

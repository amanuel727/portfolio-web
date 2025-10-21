import React from "react";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

export default function Hero() {
  const particlesInit = async (engine) => {
    await loadFull(engine);
  };

  return (
    <section
      id="hero"
      className="relative h-screen flex items-center justify-center text-center overflow-hidden dark:text-gray-900"
    >
      {/* Particles background */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        className="absolute inset-0"
        options={{
          background: { color: "transparent" },
          particles: {
            number: { value: 50 },
            size: { value: 3 },
            move: { enable: true, speed: 1 },
            opacity: { value: 0.7 },
            links: { enable: true, color: "#ffffff" },
          },
        }}
      />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 px-6"
      >
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Hi, I’m <span className="text-indigo-800">Amanuel</span>
        </h1>

        <h2 className="text-2xl md:text-3xl font-medium mb-6">
          I{" "}
          <span className="text-gray-800 font-semibold">
            <Typewriter
              words={[
                "build AI-powered apps",
                "design modern web experiences",
                "develop interactive UIs",
                "solve real-world problems with code",
              ]}
              loop={true}
              cursor
              cursorStyle="|"
              typeSpeed={60}
              deleteSpeed={40}
              delaySpeed={2000}
            />
          </span>
        </h2>

        <motion.a
          href="#projects"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="px-6 py-3 rounded-full bg-indigo-500 text-white font-semibold shadow-lg hover:bg-indigo-700 transition"
        >
          View My Work
        </motion.a>
      </motion.div>
    </section>
  );
}

import React from "react";
import { motion } from "framer-motion";
import { Code2, Brain, Rocket, Palette, Cpu, Layers } from "lucide-react";

const skills = [
  { icon: <Code2 size={28} />, name: "Frontend Development" },
  { icon: <Brain size={28} />, name: "AI & Chatbots" },
  { icon: <Rocket size={28} />, name: "Startup Mindset" },
  { icon: <Palette size={28} />, name: "UI/UX Design" },
  { icon: <Cpu size={28} />, name: "Problem Solving" },
  { icon: <Layers size={28} />, name: "System Thinking" },
];

const timeline = [
  { year: "2023", text: "Started coding journey" },
  { year: "2024", text: "Learned React, Tailwind, and AI fundamentals" },
  { year: "2025", text: "Building AI apps & professional portfolio" },
];

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen py-20 px-6 md:px-12 text-gray-900 dark:text-gray-900"
    >
      <div className="max-w-5xl mx-auto text-center">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-6"
        >
          About <span className="text-indigo-600">Me</span>
        </motion.h2>

        {/* Intro */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-lg text-gray-600 dark:text-gray-800 max-w-2xl mx-auto mb-12"
        >
          I’m a passionate developer who loves blending{" "}
          <span className="font-semibold">AI, interactivity, and clean design</span>.
          My goal is to build apps that don’t just work — they feel alive ✨
        </motion.p>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-16">
          {skills.map((skill, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.08 }}
              className="p-6 rounded-2xl bg-white dark:bg-gray-300 shadow-md hover:shadow-xl transition flex flex-col items-center gap-3"
            >
              <span className="text-indigo-500">{skill.icon}</span>
              <span className="font-medium">{skill.name}</span>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative border-l-4 border-indigo-500 pl-6 text-left max-w-xl mx-auto">
          {timeline.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <h3 className="text-xl font-bold">{item.year}</h3>
              <p className="text-gray-600 dark:text-gray-900">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

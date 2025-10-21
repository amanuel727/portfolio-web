import React from "react";
import { motion } from "framer-motion";

const skills = ["React", "Tailwind CSS", "JavaScript", "python", "Node.js", "Git", "Framer Motion"];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-white dark:bg-gray-800">
      <h2 className="text-3xl font-bold mb-12 text-center">Skills</h2>

      <motion.div
        className="flex flex-wrap justify-center gap-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.06 } },
        }}
      >
        {skills.map((skill, i) => (
          <motion.div
            key={skill}
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: { opacity: 1, y: 0 },
            }}
            whileHover={{ scale: 1.06 }}
            className="px-6 py-4 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100 rounded-xl shadow cursor-default"
          >
            {skill}
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

import React from "react";
import { motion } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export default function ProjectCard({ project, onClick }) {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ scale: 1.03 }}
      className="p-6 rounded-xl shadow-md cursor-pointer hover:shadow-lg transition"
      onClick={() => onClick(project)}
    >
      <div className="h-40 w-full rounded-md overflow-hidden mb-4">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
        />
      </div>

      <h3 className="text-xl font-semibold text-blue-600 text-center">{project.title}</h3>
      <p className="mt-3 text-gray-600 dark:text-gray-300 text-sm line-clamp-3">
        {project.desc}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.tech.slice(0, 4).map((t) => (
          <span
            key={t}
            className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-md"
          >
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

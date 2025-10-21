import React from "react";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      className="py-8 text-center"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <p>{new Date().getFullYear()} Amanuel Gebregergs — Frontend Developer & AI Builder.</p>
      <p>Built With React.</p>
    </motion.footer>
  );
}

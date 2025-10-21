import React from "react";
import { motion } from "framer-motion";
import {
  FaWhatsapp,
  FaGithub,
  FaXTwitter,
  FaFacebook,
  FaLinkedin,
  FaTelegram,
} from "react-icons/fa6";

export default function Contact() {
  const socials = [
    { name: "WhatsApp", icon: <FaWhatsapp />, url: "https://wa.me/251901760170" },
    { name: "GitHub", icon: <FaGithub />, url: "https://github.com/amanuel727" },
    { name: "X", icon: <FaXTwitter />, url: "https://x.com/Amanuel621" },
    { name: "Facebook", icon: <FaFacebook />, url: "https://facebook.com/yourusername" },
    { name: "LinkedIn", icon: <FaLinkedin />, url: "https://linkedin.com/in/amanuel-gebregergs-63566633a" },
    { name: "Telegram", icon: <FaTelegram />, url: "https://t.me/Amanuel621" },
  ];

  return (
    <section
      id="contact"
      className="min-h-screen py-24 px-6 md:px-12 text-gray-800 dark:text-gray-100"
    >
      {/* Title */}
      <motion.h2
        className="text-4xl md:text-5xl font-bold text-center mb-12"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        Get in <span className="text-indigo-500">Touch</span>
      </motion.h2>

      {/* Social Icons */}
      <div className="flex justify-center gap-8 flex-wrap mb-12">
        {socials.map((s, i) => (
          <motion.a
            key={i}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
            className="text-4xl text-gray-800 hover:text-gray-950 transition"
            title={s.name}
          >
            {s.icon}
          </motion.a>
        ))}
      </div>

      {/* Email */}
      <motion.p
        className="text-center text-gray-600 dark:text-gray-100 text-lg"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        Or email me at{" "}
        <a
          href="mailto:youremail@example.com"
          className="text-gray-800 hover:text-gray-950 underline"
        >
          amanuelgebregergs21@gmail.com
        </a>
      </motion.p>
    </section>
  );
}

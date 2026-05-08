"use client";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      style={{
        textAlign: "center",
        padding: "2rem",
        borderTop: "1px solid var(--border-color)",
        color: "var(--text-muted)",
        fontSize: "0.82rem",
      }}
    >
      Designed &amp; built by Furqan Arshad &copy; 2025
    </motion.footer>
  );
}

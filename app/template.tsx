"use client";

import { motion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{ position: "relative" }}
    >
      {/* Holographic scanner line that sweeps across the screen on page enter */}
      <motion.div
        initial={{ top: "-10%" }}
        animate={{ top: "110%" }}
        transition={{ duration: 0.85, ease: "easeInOut" }}
        style={{
          position: "fixed",
          left: 0,
          right: 0,
          height: "2.5px",
          background: "linear-gradient(90deg, transparent 10%, #00b4ff 40%, #7c3aed 50%, #00b4ff 60%, transparent 90%)",
          boxShadow: "0 0 15px rgba(0, 180, 255, 0.8), 0 0 30px rgba(124, 58, 237, 0.6)",
          opacity: 0.75,
          pointerEvents: "none",
          zIndex: 99999,
        }}
      />
      {children}
    </motion.div>
  );
}

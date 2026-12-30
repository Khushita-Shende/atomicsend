"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); // Strict 2-second duration

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0, 
            y: -30, 
            transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#08090f]"
        >
          {/* Subtle glowing grid background */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,180,255,0.05)_0%,transparent_70%)] pointer-events-none" />

          {/* Tracer SVG Emblem */}
          <div className="relative w-28 h-28 mb-6 flex items-center justify-center">
            <svg 
              viewBox="0 0 100 100" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg" 
              className="w-full h-full"
            >
              {/* Outer Orbit Ring 1 */}
              <motion.ellipse
                cx="50"
                cy="50"
                rx="40"
                ry="15"
                stroke="#00b4ff"
                strokeWidth="1.5"
                strokeLinecap="round"
                transform="rotate(30 50 50)"
                initial={{ pathLength: 0, opacity: 0.3 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.4, ease: "easeInOut" }}
              />
              {/* Outer Orbit Ring 2 */}
              <motion.ellipse
                cx="50"
                cy="50"
                rx="40"
                ry="15"
                stroke="#6c9fff"
                strokeWidth="1.5"
                strokeLinecap="round"
                transform="rotate(-30 50 50)"
                initial={{ pathLength: 0, opacity: 0.3 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.4, ease: "easeInOut", delay: 0.2 }}
              />
              {/* Outer Orbit Ring 3 */}
              <motion.ellipse
                cx="50"
                cy="50"
                rx="40"
                ry="15"
                stroke="#a8d8ff"
                strokeWidth="1.5"
                strokeLinecap="round"
                transform="rotate(90 50 50)"
                initial={{ pathLength: 0, opacity: 0.3 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.4, ease: "easeInOut", delay: 0.4 }}
              />
              {/* Floating crystals - represented as glowing dots tracing */}
              <motion.circle 
                cx="50" 
                cy="18" 
                r="3" 
                fill="#a8d8ff" 
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [0, 1.3, 1], opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              />
              <motion.circle 
                cx="35" 
                cy="28" 
                r="2.5" 
                fill="#6c9fff" 
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [0, 1.3, 1], opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.0 }}
              />
              <motion.circle 
                cx="65" 
                cy="28" 
                r="2.5" 
                fill="#6c9fff" 
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [0, 1.3, 1], opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.1 }}
              />
              
              {/* Center Core Monolith representation */}
              <motion.polygon
                points="42,70 58,70 64,52 50,42 36,52"
                stroke="#00b4ff"
                strokeWidth="1.8"
                fill="rgba(8,9,15,0.8)"
                initial={{ pathLength: 0, fillOpacity: 0 }}
                animate={{ pathLength: 1, fillOpacity: 0.8 }}
                transition={{ duration: 1.5, ease: "easeInOut", delay: 0.3 }}
              />
              {/* Inner core glowing light */}
              <motion.circle 
                cx="50" 
                cy="56" 
                r="4" 
                fill="#00b4ff" 
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: [0, 1, 0.6, 1], 
                  scale: [0, 1.2, 1], 
                  boxShadow: "0 0 10px #00b4ff" 
                }}
                transition={{ duration: 1.2, delay: 0.7 }}
              />
            </svg>
          </div>

          {/* Logo Brand Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="flex items-center font-grotesk text-2xl font-bold tracking-wider"
          >
            <span className="text-white">ATOMIC</span>
            <span className="text-[#00b4ff] ml-1.5 glow-primary">SEND</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ duration: 0.5, delay: 1.3 }}
            className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.25em] text-[#7a9bbf]"
          >
            System Core Initializing...
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

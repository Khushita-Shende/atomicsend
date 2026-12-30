"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { niches } from "@/data/niches";

export default function AllAutomations() {
  const [activeNiche, setActiveNiche] = useState(0);
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  const niche = niches[activeNiche];

  return (
    <section className="relative py-32 px-6 overflow-hidden" id="all-automations">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-1000"
        style={{
          background: `radial-gradient(ellipse 80% 60% at 50% 50%, ${niche.glowColor} 0%, transparent 70%)`,
        }}
      />

      {/* Top separator line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full text-xs font-outfit font-semibold tracking-widest uppercase mb-6 border border-white/10 text-white/40">
            Industries We Automate
          </span>
          <h2 className="font-grotesk font-bold leading-tight mb-4 text-white"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
            Full-stack automation for{" "}
            <span className="gradient-text-brand">every niche.</span>
          </h2>
          <p className="max-w-2xl mx-auto font-outfit text-white/50 text-lg leading-relaxed">
            We don&apos;t just sell software. We build complete AI automation systems
            tailored specifically to your industry workflows.
          </p>
        </motion.div>

        {/* Niche Selector Tabs */}
        <div className="flex flex-col sm:flex-row justify-center gap-3 mb-16">
          {niches.map((n, i) => (
            <motion.button
              key={n.id}
              onClick={() => setActiveNiche(i)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="relative px-6 py-4 rounded-2xl font-outfit font-semibold text-sm transition-all duration-300 overflow-hidden"
              style={{
                background: activeNiche === i ? `${n.themeColor}15` : "rgba(255,255,255,0.03)",
                border: activeNiche === i ? `1px solid ${n.themeColor}50` : "1px solid rgba(255,255,255,0.06)",
                color: activeNiche === i ? n.themeColor : "rgba(255,255,255,0.4)",
                boxShadow: activeNiche === i ? `0 0 30px ${n.themeColor}20` : "none",
              }}
            >
              <span className="text-2xl mr-3">{n.bgIcon}</span>
              <span className="font-grotesk font-bold">{n.title}</span>
              <span className="ml-3 text-xs opacity-60">
                {n.automations.length} automations
              </span>
              {activeNiche === i && (
                <motion.div
                  layoutId="niche-tab-indicator"
                  className="absolute inset-0 rounded-2xl pointer-events-none"
                  style={{ boxShadow: `inset 0 0 20px ${n.themeColor}10` }}
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* Active Niche Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeNiche}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {/* Niche Header Card */}
            <div
              className="relative rounded-3xl p-8 md:p-12 mb-8 overflow-hidden glass-card"
              style={{ border: `1px solid ${niche.themeColor}20` }}
            >
              {/* Big background number */}
              <span
                className="absolute right-8 top-1/2 -translate-y-1/2 font-grotesk font-black opacity-5 select-none pointer-events-none"
                style={{ fontSize: "clamp(6rem, 15vw, 12rem)", color: niche.themeColor }}
              >
                {niche.number}
              </span>

              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <div className="flex items-center gap-4 mb-3">
                    <span className="text-4xl">{niche.bgIcon}</span>
                    <span
                      className="text-xs font-outfit font-semibold tracking-widest uppercase"
                      style={{ color: niche.themeColor }}
                    >
                      Niche {niche.number}
                    </span>
                  </div>
                  <h3
                    className="font-grotesk font-bold mb-3"
                    style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", color: niche.themeColor }}
                  >
                    {niche.title}
                  </h3>
                  <p className="font-outfit text-white/60 max-w-xl text-lg leading-relaxed">
                    {niche.subtitle}
                  </p>
                </div>

                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-shrink-0 px-8 py-4 rounded-2xl font-grotesk font-bold text-black text-sm"
                  style={{
                    background: `linear-gradient(135deg, ${niche.themeColor}, white)`,
                    boxShadow: `0 0 30px ${niche.themeColor}40`,
                  }}
                >
                  Get {niche.title} Package →
                </motion.a>
              </div>
            </div>

            {/* Automation Items Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {niche.automations.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                  onHoverStart={() => setHoveredItem(i)}
                  onHoverEnd={() => setHoveredItem(null)}
                  className="relative glass-card rounded-2xl p-5 cursor-default overflow-hidden transition-all duration-300 group"
                  style={{
                    border: hoveredItem === i
                      ? `1px solid ${niche.themeColor}50`
                      : "1px solid rgba(255,255,255,0.06)",
                    boxShadow: hoveredItem === i
                      ? `0 0 30px ${niche.themeColor}15`
                      : "none",
                  }}
                >
                  {/* Hover glow */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"
                    style={{ background: `radial-gradient(ellipse at top left, ${niche.themeColor}08, transparent 70%)` }}
                  />

                  <div className="flex items-center gap-4">
                    {/* Icon bubble */}
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 transition-all duration-300"
                      style={{
                        background: hoveredItem === i ? `${niche.themeColor}20` : "rgba(255,255,255,0.05)",
                      }}
                    >
                      {item.icon}
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="font-outfit font-medium text-sm text-white/80 group-hover:text-white transition-colors duration-200 leading-snug">
                        {item.name}
                      </p>
                    </div>

                    {/* Arrow indicator */}
                    <motion.span
                      animate={{ x: hoveredItem === i ? 2 : 0 }}
                      className="text-white/20 group-hover:text-white/50 transition-colors text-sm flex-shrink-0"
                      style={{ color: hoveredItem === i ? niche.themeColor : undefined }}
                    >
                      →
                    </motion.span>
                  </div>

                  {/* Bottom accent line */}
                  <div
                    className="absolute bottom-0 left-0 h-0.5 transition-all duration-500 rounded-full"
                    style={{
                      width: hoveredItem === i ? "100%" : "0%",
                      background: `linear-gradient(90deg, ${niche.themeColor}, transparent)`,
                    }}
                  />
                </motion.div>
              ))}
            </div>

            {/* Total count badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-8 text-center"
            >
              <span
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-outfit border"
                style={{
                  color: niche.themeColor,
                  borderColor: `${niche.themeColor}30`,
                  background: `${niche.themeColor}08`,
                }}
              >
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: niche.themeColor }} />
                {niche.automations.length} automation workflows ready for {niche.title}
              </span>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Summary Row — all 3 niches total */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-20 grid grid-cols-3 gap-4 text-center"
        >
          {[
            { label: "Total Automations", val: `${niches.reduce((acc, n) => acc + n.automations.length, 0)}+` },
            { label: "Industries Covered", val: `${niches.length}` },
            { label: "Custom Integrations", val: "100+" },
          ].map((stat, i) => (
            <div key={stat.label} className="glass-card rounded-2xl py-6 px-4">
              <p className="font-grotesk font-bold text-white mb-1"
                style={{ fontSize: "clamp(1.5rem, 4vw, 2.5rem)" }}>
                {stat.val}
              </p>
              <p className="text-xs text-white/40 font-outfit uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

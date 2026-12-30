"use client";

import { motion } from "framer-motion";
import { Service } from "@/data/services";

interface Props {
  service: Service;
}

export default function ServiceDetails({ service }: Props) {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Glow background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 80% 60% at 50% 0%, ${service.glowColor} 0%, transparent 70%)`,
        }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span
            className="inline-block px-4 py-1 rounded-full text-xs font-outfit font-semibold tracking-widest uppercase mb-6 border"
            style={{
              color: service.themeColor,
              borderColor: `${service.themeColor}40`,
              background: `${service.themeColor}10`,
            }}
          >
            Deep Dive
          </span>
          <h2
            className="font-grotesk font-bold leading-tight mb-6"
            style={{ fontSize: "clamp(2rem, 5vw, 4rem)", color: service.themeColor }}
          >
            {service.detailsSection.title}
          </h2>
          <p className="max-w-3xl mx-auto font-outfit text-white/60 leading-relaxed text-lg">
            {service.detailsSection.description}
          </p>
        </motion.div>

        {/* Two-column: Tech + Features */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Tech section */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="glass-card rounded-3xl p-8 relative overflow-hidden"
          >
            <div
              className="absolute top-0 right-0 w-40 h-40 rounded-full blur-3xl opacity-20"
              style={{ background: service.themeColor }}
            />
            <h3
              className="font-grotesk font-bold text-2xl mb-4"
              style={{ color: service.themeColor }}
            >
              {service.techSection.title}
            </h3>
            <p className="font-outfit text-white/60 leading-relaxed">
              {service.techSection.description}
            </p>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-3 mt-8">
              {service.features.map((f) => (
                <span
                  key={f}
                  className="px-4 py-2 rounded-full text-sm font-outfit font-medium border"
                  style={{
                    color: service.themeColor,
                    borderColor: `${service.themeColor}30`,
                    background: `${service.themeColor}10`,
                  }}
                >
                  {f}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Stats grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-1 gap-4"
          >
            {service.stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i + 0.3 }}
                className="glass-card rounded-2xl p-6 flex items-center justify-between"
              >
                <span className="font-outfit text-white/60 text-sm uppercase tracking-wider">
                  {stat.label}
                </span>
                <span
                  className="font-grotesk font-bold text-3xl"
                  style={{ color: service.themeColor }}
                >
                  {stat.val}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

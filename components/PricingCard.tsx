"use client";

import { motion } from "framer-motion";
import { Service } from "@/data/services";

interface Props {
  service: Service;
  onNext?: () => void;
  isLast?: boolean;
}

export default function PricingCard({ service, onNext, isLast }: Props) {
  return (
    <section id="pricing" className="relative py-24 px-6 overflow-hidden">
      {/* Bottom glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 60% 80% at 50% 100%, ${service.glowColor} 0%, transparent 70%)`,
        }}
      />

      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative glass-card rounded-3xl overflow-hidden"
        >
          {/* Top accent bar */}
          <div
            className="h-1 w-full"
            style={{ background: `linear-gradient(90deg, transparent, ${service.themeColor}, transparent)` }}
          />

          <div className="p-8 md:p-12">
            {/* Price header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <span
                  className="text-xs font-outfit font-semibold tracking-widest uppercase mb-3 block"
                  style={{ color: service.themeColor }}
                >
                  {service.name}
                </span>
                <div className="flex items-baseline gap-2">
                  <span
                    className="font-grotesk font-bold leading-none"
                    style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", color: "white" }}
                  >
                    {service.buyNowSection.price}
                  </span>
                  <span className="text-white/40 font-outfit text-sm">
                    {service.buyNowSection.unit}
                  </span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="px-8 py-4 rounded-2xl font-grotesk font-semibold text-black relative overflow-hidden group flex-shrink-0"
                style={{
                  background: `linear-gradient(135deg, ${service.themeColor}, white)`,
                  boxShadow: `0 0 30px ${service.themeColor}50`,
                }}
              >
                Get Started →
                <div className="absolute inset-0 opacity-0 group-hover:opacity-10 bg-white transition-opacity" />
              </motion.button>
            </div>

            {/* Divider */}
            <div className="h-px bg-white/10 mb-10" />

            {/* Features included */}
            <div className="mb-8">
              <h4 className="font-grotesk font-semibold text-white/80 mb-4 text-sm uppercase tracking-wider">
                What&apos;s Included
              </h4>
              <div className="grid sm:grid-cols-3 gap-3">
                {service.buyNowSection.featuresIncluded.map((f, i) => (
                  <motion.div
                    key={f}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-2 text-sm text-white/70 font-outfit"
                  >
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-xs"
                      style={{ background: `${service.themeColor}20`, color: service.themeColor }}
                    >
                      ✓
                    </span>
                    {f}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Delivery & Support */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="glass-card rounded-2xl p-4">
                <p className="text-xs text-white/40 font-outfit uppercase tracking-wider mb-2">🚀 Delivery</p>
                <p className="text-sm text-white/70 font-outfit">
                  {service.buyNowSection.deliveryPromise}
                </p>
              </div>
              <div className="glass-card rounded-2xl p-4">
                <p className="text-xs text-white/40 font-outfit uppercase tracking-wider mb-2">🛡 Support</p>
                <p className="text-sm text-white/70 font-outfit">
                  {service.buyNowSection.supportPolicy}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Next service CTA */}
        {!isLast && onNext && (
          <motion.button
            onClick={onNext}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-8 w-full py-5 rounded-2xl glass-card border border-white/10 font-outfit font-semibold text-white/60 hover:text-white hover:border-white/20 transition-all duration-300 flex items-center justify-center gap-3"
          >
            <span>Explore Next Service</span>
            <span className="text-white/30">→</span>
          </motion.button>
        )}
      </div>
    </section>
  );
}

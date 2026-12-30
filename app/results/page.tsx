"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle, MessageCircle, Star } from "lucide-react";

export default function ResultsPage() {
  return (
    <div style={{ background: "#020510", color: "#e8f4ff", paddingTop: 68 }}>

      {/* Hero */}
      <section style={{ padding: "100px 0 64px", background: "linear-gradient(180deg, #030916 0%, #020510 100%)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 clamp(24px, 6vw, 80px)" }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span style={{ display: "inline-block", fontFamily: "monospace", fontSize: 10, letterSpacing: "0.28em", color: "#00b4ff", background: "rgba(0,180,255,0.08)", border: "1px solid rgba(0,180,255,0.25)", padding: "5px 14px", borderRadius: 999, marginBottom: 24, textTransform: "uppercase" }}>
              RESULTS & WORK
            </span>
            <h1 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 900, color: "#ffffff", lineHeight: 1.12, letterSpacing: "-0.02em", marginBottom: 20, maxWidth: 680 }}>
              Transparent. Honest.<br /><span style={{ color: "#00b4ff" }}>Real work only.</span>
            </h1>
            <p style={{ fontSize: 18, color: "rgba(255,255,255,0.5)", lineHeight: 1.75, maxWidth: 580 }}>
              We're a new agency and we believe honesty builds trust. We don't inflate numbers or make up testimonials. Here's our real story so far.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Honest status */}
      <section style={{ padding: "72px 0", background: "#020510", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 clamp(24px, 6vw, 80px)" }}>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: "center", marginBottom: 56 }}>
            <h2 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: "clamp(26px, 3.5vw, 40px)", fontWeight: 900, color: "#ffffff", lineHeight: 1.2, marginBottom: 16 }}>
              Where we are <span style={{ color: "#00b4ff" }}>right now.</span>
            </h2>
            <p style={{ fontSize: 16, color: "rgba(255,255,255,0.4)", maxWidth: 520, margin: "0 auto" }}>
              We believe in honesty. This is our current status as an agency.
            </p>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24, marginBottom: 64 }}>
            {[
              { value: "2", label: "Active Clients", sub: "Jumbo Bites & Daastan Cafe", color: "#22c55e" },
              { value: "3", label: "Founders", sub: "Full team behind every project", color: "#00b4ff" },
              { value: "AI +", label: "Marketing", sub: "Both services under one roof", color: "#f59e0b" },
              { value: "100%", label: "Commitment", sub: "To every client, always", color: "#7c3aed" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                style={{ background: "#0a0f1e", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20, padding: "36px 28px", textAlign: "center" }}
              >
                <div style={{ fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 900, color: stat.color, fontFamily: "var(--font-space-grotesk), sans-serif", lineHeight: 1, marginBottom: 8 }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: 16, fontWeight: 700, color: "#ffffff", marginBottom: 6, fontFamily: "var(--font-space-grotesk), sans-serif" }}>
                  {stat.label}
                </div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", fontFamily: "monospace" }}>
                  {stat.sub}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Jumbo Bites highlight */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ background: "#0a0f1e", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 24, overflow: "hidden" }}
          >
            <div style={{ background: "rgba(255,255,255,0.02)", borderBottom: "1px solid rgba(255,255,255,0.07)", padding: "20px 36px", display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, overflow: "hidden" }}>
                  <Image src="/images/jumbo_bites_logo.jpg" alt="Jumbo Bites" width={32} height={32} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div>
                  <p style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: 18, fontWeight: 800, color: "#ffffff" }}>Jumbo Bites</p>
                  <p style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", fontFamily: "monospace" }}>Restaurant · Marketing Client</p>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 8px rgba(34,197,94,0.6)" }} />
                <span style={{ fontSize: 12, color: "#22c55e", fontFamily: "monospace", fontWeight: 600 }}>CURRENTLY ACTIVE</span>
              </div>
            </div>

            <div style={{ padding: "40px 36px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
              <div>
                <p style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: "0.22em", color: "#00b4ff", textTransform: "uppercase", marginBottom: 20, fontWeight: 700 }}>WORK WE'RE DOING</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {[
                    "Social media management (Instagram + Facebook)",
                    "Content creation — posts, reels, stories",
                    "Brand visual consistency and identity",
                    "Community management and customer engagement",
                    "Marketing campaign planning and execution",
                  ].map((item, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                      <CheckCircle size={15} style={{ color: "#00b4ff", flexShrink: 0, marginTop: 3 }} />
                      <p style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 1.65 }}>{item}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: "0.22em", color: "#00b4ff", textTransform: "uppercase", marginBottom: 20, fontWeight: 700 }}>OUR COMMITMENT</p>
                <p style={{ fontSize: 15, color: "rgba(255,255,255,0.55)", lineHeight: 1.8, marginBottom: 20 }}>
                  We took on Jumbo Bites as our first marketing client and we are committed to growing their online presence the right way — through consistent, high-quality content and smart strategy.
                </p>
                <p style={{ fontSize: 15, color: "rgba(255,255,255,0.55)", lineHeight: 1.8 }}>
                  We don't promise overnight miracles. We promise hard work, consistency, and genuine care for our client's growth.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Daastan Cafe highlight */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ background: "#0a0f1e", border: "1px solid rgba(245,158,11,0.2)", borderRadius: 24, overflow: "hidden", marginTop: 32 }}
          >
            <div style={{ background: "rgba(245,158,11,0.07)", borderBottom: "1px solid rgba(245,158,11,0.15)", padding: "20px 36px", display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, overflow: "hidden" }}>
                  <Image src="/images/daastan_logo.png" alt="Daastan Cafe" width={32} height={32} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div>
                  <p style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: 18, fontWeight: 800, color: "#ffffff" }}>Daastan Cafe</p>
                  <p style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", fontFamily: "monospace" }}>Cafe & Lounge · Marketing Client</p>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 8px rgba(34,197,94,0.6)" }} />
                <span style={{ fontSize: 12, color: "#22c55e", fontFamily: "monospace", fontWeight: 600 }}>CURRENTLY ACTIVE</span>
              </div>
            </div>

            <div style={{ padding: "40px 36px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
              <div>
                <p style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: "0.22em", color: "#f59e0b", textTransform: "uppercase", marginBottom: 20, fontWeight: 700 }}>WORK WE'RE DOING</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {[
                    "Complete marketing strategy (Online & Offline)",
                    "Google Ads campaigns setup and optimization",
                    "Meta Ads (Facebook & Instagram Ads) for foot traffic",
                    "Social media management and profile planning (@daastan.co_)",
                    "Creative content creation (photography, reels & stories)",
                  ].map((item, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                      <CheckCircle size={15} style={{ color: "#f59e0b", flexShrink: 0, marginTop: 3 }} />
                      <p style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 1.65 }}>{item}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: "0.22em", color: "#f59e0b", textTransform: "uppercase", marginBottom: 20, fontWeight: 700 }}>OUR COMMITMENT</p>
                <p style={{ fontSize: 15, color: "rgba(255,255,255,0.55)", lineHeight: 1.8, marginBottom: 20 }}>
                  We are responsible for planning and executing the complete marketing blueprint for Daastan Cafe, focusing on local discovery and boosting dine-in customers.
                </p>
                <p style={{ fontSize: 15, color: "rgba(255,255,255,0.55)", lineHeight: 1.8 }}>
                  By combining Google Ads, Meta Ads, and active social media management, we drive measurable brand visibility and track offline foot traffic growth.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* What to expect */}
      <section style={{ padding: "80px 0", background: "#030916", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 clamp(24px, 6vw, 80px)" }}>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: "center", marginBottom: 56 }}>
            <span style={{ display: "inline-block", fontFamily: "monospace", fontSize: 10, letterSpacing: "0.28em", color: "#00b4ff", background: "rgba(0,180,255,0.08)", border: "1px solid rgba(0,180,255,0.25)", padding: "5px 14px", borderRadius: 999, marginBottom: 20, textTransform: "uppercase" }}>
              WHEN YOU WORK WITH US
            </span>
            <h2 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: "clamp(26px, 3.5vw, 42px)", fontWeight: 900, color: "#ffffff", lineHeight: 1.2, marginBottom: 16 }}>
              What you can <span style={{ color: "#00b4ff" }}>always expect</span> from us.
            </h2>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
            {[
              { title: "Full Transparency", desc: "We tell you exactly what we're doing, why, and what results to expect. No fluff, no jargon.", icon: "🔍", color: "#00b4ff" },
              { title: "Dedicated Team", desc: "All three co-founders are involved in your account. You're never handed off to a junior employee.", icon: "👥", color: "#7c3aed" },
              { title: "Consistent Communication", desc: "Weekly updates on what we've done, what's working, and what we're planning next.", icon: "💬", color: "#f59e0b" },
              { title: "Real Strategy", desc: "We tailor our approach to your specific business, audience, and goals — not a copy-paste template.", icon: "🎯", color: "#22c55e" },
              { title: "Fast Turnaround", desc: "We're a lean team and we move quickly. Ideas become content and automations in days, not weeks.", icon: "⚡", color: "#ec4899" },
              { title: "Long-Term Focus", desc: "We're building for the long term. Our goal is to be your agency for years, not months.", icon: "📈", color: "#00b4ff" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                style={{ background: "#0a0f1e", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20, padding: "32px 28px" }}
              >
                <div style={{ fontSize: 32, marginBottom: 16 }}>{item.icon}</div>
                <h3 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: 18, fontWeight: 700, color: "#ffffff", marginBottom: 10 }}>{item.title}</h3>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.7 }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "100px 0", background: "#020510", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 clamp(24px, 6vw, 80px)", textAlign: "center" }}>
          <h2 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 900, color: "#ffffff", lineHeight: 1.2, marginBottom: 16 }}>
            Let's build something<br /><span style={{ color: "#00b4ff" }}>together.</span>
          </h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.45)", marginBottom: 36, lineHeight: 1.7 }}>
            We're actively looking for new clients. Get our full attention, our best work, and a team that's genuinely invested in your success.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "16px 36px", background: "#00b4ff", color: "#020510", fontWeight: 700, fontSize: 15, borderRadius: 14, textDecoration: "none", textTransform: "uppercase", letterSpacing: "0.08em", boxShadow: "0 0 32px rgba(0,180,255,0.3)" }}>
              Book Free Strategy Call <ArrowRight size={16} />
            </Link>
            <a href="https://wa.me/918208648508" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "16px 36px", background: "transparent", border: "1px solid rgba(255,255,255,0.18)", color: "#ffffff", fontWeight: 600, fontSize: 15, borderRadius: 14, textDecoration: "none" }}>
              <MessageCircle size={16} /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle, Clock, MessageCircle } from "lucide-react";

export default function PortfolioPage() {
  return (
    <div style={{ background: "#020510", color: "#e8f4ff", paddingTop: 68 }}>

      {/* Hero */}
      <section style={{ padding: "100px 0 64px", background: "linear-gradient(180deg, #030916 0%, #020510 100%)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 clamp(24px, 6vw, 80px)" }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span style={{ display: "inline-block", fontFamily: "monospace", fontSize: 10, letterSpacing: "0.28em", color: "#00b4ff", background: "rgba(0,180,255,0.08)", border: "1px solid rgba(0,180,255,0.25)", padding: "5px 14px", borderRadius: 999, marginBottom: 24, textTransform: "uppercase" }}>
              OUR PORTFOLIO
            </span>
            <h1 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 900, color: "#ffffff", lineHeight: 1.12, letterSpacing: "-0.02em", marginBottom: 20, maxWidth: 680 }}>
              Our work — <span style={{ color: "#00b4ff" }}>honest & real.</span>
            </h1>
            <p style={{ fontSize: 18, color: "rgba(255,255,255,0.5)", lineHeight: 1.75, maxWidth: 580 }}>
              We're a new agency and proud to be transparent. Here's exactly what we're working on right now — real work, real progress.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Jumbo Bites case */}
      <section style={{ padding: "64px 0 100px", background: "#020510", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 clamp(24px, 6vw, 80px)" }}>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ background: "#0a0f1e", border: "1px solid rgba(245,158,11,0.2)", borderRadius: 28, overflow: "hidden" }}
          >
            {/* Header bar */}
            <div style={{ background: "rgba(245,158,11,0.07)", borderBottom: "1px solid rgba(245,158,11,0.15)", padding: "24px 40px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, overflow: "hidden", flexShrink: 0 }}>
                  <Image src="/images/jumbo_bites_logo.jpg" alt="Jumbo Bites Logo" width={52} height={52} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div>
                  <h2 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: 22, fontWeight: 800, color: "#ffffff", marginBottom: 4 }}>Jumbo Bites</h2>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", fontFamily: "monospace" }}>Restaurant · India</p>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 8px rgba(34,197,94,0.6)" }} />
                <span style={{ fontSize: 13, color: "#22c55e", fontFamily: "monospace", fontWeight: 600 }}>Active — Currently Managing</span>
              </div>
            </div>

            {/* Main content */}
            <div style={{ padding: "48px 40px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56 }}>

              {/* Left */}
              <div>
                <p style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: "0.22em", color: "#f59e0b", textTransform: "uppercase", marginBottom: 20, fontWeight: 700 }}>
                  WHAT WE DO FOR THEM
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {[
                    "Full social media management — Instagram & Facebook",
                    "Content creation: photos, reels, captions & stories",
                    "Brand identity and visual consistency across platforms",
                    "Customer engagement and community management",
                    "Marketing strategy and monthly campaign planning",
                    "Growth tracking and performance reporting",
                  ].map((item, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                      <CheckCircle size={16} style={{ color: "#f59e0b", flexShrink: 0, marginTop: 3 }} />
                      <p style={{ fontSize: 15, color: "rgba(255,255,255,0.65)", lineHeight: 1.65 }}>{item}</p>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: 32 }}>
                  <p style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: "0.22em", color: "rgba(255,255,255,0.35)", textTransform: "uppercase", marginBottom: 12, fontWeight: 700 }}>
                    SERVICES ACTIVE
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {["Social Media Mgmt", "Content Creation", "Brand Strategy", "Community Mgmt", "Marketing Campaigns"].map((tag, i) => (
                      <span key={i} style={{ fontSize: 12, fontFamily: "monospace", color: "#f59e0b", background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.25)", padding: "4px 12px", borderRadius: 6 }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right */}
              <div>
                <p style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: "0.22em", color: "#00b4ff", textTransform: "uppercase", marginBottom: 20, fontWeight: 700 }}>
                  THE STORY
                </p>
                <p style={{ fontSize: 15, color: "rgba(255,255,255,0.55)", lineHeight: 1.8, marginBottom: 20 }}>
                  Jumbo Bites became AtomicSend's first marketing client. The restaurant needed a stronger, consistent digital presence — so our team took over their entire social media and marketing operations.
                </p>
                <p style={{ fontSize: 15, color: "rgba(255,255,255,0.55)", lineHeight: 1.8, marginBottom: 20 }}>
                  We handle everything — from creating content and posting it, to engaging with followers and planning campaigns. The goal is to turn their social media into a steady source of new customers.
                </p>
                <p style={{ fontSize: 15, color: "rgba(255,255,255,0.55)", lineHeight: 1.8 }}>
                  This is ongoing, active work. We are proud to be building something real from the ground up — and we're committed to growing their business the right way.
                </p>

                <div style={{ marginTop: 36, display: "flex", alignItems: "center", gap: 8 }}>
                  <Clock size={15} style={{ color: "rgba(255,255,255,0.3)" }} />
                  <span style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", fontFamily: "monospace" }}>
                    Engagement started: 2025 · Status: Active & ongoing
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Daastan Cafe case */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ background: "#0a0f1e", border: "1px solid rgba(245,158,11,0.25)", borderRadius: 28, overflow: "hidden", marginTop: 40 }}
          >
            {/* Header bar */}
            <div style={{ background: "rgba(245,158,11,0.07)", borderBottom: "1px solid rgba(245,158,11,0.15)", padding: "24px 40px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, overflow: "hidden", flexShrink: 0 }}>
                  <Image src="/images/daastan_logo.png" alt="Daastan Cafe Logo" width={52} height={52} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div>
                  <h2 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: 22, fontWeight: 800, color: "#ffffff", marginBottom: 4 }}>Daastan Cafe</h2>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", fontFamily: "monospace" }}>Cafe & Lounge · India · @daastan.co_</p>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 8px rgba(34,197,94,0.6)" }} />
                <span style={{ fontSize: 13, color: "#22c55e", fontFamily: "monospace", fontWeight: 600 }}>Active — Currently Managing</span>
              </div>
            </div>

            {/* Main content */}
            <div style={{ padding: "48px 40px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56 }}>

              {/* Left */}
              <div>
                <p style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: "0.22em", color: "#f59e0b", textTransform: "uppercase", marginBottom: 20, fontWeight: 700 }}>
                  WHAT WE DO FOR THEM
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {[
                    "Complete online & offline marketing blueprint planning",
                    "Targeted Google Ads campaigns for local discovery",
                    "Meta Ads (Facebook & Instagram Ads) for foot traffic optimization",
                    "Comprehensive social media strategy, scheduling & feed planning",
                    "High-quality content creation: photography, reels & stories",
                    "Performance tracking and dine-in customer conversion reporting",
                  ].map((item, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                      <CheckCircle size={16} style={{ color: "#f59e0b", flexShrink: 0, marginTop: 3 }} />
                      <p style={{ fontSize: 15, color: "rgba(255,255,255,0.65)", lineHeight: 1.65 }}>{item}</p>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: 32 }}>
                  <p style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: "0.22em", color: "rgba(255,255,255,0.35)", textTransform: "uppercase", marginBottom: 12, fontWeight: 700 }}>
                    SERVICES ACTIVE
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {["Marketing Strategy", "Google Ads", "Meta Ads", "Social Media", "Offline Campaigns", "Content Production"].map((tag, i) => (
                      <span key={i} style={{ fontSize: 12, fontFamily: "monospace", color: "#f59e0b", background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.25)", padding: "4px 12px", borderRadius: 6 }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right */}
              <div>
                <p style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: "0.22em", color: "#00b4ff", textTransform: "uppercase", marginBottom: 20, fontWeight: 700 }}>
                  THE STORY
                </p>
                <p style={{ fontSize: 15, color: "rgba(255,255,255,0.55)", lineHeight: 1.8, marginBottom: 20 }}>
                  Daastan Cafe partnered with AtomicSend to build and execute a complete marketing roadmap. Their goal is to turn local digital discovery into consistent restaurant traffic.
                </p>
                <p style={{ fontSize: 15, color: "rgba(255,255,255,0.55)", lineHeight: 1.8, marginBottom: 20 }}>
                  We coordinate their advertising budgets across Google and Meta, targeting local food enthusiasts and lounge seekers. Meanwhile, we handle their complete Instagram and Facebook identity to reflect a premium cafe aesthetic.
                </p>
                <p style={{ fontSize: 15, color: "rgba(255,255,255,0.55)", lineHeight: 1.8 }}>
                  Our strategy is built around consistency and ROI. By tracking ad conversions and social media engagement, we bridge the gap between online marketing and real foot traffic.
                </p>

                <div style={{ marginTop: 36, display: "flex", alignItems: "center", gap: 8 }}>
                  <Clock size={15} style={{ color: "rgba(255,255,255,0.3)" }} />
                  <span style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", fontFamily: "monospace" }}>
                    Engagement started: 2026 · Status: Active & ongoing
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* More coming */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            style={{ marginTop: 36, background: "#0a0f1e", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20, padding: "40px", textAlign: "center" }}
          >
            <div style={{ width: 56, height: 56, borderRadius: "50%", background: "rgba(0,180,255,0.08)", border: "1px solid rgba(0,180,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: 24 }}>
              🚀
            </div>
            <h3 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: 22, fontWeight: 800, color: "#ffffff", marginBottom: 12 }}>
              Your business could be next.
            </h3>
            <p style={{ fontSize: 15, color: "rgba(255,255,255,0.45)", lineHeight: 1.7, maxWidth: 480, margin: "0 auto 28px" }}>
              We're actively looking for new clients to work with. This portfolio will grow — be part of it from the start and get our full attention.
            </p>
            <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "14px 28px", background: "#00b4ff", color: "#020510", fontWeight: 700, fontSize: 14, borderRadius: 12, textDecoration: "none", textTransform: "uppercase", letterSpacing: "0.07em", boxShadow: "0 0 20px rgba(0,180,255,0.25)" }}>
              Book a Free Call <ArrowRight size={15} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "80px 0", background: "#030916", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 clamp(24px, 6vw, 80px)", textAlign: "center" }}>
          <h2 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 900, color: "#ffffff", lineHeight: 1.2, marginBottom: 16 }}>
            Want results like these for<br />your business?
          </h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.45)", marginBottom: 36, lineHeight: 1.7 }}>
            Book a free strategy call. We'll listen and tell you exactly how we can help — social media, automation, or both.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "16px 32px", background: "#00b4ff", color: "#020510", fontWeight: 700, fontSize: 15, borderRadius: 14, textDecoration: "none", textTransform: "uppercase", letterSpacing: "0.08em", boxShadow: "0 0 28px rgba(0,180,255,0.3)" }}>
              Book Free Call <ArrowRight size={16} />
            </Link>
            <a href="https://wa.me/918208648508" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "16px 32px", background: "transparent", border: "1px solid rgba(255,255,255,0.18)", color: "#ffffff", fontWeight: 600, fontSize: 15, borderRadius: 14, textDecoration: "none" }}>
              <MessageCircle size={16} /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}

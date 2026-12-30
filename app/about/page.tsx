"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Target, Zap, Heart, Users, CheckCircle } from "lucide-react";

const TEAM = [
  {
    name: "Khushita Shende",
    role: "Co-Founder",
    focus: "Strategy & Client Success",
    desc: "Leads client relationships and business strategy. Ensures every project aligns with real business outcomes and client satisfaction.",
    initials: "KS",
    color: "#00b4ff",
  },
  {
    name: "Abhi Bhongade",
    role: "Co-Founder",
    focus: "AI & Automation Development",
    desc: "Builds the technical backbone — chatbots, voice agents, workflow automations, and custom integrations.",
    initials: "AB",
    color: "#7c3aed",
  },
  {
    name: "Vansh Bhagat",
    role: "Co-Founder",
    focus: "Marketing & Creative",
    desc: "Drives the marketing side — content creation, social media strategy, brand identity, and paid advertising.",
    initials: "VB",
    color: "#f59e0b",
  },
];

const VALUES = [
  {
    icon: <Target size={24} />,
    title: "Clarity First",
    desc: "We give you exact deliverables, timelines, and fixed prices upfront. No surprises, no hidden fees.",
    color: "#00b4ff",
  },
  {
    icon: <Zap size={24} />,
    title: "Speed Without Sacrifice",
    desc: "We move fast without cutting corners on quality. You'll see results quickly.",
    color: "#7c3aed",
  },
  {
    icon: <Heart size={24} />,
    title: "Long-Term Partnership",
    desc: "We don't do one-off projects. We build long-term relationships and grow with your business.",
    color: "#f59e0b",
  },
  {
    icon: <Users size={24} />,
    title: "Full Team Behind You",
    desc: "Three founders — all involved on your account. You get the best of AI, marketing, and strategy.",
    color: "#22c55e",
  },
];

export default function AboutPage() {
  return (
    <div style={{ background: "#020510", color: "#e8f4ff", paddingTop: 68 }}>

      {/* Hero */}
      <section style={{ padding: "100px 0 80px", background: "linear-gradient(180deg, #030916 0%, #020510 100%)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 clamp(24px, 6vw, 80px)" }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span style={{ display: "inline-block", fontFamily: "monospace", fontSize: 10, letterSpacing: "0.28em", color: "#00b4ff", background: "rgba(0,180,255,0.08)", border: "1px solid rgba(0,180,255,0.25)", padding: "5px 14px", borderRadius: 999, marginBottom: 24, textTransform: "uppercase" }}>
              ABOUT ATOMICSEND
            </span>
            <h1 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 900, color: "#ffffff", lineHeight: 1.12, letterSpacing: "-0.02em", marginBottom: 24, maxWidth: 720 }}>
              We are a young agency<br /><span style={{ color: "#00b4ff" }}>built for real growth.</span>
            </h1>
            <p style={{ fontSize: 18, color: "rgba(255,255,255,0.5)", lineHeight: 1.75, maxWidth: 580 }}>
              AtomicSend is an AI automation and marketing agency. We combine cutting-edge AI tools with hands-on marketing expertise to help businesses grow faster, smarter, and more efficiently.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section style={{ padding: "80px 0", background: "#020510", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 clamp(24px, 6vw, 80px)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }}>

            <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span style={{ display: "inline-block", fontFamily: "monospace", fontSize: 10, letterSpacing: "0.28em", color: "#00b4ff", background: "rgba(0,180,255,0.08)", border: "1px solid rgba(0,180,255,0.25)", padding: "5px 14px", borderRadius: 999, marginBottom: 24, textTransform: "uppercase" }}>
                OUR STORY
              </span>
              <h2 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: "clamp(26px, 3.5vw, 40px)", fontWeight: 800, color: "#ffffff", lineHeight: 1.2, letterSpacing: "-0.02em", marginBottom: 20 }}>
                Three co-founders. One shared vision.
              </h2>
              <p style={{ fontSize: 16, color: "rgba(255,255,255,0.55)", lineHeight: 1.8, marginBottom: 20 }}>
                AtomicSend was founded by Khushita Shende, Abhi Bhongade, and Vansh Bhagat — three people who came together with complementary skills and a shared belief: that small and medium businesses deserve access to powerful AI and marketing tools, not just big corporations.
              </p>
              <p style={{ fontSize: 16, color: "rgba(255,255,255,0.55)", lineHeight: 1.8, marginBottom: 20 }}>
                We're at the start of our journey. We currently manage the complete marketing and social media for Jumbo Bites, a restaurant client — and we're proud of the work we're building together.
              </p>
              <p style={{ fontSize: 16, color: "rgba(255,255,255,0.55)", lineHeight: 1.8 }}>
                We're looking for more businesses to work with. If you want a team that is passionate, dedicated, and hungry to deliver results — let's talk.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div style={{ background: "#0a0f1e", border: "1px solid rgba(0,180,255,0.12)", borderRadius: 22, padding: "40px 36px" }}>
                <p style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: "0.22em", color: "#00b4ff", textTransform: "uppercase", marginBottom: 32, fontWeight: 700 }}>
                  WHAT MAKES US DIFFERENT
                </p>
                {[
                  "We combine AI automation with hands-on marketing — most agencies do one or the other",
                  "Three dedicated co-founders working on every client account",
                  "We are transparent, honest, and direct about what we can deliver",
                  "We price fairly and aim for long-term partnerships, not one-off projects",
                  "We're fast-moving, adaptive, and excited to prove ourselves",
                ].map((point, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 22 }}>
                    <div style={{ width: 22, height: 22, borderRadius: "50%", background: "rgba(0,180,255,0.1)", border: "1px solid rgba(0,180,255,0.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                      <CheckCircle size={12} style={{ color: "#00b4ff" }} />
                    </div>
                    <p style={{ fontSize: 15, color: "rgba(255,255,255,0.6)", lineHeight: 1.65 }}>{point}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{ padding: "80px 0", background: "#030916", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 clamp(24px, 6vw, 80px)" }}>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: "center", marginBottom: 56 }}>
            <span style={{ display: "inline-block", fontFamily: "monospace", fontSize: 10, letterSpacing: "0.28em", color: "#00b4ff", background: "rgba(0,180,255,0.08)", border: "1px solid rgba(0,180,255,0.25)", padding: "5px 14px", borderRadius: 999, marginBottom: 20, textTransform: "uppercase" }}>
              THE TEAM
            </span>
            <h2 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: "clamp(28px, 3.5vw, 44px)", fontWeight: 900, color: "#ffffff", lineHeight: 1.15, letterSpacing: "-0.02em" }}>
              Meet the <span style={{ color: "#00b4ff" }}>three founders.</span>
            </h2>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 28, maxWidth: 960, margin: "0 auto" }}>
            {TEAM.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                style={{ background: "#0a0f1e", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 22, padding: "40px 32px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}
              >
                <div style={{ width: 80, height: 80, borderRadius: "50%", background: `${m.color}15`, border: `2px solid ${m.color}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, fontWeight: 800, color: m.color, fontFamily: "var(--font-space-grotesk), sans-serif" }}>
                  {m.initials}
                </div>
                <div>
                  <h3 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: 20, fontWeight: 800, color: "#ffffff", marginBottom: 4 }}>{m.name}</h3>
                  <p style={{ fontSize: 12, color: m.color, fontFamily: "monospace", fontWeight: 600, letterSpacing: "0.08em", marginBottom: 6, textTransform: "uppercase" }}>{m.role}</p>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginBottom: 16, fontStyle: "italic" }}>{m.focus}</p>
                  <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.65 }}>{m.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section style={{ padding: "80px 0", background: "#020510", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 clamp(24px, 6vw, 80px)" }}>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: "center", marginBottom: 56 }}>
            <span style={{ display: "inline-block", fontFamily: "monospace", fontSize: 10, letterSpacing: "0.28em", color: "#00b4ff", background: "rgba(0,180,255,0.08)", border: "1px solid rgba(0,180,255,0.25)", padding: "5px 14px", borderRadius: 999, marginBottom: 20, textTransform: "uppercase" }}>
              OUR VALUES
            </span>
            <h2 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: "clamp(28px, 3.5vw, 44px)", fontWeight: 900, color: "#ffffff", lineHeight: 1.15, letterSpacing: "-0.02em" }}>
              How we work with <span style={{ color: "#00b4ff" }}>every client.</span>
            </h2>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
            {VALUES.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{ background: "#0a0f1e", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20, padding: "36px 32px" }}
              >
                <div style={{ width: 52, height: 52, borderRadius: 14, background: `${v.color}12`, display: "flex", alignItems: "center", justifyContent: "center", color: v.color, marginBottom: 20 }}>
                  {v.icon}
                </div>
                <h3 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: 19, fontWeight: 700, color: "#ffffff", marginBottom: 12 }}>{v.title}</h3>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.7 }}>{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "80px 0", background: "#030916", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 clamp(24px, 6vw, 80px)", textAlign: "center" }}>
          <h2 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 900, color: "#ffffff", lineHeight: 1.2, marginBottom: 16 }}>
            Want to be our next client?
          </h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.45)", marginBottom: 36, lineHeight: 1.7 }}>
            Book a free strategy call. We'll listen, understand your business, and tell you exactly how we can help — no pressure.
          </p>
          <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "16px 36px", background: "#00b4ff", color: "#020510", fontWeight: 700, fontSize: 15, borderRadius: 14, textDecoration: "none", textTransform: "uppercase", letterSpacing: "0.08em", boxShadow: "0 0 32px rgba(0,180,255,0.3)" }}>
            Book Free Strategy Call <ArrowRight size={16} />
          </Link>
        </div>
      </section>

    </div>
  );
}

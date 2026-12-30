"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import GlowCard from "@/components/GlowCard";
import {
  ArrowRight,
  CheckCircle,
  MessageCircle,
  Zap,
  Shield,
  Clock,
  Bot,
  Mic,
  Mail,
  Globe,
  ChevronDown,
  TrendingUp,
  Users,
  BarChart2,
} from "lucide-react";

const TOTAL_FRAMES = 250;
const pad = (n: number) => String(n).padStart(3, "0");

/* ── AUTOMATIC LOOPING 3D HERO ── */
function VideoHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const images = useRef<(HTMLImageElement | null)[]>([]);
  const [loadPct, setLoadPct] = useState(0);
  const [ready, setReady] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);

  useEffect(() => {
    let done = 0;
    const arr: (HTMLImageElement | null)[] = new Array(TOTAL_FRAMES).fill(null);
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new window.Image();
      const idx = i;
      img.onload = img.onerror = () => {
        done++;
        arr[idx] = img;
        setLoadPct(Math.round((done / TOTAL_FRAMES) * 100));
        if (done === TOTAL_FRAMES) setReady(true);
      };
      img.src = `/frames/ezgif-frame-${pad(i + 1)}.jpg`;
      arr[i] = img;
    }
    images.current = arr;
  }, []);

  const draw = useCallback((frameIdx: number) => {
    const canvas = canvasRef.current;
    const img = images.current[frameIdx];
    if (!canvas || !img || !img.complete || !img.naturalWidth) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const cw = canvas.clientWidth;
    const ch = canvas.clientHeight;
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }
    const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
    ctx.drawImage(img, (cw - img.naturalWidth * s) / 2, (ch - img.naturalHeight * s) / 2, img.naturalWidth * s, img.naturalHeight * s);
  }, []);

  useEffect(() => {
    if (!ready) return;
    let animId: number;
    let lastTime = 0;
    const fps = 24;
    const interval = 1000 / fps;
    let frame = 0;

    const tick = (now: number) => {
      animId = requestAnimationFrame(tick);
      if (!lastTime) lastTime = now;
      const elapsed = now - lastTime;
      if (elapsed > interval) {
        lastTime = now - (elapsed % interval);
        draw(frame);
        frame = (frame + 1) % TOTAL_FRAMES;
        setCurrentFrame(frame);
      }
    };
    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [ready, draw]);

  useEffect(() => {
    if (!ready) return;
    const onResize = () => {
      const c = canvasRef.current;
      if (c) { c.width = 0; c.height = 0; }
      draw(currentFrame);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [ready, draw, currentFrame]);

  return (
    <div style={{ position: "relative", height: "82vh", background: "#020510", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
      {/* Loading overlay */}
      {!ready && (
        <div style={{ position: "absolute", inset: 0, zIndex: 50, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#020510" }}>
          <div style={{ position: "relative", width: 80, height: 80, marginBottom: 20 }}>
            <svg viewBox="0 0 80 80" style={{ width: "100%", height: "100%", transform: "rotate(-90deg)" }}>
              <circle cx="40" cy="40" r="34" fill="none" stroke="#0d1a2f" strokeWidth="6" />
              <circle cx="40" cy="40" r="34" fill="none" stroke="#00b4ff" strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 34 * loadPct / 100} 999`}
              />
            </svg>
            <span style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "monospace", fontSize: 11, color: "#00b4ff", fontWeight: 700 }}>
              {loadPct}%
            </span>
          </div>
          <p style={{ fontFamily: "monospace", fontSize: 9, color: "rgba(255,255,255,0.3)", letterSpacing: "0.25em", textTransform: "uppercase" }}>INITIALISING</p>
        </div>
      )}

      {/* Frame canvas */}
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: ready ? 1 : 0, transition: "opacity 0.5s" }} />

      {/* Gradients */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "linear-gradient(to bottom, rgba(2,5,16,0.3) 0%, transparent 60%, rgba(2,5,16,0.95) 100%)" }} />

      {/* Scroll down indicator */}
      {ready && (
        <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", zIndex: 10, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <span style={{ fontFamily: "monospace", fontSize: 9, color: "rgba(255,255,255,0.35)", letterSpacing: "0.22em", textTransform: "uppercase" }}>Explore AtomicSend</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.6 }} style={{ color: "#00b4ff" }}>
            <ChevronDown size={18} />
          </motion.div>
        </div>
      )}
    </div>
  );
}

/* ── HERO CONTENT START ── */
function HeroContent() {
  return (
    <section style={{ background: "#020510", padding: "80px 0 100px", position: "relative" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 clamp(24px, 6vw, 80px)" }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span style={{ display: "inline-block", fontFamily: "monospace", fontSize: 10, letterSpacing: "0.28em", color: "#00b4ff", background: "rgba(0,180,255,0.08)", border: "1px solid rgba(0,180,255,0.25)", padding: "5px 14px", borderRadius: 999, marginBottom: 24, textTransform: "uppercase" }}>
            AI & Marketing Agency
          </span>
          
          <h1 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: "clamp(34px, 5vw, 62px)", fontWeight: 900, color: "#ffffff", lineHeight: 1.15, marginBottom: 24, letterSpacing: "-0.02em" }}>
            Your business grows 24/7 <br />
            — even when <span style={{ color: "#00b4ff" }}>you don't.</span>
          </h1>

          <p style={{ fontSize: "clamp(15px, 1.5vw, 18px)", color: "rgba(255,255,255,0.55)", lineHeight: 1.8, marginBottom: 40, maxWidth: 640 }}>
            We build AI automation, chatbots, voice agents, and handle your marketing & social media — everything your business needs to grow on autopilot.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
            <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "16px 32px", background: "#00b4ff", color: "#020510", fontWeight: 700, borderRadius: 14, fontSize: 14, textTransform: "uppercase", letterSpacing: "0.07em", textDecoration: "none", boxShadow: "0 0 28px rgba(0,180,255,0.3)" }}>
              Book Free Strategy Call <ArrowRight size={15} />
            </Link>
            <Link href="/services" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "16px 32px", background: "transparent", border: "1px solid rgba(255,255,255,0.18)", color: "#ffffff", fontWeight: 600, borderRadius: 14, fontSize: 14, textTransform: "uppercase", letterSpacing: "0.07em", textDecoration: "none" }}>
              See Our Services
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ── PROBLEM & SOLUTION ── */
function ProblemSolution() {
  return (
    <section style={{ background: "#030916", padding: "100px 0", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 clamp(24px, 6vw, 80px)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 32 }}>
          {/* Problem Card */}
          <motion.div 
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ display: "flex" }}
          >
            <GlowCard glowColor="rgba(239, 68, 68, 0.12)" className="w-full">
              <span style={{ display: "inline-block", fontFamily: "monospace", fontSize: 10, letterSpacing: "0.28em", color: "#ef4444", background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.22)", padding: "5px 14px", borderRadius: 999, marginBottom: 20, textTransform: "uppercase" }}>
                THE PROBLEM
              </span>
              <h3 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: "clamp(22px, 3vw, 28px)", fontWeight: 800, color: "#ffffff", lineHeight: 1.2, marginBottom: 16 }}>
                You're losing customers <br /><span style={{ color: "#ef4444" }}>every hour</span> you're offline.
              </h3>
              <p style={{ fontSize: 15, color: "rgba(255,255,255,0.5)", lineHeight: 1.7 }}>
                Missed enquiries, no follow-ups, slow replies — your competitors are faster. Businesses that automate win. Businesses that don't, fall behind.
              </p>
            </GlowCard>
          </motion.div>

          {/* Solution Card */}
          <motion.div 
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{ display: "flex" }}
          >
            <GlowCard glowColor="rgba(0, 180, 255, 0.12)" className="w-full">
              <span style={{ display: "inline-block", fontFamily: "monospace", fontSize: 10, letterSpacing: "0.28em", color: "#00b4ff", background: "rgba(0,180,255,0.06)", border: "1px solid rgba(0,180,255,0.22)", padding: "5px 14px", borderRadius: 999, marginBottom: 20, textTransform: "uppercase" }}>
                THE SOLUTION
              </span>
              <h3 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: "clamp(22px, 3vw, 28px)", fontWeight: 800, color: "#ffffff", lineHeight: 1.2, marginBottom: 16 }}>
                AtomicSend handles your <br /><span style={{ color: "#00b4ff" }}>automation & marketing.</span>
              </h3>
              <p style={{ fontSize: 15, color: "rgba(255,255,255,0.5)", lineHeight: 1.7 }}>
                From AI chatbots and email flows to social media management and content creation — we are your full-stack growth team.
              </p>
            </GlowCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ── WHAT WE DO ── */
function WhatWeDo() {
  const services = [
    { icon: <Bot size={28} />, title: "AI Chatbots", desc: "24/7 customer support and lead capture on your website, WhatsApp, or Facebook — automated.", color: "#00b4ff" },
    { icon: <Mic size={28} />, title: "AI Voice Agents", desc: "Human-sounding AI that answers calls, books appointments, and handles enquiries around the clock.", color: "#7c3aed" },
    { icon: <TrendingUp size={28} />, title: "Social Media Marketing", desc: "Content creation, posting, engagement, and growth strategy for your brand across all platforms.", color: "#f59e0b" },
    { icon: <Mail size={28} />, title: "Email & CRM Automation", desc: "Automated follow-up sequences, lead nurturing, and client onboarding — running on autopilot.", color: "#22c55e" },
    { icon: <BarChart2 size={28} />, title: "Paid Advertising", desc: "Meta Ads and Google Ads campaigns managed to bring consistent leads and grow your revenue.", color: "#ec4899" },
    { icon: <Globe size={28} />, title: "Website Development", desc: "Fast, mobile-first, high-converting websites built with SEO and lead generation in mind.", color: "#00b4ff" },
  ];

  return (
    <section style={{ background: "#020510", padding: "100px 0", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 clamp(24px, 6vw, 80px)" }}>

        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: "center", marginBottom: 64 }}>
          <span style={{ display: "inline-block", fontFamily: "monospace", fontSize: 10, letterSpacing: "0.28em", color: "#00b4ff", background: "rgba(0,180,255,0.08)", border: "1px solid rgba(0,180,255,0.25)", padding: "5px 14px", borderRadius: 999, marginBottom: 20, textTransform: "uppercase" }}>
            WHAT WE DO
          </span>
          <h2 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: "clamp(30px, 4vw, 50px)", fontWeight: 900, color: "#ffffff", lineHeight: 1.15, letterSpacing: "-0.02em", marginBottom: 16 }}>
            AI automation <span style={{ color: "#00b4ff" }}>+</span> marketing,<br />all under one roof.
          </h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.45)", maxWidth: 520, margin: "0 auto" }}>
            We don't just build systems — we manage your entire digital presence so you can focus on running your business.
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
          {services.map((svc, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              style={{ display: "flex" }}
            >
              <GlowCard glowColor={`${svc.color}18`} className="w-full">
                <div style={{ width: 52, height: 52, borderRadius: 14, background: `${svc.color}15`, display: "flex", alignItems: "center", justifyContent: "center", color: svc.color, marginBottom: 20 }}>
                  {svc.icon}
                </div>
                <h3 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: 18, fontWeight: 700, color: "#ffffff", marginBottom: 10 }}>{svc.title}</h3>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", lineHeight: 1.7 }}>{svc.desc}</p>
              </GlowCard>
            </motion.div>
          ))}
        </div>

        <div style={{ marginTop: 48, textAlign: "center" }}>
          <Link href="/services" style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#00b4ff", fontSize: 15, fontWeight: 600, textDecoration: "none", borderBottom: "1px solid rgba(0,180,255,0.3)", paddingBottom: 2 }}>
            View all services <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ── REAL CLIENT SPOTLIGHT ── */
function ClientSpotlight() {
  return (
    <section style={{ background: "#030916", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "100px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 clamp(24px, 6vw, 80px)" }}>

        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: "center", marginBottom: 64 }}>
          <span style={{ display: "inline-block", fontFamily: "monospace", fontSize: 10, letterSpacing: "0.28em", color: "#00b4ff", background: "rgba(0,180,255,0.08)", border: "1px solid rgba(0,180,255,0.25)", padding: "5px 14px", borderRadius: 999, marginBottom: 20, textTransform: "uppercase" }}>
            OUR CLIENTS
          </span>
          <h2 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: "clamp(30px, 4vw, 50px)", fontWeight: 900, color: "#ffffff", lineHeight: 1.15, letterSpacing: "-0.02em" }}>
            Helping local brands <span style={{ color: "#00b4ff" }}>grow active presence.</span>
          </h2>
        </motion.div>

        <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>
          {/* Client 1: Jumbo Bites */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ background: "#0a0f1e", border: "1px solid rgba(0, 180, 255, 0.15)", borderRadius: 24, overflow: "hidden" }}
          >
            {/* Top label */}
            <div style={{ background: "rgba(0, 180, 255, 0.04)", borderBottom: "1px solid rgba(0, 180, 255, 0.12)", padding: "20px 36px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 46, height: 46, borderRadius: 12, overflow: "hidden", flexShrink: 0 }}>
                  <Image src="/images/jumbo_bites_logo.jpg" alt="Jumbo Bites Logo" width={46} height={46} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div>
                  <p style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: 20, fontWeight: 800, color: "#ffffff" }}>Jumbo Bites</p>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", fontFamily: "monospace" }}>Restaurant · India</p>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 8px rgba(34,197,94,0.6)" }} />
                <span style={{ fontSize: 13, color: "#22c55e", fontFamily: "monospace", fontWeight: 600 }}>Active · Currently Managing</span>
              </div>
            </div>

            {/* Content */}
            <div style={{ padding: "40px 36px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 48 }}>
              {/* What we manage */}
              <div>
                <p style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: "0.22em", color: "#00b4ff", textTransform: "uppercase", marginBottom: 20, fontWeight: 700 }}>WHAT WE MANAGE</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {[
                    "Complete social media management (Instagram, Facebook)",
                    "Content creation — photos, reels, captions & stories",
                    "Brand identity and visual consistency",
                    "Customer engagement and community management",
                    "Marketing strategy and campaign planning",
                    "Performance tracking and growth reporting",
                  ].map((item, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                      <CheckCircle size={16} style={{ color: "#00b4ff", flexShrink: 0, marginTop: 2 }} />
                      <p style={{ fontSize: 14, color: "rgba(255,255,255,0.65)", lineHeight: 1.6 }}>{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Story */}
              <div>
                <p style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: "0.22em", color: "#00b4ff", textTransform: "uppercase", marginBottom: 20, fontWeight: 700 }}>THE WORK</p>
                <p style={{ fontSize: 15, color: "rgba(255,255,255,0.55)", lineHeight: 1.8, marginBottom: 24 }}>
                  Jumbo Bites is AtomicSend's first marketing client. We took over their complete digital presence — handling social media, content creation, and marketing strategy from scratch.
                </p>
                <p style={{ fontSize: 15, color: "rgba(255,255,255,0.55)", lineHeight: 1.8, marginBottom: 32 }}>
                  This is ongoing work. We are building their online presence, growing their following, and turning their social media into a consistent source of new customers.
                </p>
                <div style={{ background: "rgba(0,180,255,0.04)", border: "1px solid rgba(0,180,255,0.12)", borderRadius: 14, padding: "20px 24px" }}>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", fontFamily: "monospace", letterSpacing: "0.1em", marginBottom: 8, textTransform: "uppercase" }}>SERVICES ACTIVE</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {["Social Media", "Content Creation", "Brand Strategy", "Community Mgmt", "Marketing"].map((tag, i) => (
                      <span key={i} style={{ fontSize: 12, fontFamily: "monospace", color: "#00b4ff", background: "rgba(0,180,255,0.08)", border: "1px solid rgba(0,180,255,0.2)", padding: "4px 12px", borderRadius: 6 }}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Client 2: Daastan Cafe */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            style={{ background: "#0a0f1e", border: "1px solid rgba(245,158,11,0.25)", borderRadius: 24, overflow: "hidden" }}
          >
            {/* Top label */}
            <div style={{ background: "rgba(245,158,11,0.06)", borderBottom: "1px solid rgba(245,158,11,0.15)", padding: "20px 36px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 46, height: 46, borderRadius: 12, overflow: "hidden", flexShrink: 0 }}>
                  <Image src="/images/daastan_logo.png" alt="Daastan Cafe Logo" width={46} height={46} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div>
                  <p style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: 20, fontWeight: 800, color: "#ffffff" }}>Daastan Cafe</p>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", fontFamily: "monospace" }}>Cafe & Lounge · India · @daastan.co_</p>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 8px rgba(34,197,94,0.6)" }} />
                <span style={{ fontSize: 13, color: "#22c55e", fontFamily: "monospace", fontWeight: 600 }}>Active · Currently Managing</span>
              </div>
            </div>

            {/* Content */}
            <div style={{ padding: "40px 36px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 48 }}>
              {/* What we manage */}
              <div>
                <p style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: "0.22em", color: "#f59e0b", textTransform: "uppercase", marginBottom: 20, fontWeight: 700 }}>WHAT WE MANAGE</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {[
                    "Complete marketing strategy planning & execution",
                    "Paid advertising campaigns (Meta Ads & Google Ads)",
                    "Online & offline marketing coordination",
                    "Full social media management & planning (@daastan.co_)",
                    "Creative content creation (Reels, stories, posts & photography)",
                    "Foot traffic analysis & brand growth tracking",
                  ].map((item, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                      <CheckCircle size={16} style={{ color: "#f59e0b", flexShrink: 0, marginTop: 2 }} />
                      <p style={{ fontSize: 14, color: "rgba(255,255,255,0.65)", lineHeight: 1.6 }}>{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Story */}
              <div>
                <p style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: "0.22em", color: "#f59e0b", textTransform: "uppercase", marginBottom: 20, fontWeight: 700 }}>THE WORK</p>
                <p style={{ fontSize: 15, color: "rgba(255,255,255,0.55)", lineHeight: 1.8, marginBottom: 24 }}>
                  AtomicSend drives the end-to-end marketing engine for Daastan Cafe. We designed a holistic marketing strategy that unites digital ads with offline community building.
                </p>
                <p style={{ fontSize: 15, color: "rgba(255,255,255,0.55)", lineHeight: 1.8, marginBottom: 32 }}>
                  We launch and optimize Google Ads and Meta Ads campaigns to drive online engagement and local bookings, while handling their entire content production and social media profile growth.
                </p>
                <div style={{ background: "rgba(245,158,11,0.04)", border: "1px solid rgba(245,158,11,0.12)", borderRadius: 14, padding: "20px 24px" }}>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", fontFamily: "monospace", letterSpacing: "0.1em", marginBottom: 8, textTransform: "uppercase" }}>SERVICES ACTIVE</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {["Marketing Strategy", "Google Ads", "Meta Ads", "Social Media", "Offline Marketing", "Content Creation"].map((tag, i) => (
                      <span key={i} style={{ fontSize: 12, fontFamily: "monospace", color: "#f59e0b", background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)", padding: "4px 12px", borderRadius: 6 }}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ── TEAM ── */
function Team() {
  const members = [
    { name: "Khushita Shende", role: "Co-Founder", focus: "Strategy & Client Success", initials: "KS", color: "#00b4ff" },
    { name: "Abhi Bhongade", role: "Co-Founder", focus: "AI Automation & Development", initials: "AB", color: "#7c3aed" },
    { name: "Vansh Bhagat", role: "Co-Founder", focus: "Marketing & Creative", initials: "VB", color: "#f59e0b" },
  ];

  return (
    <section style={{ background: "#020510", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "100px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 clamp(24px, 6vw, 80px)" }}>

        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: "center", marginBottom: 64 }}>
          <span style={{ display: "inline-block", fontFamily: "monospace", fontSize: 10, letterSpacing: "0.28em", color: "#00b4ff", background: "rgba(0,180,255,0.08)", border: "1px solid rgba(0,180,255,0.25)", padding: "5px 14px", borderRadius: 999, marginBottom: 20, textTransform: "uppercase" }}>
            THE TEAM
          </span>
          <h2 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: "clamp(30px, 4vw, 50px)", fontWeight: 900, color: "#ffffff", lineHeight: 1.15, letterSpacing: "-0.02em", marginBottom: 16 }}>
            Three founders. <span style={{ color: "#00b4ff" }}>One mission.</span>
          </h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.45)", maxWidth: 480, margin: "0 auto" }}>
            We're a tight-knit team combining AI expertise, development skills, and creative marketing — built to help businesses grow.
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 28, maxWidth: 960, margin: "0 auto" }}>
          {members.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              style={{ background: "#0a0f1e", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 22, padding: "40px 32px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}
            >
              <div style={{ width: 80, height: 80, borderRadius: "50%", background: `${m.color}15`, border: `2px solid ${m.color}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, fontWeight: 800, color: m.color, fontFamily: "var(--font-space-grotesk), sans-serif" }}>
                {m.initials}
              </div>
              <div>
                <h3 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: 20, fontWeight: 800, color: "#ffffff", marginBottom: 4 }}>{m.name}</h3>
                <p style={{ fontSize: 13, color: m.color, fontFamily: "monospace", fontWeight: 600, letterSpacing: "0.05em", marginBottom: 8 }}>{m.role}</p>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", lineHeight: 1.6 }}>{m.focus}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── HOW IT WORKS (NUMBER-FREE) ── */
function Process() {
  const steps = [
    { title: "Free Strategy Call", desc: "30 minutes. We understand your business, your goals, and exactly where we can help.", icon: <MessageCircle size={22} /> },
    { title: "Custom Plan & Proposal", desc: "We map out a clear action plan — services, timelines, and transparent pricing upfront.", icon: <Shield size={22} /> },
    { title: "We Get to Work", desc: "Our team builds your automations and manages your marketing — you stay focused on running your business.", icon: <Zap size={22} /> },
    { title: "Growth & Support", desc: "We monitor, report, and continuously improve. Long-term partnership, not a one-off job.", icon: <Clock size={22} /> },
  ];

  return (
    <section style={{ background: "#030916", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "100px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 clamp(24px, 6vw, 80px)" }}>

        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: "center", marginBottom: 72 }}>
          <span style={{ display: "inline-block", fontFamily: "monospace", fontSize: 10, letterSpacing: "0.28em", color: "#00b4ff", background: "rgba(0,180,255,0.08)", border: "1px solid rgba(0,180,255,0.25)", padding: "5px 14px", borderRadius: 999, marginBottom: 20, textTransform: "uppercase" }}>
            HOW WE WORK
          </span>
          <h2 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: "clamp(30px, 4vw, 50px)", fontWeight: 900, color: "#ffffff", lineHeight: 1.15, letterSpacing: "-0.02em", marginBottom: 16 }}>
            Simple, transparent,<br /><span style={{ color: "#00b4ff" }}>results-focused.</span>
          </h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.45)", maxWidth: 440, margin: "0 auto" }}>
            No complexity. No jargon. We keep you informed at every step.
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24 }}>
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              style={{ display: "flex" }}
            >
              <GlowCard glowColor="rgba(0, 180, 255, 0.12)" className="w-full relative">
                {/* Sleek top indicator bar */}
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, #00b4ff, transparent)` }} />
                
                <div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(0,180,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#00b4ff", marginBottom: 20 }}>
                  {step.icon}
                </div>
                <h3 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: 19, fontWeight: 700, color: "#ffffff", marginBottom: 12 }}>{step.title}</h3>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", lineHeight: 1.65 }}>{step.desc}</p>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── FINAL CTA ── */
function CTA() {
  return (
    <section style={{ background: "#020510", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "120px 0" }}>
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "0 clamp(24px, 6vw, 80px)", textAlign: "center" }}>
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <span style={{ display: "inline-block", fontFamily: "monospace", fontSize: 10, letterSpacing: "0.28em", color: "#00b4ff", background: "rgba(0,180,255,0.08)", border: "1px solid rgba(0,180,255,0.25)", padding: "5px 14px", borderRadius: 999, marginBottom: 28, textTransform: "uppercase" }}>
            LET'S WORK TOGETHER
          </span>
          <h2 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 900, color: "#ffffff", lineHeight: 1.15, letterSpacing: "-0.02em", marginBottom: 20 }}>
            Ready to grow your<br /><span style={{ color: "#00b4ff" }}>business with us?</span>
          </h2>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.5)", lineHeight: 1.7, marginBottom: 44, maxWidth: 500, margin: "0 auto 44px" }}>
            Book a free strategy call with our team. We'll understand your business and tell you exactly how we can help — no pressure, no obligation.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center" }}>
            <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "16px 36px", background: "#00b4ff", color: "#020510", fontWeight: 700, fontSize: 15, borderRadius: 14, textDecoration: "none", textTransform: "uppercase", letterSpacing: "0.08em", boxShadow: "0 0 32px rgba(0,180,255,0.3)" }}>
              Book Free Call <ArrowRight size={16} />
            </Link>
            <a href="https://wa.me/918208648508" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "16px 36px", background: "transparent", border: "1px solid rgba(255,255,255,0.2)", color: "#ffffff", fontWeight: 600, fontSize: 15, borderRadius: 14, textDecoration: "none" }}>
              <MessageCircle size={16} /> WhatsApp Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ── PAGE ── */
export default function Home() {
  return (
    <main>
      <VideoHero />
      <HeroContent />
      <ProblemSolution />
      <WhatWeDo />
      <ClientSpotlight />
      <Team />
      <Process />
      <CTA />
    </main>
  );
}

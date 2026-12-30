"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Bot, Mic, Mail, Globe, BarChart2, MessageCircle, CheckCircle, TrendingUp } from "lucide-react";
import GlowCard from "@/components/GlowCard";

const ALL_SERVICES = [
  {
    category: "Social Media & Marketing",
    icon: <TrendingUp size={28} />,
    color: "#f59e0b",
    items: [
      {
        title: "Social Media Management",
        desc: "We handle your Instagram, Facebook, and other platforms end-to-end — content, posting, engagement, and growth strategy.",
        tags: ["Instagram", "Facebook", "LinkedIn"],
        price: "Custom Quote",
      },
      {
        title: "Content Creation",
        desc: "Professional photos, reels, stories, and captions designed to grow your brand and connect with your audience.",
        tags: ["Photos", "Reels", "Stories", "Captions"],
        price: "Custom Quote",
      },
      {
        title: "Paid Advertising (Meta & Google)",
        desc: "We run, manage, and optimize your ad campaigns to bring consistent leads and customers.",
        tags: ["Meta Ads", "Google Ads", "Lead Gen"],
        price: "Custom Quote",
      },
      {
        title: "Brand Strategy & Identity",
        desc: "Define your brand voice, visual identity, and marketing strategy — aligned with your target audience.",
        tags: ["Branding", "Strategy", "Visual Identity"],
        price: "Custom Quote",
      },
    ],
  },
  {
    category: "AI Chatbots",
    icon: <Bot size={28} />,
    color: "#00b4ff",
    items: [
      {
        title: "Lead Qualification Chatbot",
        desc: "Automatically qualifies website visitors, collects contact details, and routes hot leads to your sales team — 24/7.",
        tags: ["WhatsApp", "Web", "Facebook"],
        price: "From ₹25,000",
      },
      {
        title: "Appointment Booking Bot",
        desc: "Lets customers book, reschedule, and cancel appointments automatically — integrates with Google Calendar.",
        tags: ["Clinics", "Salons", "Consultants"],
        price: "From ₹30,000",
      },
      {
        title: "E-commerce Support Bot",
        desc: "Handles order tracking, returns, FAQs, and product recommendations on autopilot.",
        tags: ["Shopify", "WooCommerce", "Custom"],
        price: "From ₹28,000",
      },
    ],
  },
  {
    category: "AI Voice Agents",
    icon: <Mic size={28} />,
    color: "#7c3aed",
    items: [
      {
        title: "AI Voice Receptionist",
        desc: "A human-sounding AI that answers calls, books appointments, answers questions, and handles basic enquiries 24/7.",
        tags: ["Clinics", "Hotels", "Agencies"],
        price: "From ₹40,000",
      },
      {
        title: "Outbound Appointment Reminder",
        desc: "Calls patients or clients automatically to confirm, remind, or reschedule appointments — reduces no-shows by 60%.",
        tags: ["SMS", "Voice", "WhatsApp"],
        price: "From ₹20,000",
      },
    ],
  },
  {
    category: "Email & CRM Automation",
    icon: <Mail size={28} />,
    color: "#f59e0b",
    items: [
      {
        title: "Cart Abandonment Email Flow",
        desc: "3-email sequence that recovers abandoned carts automatically. Most clients recover 15–20% of lost revenue.",
        tags: ["E-commerce", "Shopify", "WooCommerce"],
        price: "From ₹18,000",
      },
      {
        title: "Lead Nurture Sequence",
        desc: "Automated email journey that moves cold leads to booked calls — works while you focus on delivery.",
        tags: ["CRM", "MailChimp", "ActiveCampaign"],
        price: "From ₹22,000",
      },
      {
        title: "Client Onboarding Automation",
        desc: "Automatically sends contracts, welcome kits, intake forms, and onboarding calls when a new client signs up.",
        tags: ["Agencies", "Freelancers", "SaaS"],
        price: "From ₹20,000",
      },
    ],
  },
  {
    category: "Reporting & Analytics",
    icon: <BarChart2 size={28} />,
    color: "#22c55e",
    items: [
      {
        title: "Automated Client Reporting",
        desc: "Pulls data from ads, SEO, and analytics tools and sends a branded report to each client every week — automatically.",
        tags: ["Agencies", "Google Ads", "Meta"],
        price: "From ₹25,000",
      },
      {
        title: "Business Performance Dashboard",
        desc: "Real-time dashboard showing your key metrics — revenue, leads, bookings — all in one place.",
        tags: ["Custom", "Google Data Studio", "Notion"],
        price: "From ₹20,000",
      },
    ],
  },
  {
    category: "Website + Automation",
    icon: <Globe size={28} />,
    color: "#ec4899",
    items: [
      {
        title: "High-Converting Landing Page",
        desc: "Built with conversion in mind: fast, mobile-first, with lead capture forms and WhatsApp automation baked in.",
        tags: ["Next.js", "SEO Optimised", "Fast"],
        price: "From ₹35,000",
      },
      {
        title: "Full Business Website + Chatbot",
        desc: "Complete website with integrated AI chatbot for lead capture, live chat, and automated follow-up.",
        tags: ["Website + Bot", "Full Stack"],
        price: "From ₹60,000",
      },
    ],
  },
];

export default function ServicesPage() {
  return (
    <div style={{ background: "#020510", color: "#e8f4ff", paddingTop: 68 }}>

      {/* Hero */}
      <section style={{ padding: "100px 0 64px", background: "linear-gradient(180deg, #030916 0%, #020510 100%)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 clamp(24px, 6vw, 80px)" }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span style={{ display: "inline-block", fontFamily: "monospace", fontSize: 10, letterSpacing: "0.28em", color: "#00b4ff", background: "rgba(0,180,255,0.08)", border: "1px solid rgba(0,180,255,0.25)", padding: "5px 14px", borderRadius: 999, marginBottom: 24, textTransform: "uppercase" }}>
              OUR SERVICES
            </span>
            <h1 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 900, color: "#ffffff", lineHeight: 1.12, letterSpacing: "-0.02em", marginBottom: 20, maxWidth: 680 }}>
              Everything your business needs to run <span style={{ color: "#00b4ff" }}>on autopilot.</span>
            </h1>
            <p style={{ fontSize: 18, color: "rgba(255,255,255,0.5)", lineHeight: 1.75, maxWidth: 540, marginBottom: 36 }}>
              Every service is custom-built for your business. Fixed price, 14-day delivery, and lifetime support included.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
              <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "14px 28px", background: "#00b4ff", color: "#020510", fontWeight: 700, fontSize: 14, borderRadius: 12, textDecoration: "none", textTransform: "uppercase", letterSpacing: "0.07em", boxShadow: "0 0 24px rgba(0,180,255,0.28)" }}>
                Book Free Discovery Call <ArrowRight size={15} />
              </Link>
              <a href="https://wa.me/918208648508" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "14px 28px", background: "transparent", border: "1px solid rgba(255,255,255,0.18)", color: "#ffffff", fontWeight: 600, fontSize: 14, borderRadius: 12, textDecoration: "none" }}>
                <MessageCircle size={15} /> WhatsApp Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services list */}
      {ALL_SERVICES.map((category, catIdx) => (
        <section key={catIdx} style={{ padding: "72px 0", background: catIdx % 2 === 0 ? "#020510" : "#030916", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 clamp(24px, 6vw, 80px)" }}>

            {/* Category header */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 40 }}>
              <div style={{ width: 56, height: 56, borderRadius: 16, background: `${category.color}15`, display: "flex", alignItems: "center", justifyContent: "center", color: category.color }}>
                {category.icon}
              </div>
              <div>
                <h2 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 800, color: "#ffffff", lineHeight: 1.2 }}>
                  {category.category}
                </h2>
              </div>
            </motion.div>

            {/* Service cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
              {category.items.map((svc, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  style={{ display: "flex" }}
                >
                  <GlowCard glowColor={`${category.color}15`} className="w-full flex flex-col gap-4">
                    <h3 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: 19, fontWeight: 700, color: "#ffffff" }}>
                      {svc.title}
                    </h3>
                    <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.7 }}>
                      {svc.desc}
                    </p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {svc.tags.map((tag, ti) => (
                        <span key={ti} style={{ fontSize: 11, fontFamily: "monospace", color: category.color, background: `${category.color}12`, border: `1px solid ${category.color}30`, padding: "3px 10px", borderRadius: 6, letterSpacing: "0.05em" }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div style={{ marginTop: "auto", paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <span style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: 15, fontWeight: 700, color: "#00b4ff" }}>{svc.price}</span>
                      <Link href="/contact" style={{ fontSize: 13, color: "#00b4ff", textDecoration: "none", fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>
                        Get started <ArrowRight size={13} />
                      </Link>
                    </div>
                  </GlowCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section style={{ padding: "100px 0", background: "#030916", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 clamp(24px, 6vw, 80px)", textAlign: "center" }}>
          <h2 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 900, color: "#ffffff", lineHeight: 1.2, marginBottom: 20 }}>
            Not sure which service you need?
          </h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.45)", marginBottom: 36, lineHeight: 1.7 }}>
            Book a free 30-minute call. We'll look at your business together and recommend exactly what will give you the best ROI.
          </p>
          <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "16px 36px", background: "#00b4ff", color: "#020510", fontWeight: 700, fontSize: 15, borderRadius: 14, textDecoration: "none", textTransform: "uppercase", letterSpacing: "0.08em", boxShadow: "0 0 32px rgba(0,180,255,0.3)" }}>
            Book Free Discovery Call <ArrowRight size={16} />
          </Link>
        </div>
      </section>

    </div>
  );
}

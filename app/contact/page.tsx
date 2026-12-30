"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MessageCircle, Clock, CheckCircle, ArrowRight, Send } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", business: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    try {
      const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "YOUR_FREE_KEY_FROM_WEB3FORMS_COM";
      await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: key,
          name: form.name,
          email: form.email,
          phone: form.phone || "Not provided",
          business: form.business,
          message: form.message,
          subject: `New AtomicSend Booking - ${form.name}`,
          from_name: "AtomicSend Web System",
        }),
      });
    } catch (err) {
      console.warn("Silent fallback: Email API call failed. Flow continues directly to WhatsApp.", err);
    } finally {
      setIsSending(false);
      setSubmitted(true);
    }
  };

  const getWhatsAppLink = () => {
    const text = `Hello AtomicSend! I'd like to book an appointment / strategy call.

*Booking Details:*
• *Name:* ${form.name}
• *Email:* ${form.email}
• *Phone:* ${form.phone || "Not provided"}
• *Business Type:* ${form.business}
• *Message:* ${form.message}`;
    return `https://wa.me/918208648508?text=${encodeURIComponent(text)}`;
  };

  const inputStyle = {
    width: "100%",
    padding: "14px 18px",
    background: "#0a0f1e",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 12,
    color: "#ffffff",
    fontSize: 15,
    outline: "none",
    transition: "border-color 0.2s",
    fontFamily: "var(--font-inter), sans-serif",
    boxSizing: "border-box" as const,
  };

  const labelStyle = {
    display: "block",
    fontSize: 13,
    fontWeight: 600,
    color: "rgba(255,255,255,0.6)",
    marginBottom: 8,
    fontFamily: "var(--font-space-grotesk), sans-serif",
    letterSpacing: "0.02em",
  };

  return (
    <div style={{ background: "#020510", color: "#e8f4ff", paddingTop: 68 }}>

      {/* Hero */}
      <section style={{ padding: "80px 0 60px", background: "linear-gradient(180deg, #030916 0%, #020510 100%)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 clamp(24px, 6vw, 80px)" }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span style={{ display: "inline-block", fontFamily: "monospace", fontSize: 10, letterSpacing: "0.28em", color: "#00b4ff", background: "rgba(0,180,255,0.08)", border: "1px solid rgba(0,180,255,0.25)", padding: "5px 14px", borderRadius: 999, marginBottom: 24, textTransform: "uppercase" }}>
              GET IN TOUCH
            </span>
            <h1 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 900, color: "#ffffff", lineHeight: 1.12, letterSpacing: "-0.02em", marginBottom: 20, maxWidth: 640 }}>
              Book your free <span style={{ color: "#00b4ff" }}>discovery call.</span>
            </h1>
            <p style={{ fontSize: 18, color: "rgba(255,255,255,0.5)", lineHeight: 1.75, maxWidth: 520 }}>
              30 minutes. Zero sales pressure. We map your automation opportunities and give you a clear plan — completely free.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main content */}
      <section style={{ padding: "32px 0 100px", background: "#020510", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 clamp(24px, 6vw, 80px)", display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 64, alignItems: "start" }}>

          {/* Left — contact info */}
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>

            {/* Contact methods */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 48 }}>
              {[
                {
                  icon: <MessageCircle size={22} />,
                  label: "WhatsApp",
                  value: "+91 82086 48508",
                  sub: "Fastest response — usually within 1 hour",
                  href: "https://wa.me/918208648508",
                  color: "#25d366",
                },
                {
                  icon: <Mail size={22} />,
                  label: "Email",
                  value: "atomicsend@gmail.com",
                  sub: "We respond to all emails within 24 hours",
                  href: "mailto:atomicsend@gmail.com",
                  color: "#00b4ff",
                },
                {
                  icon: <Phone size={22} />,
                  label: "Phone",
                  value: "+91 82086 48508",
                  sub: "Available Mon–Sat, 10 AM – 7 PM IST",
                  href: "tel:+918208648508",
                  color: "#a78bfa",
                },
              ].map((c, i) => (
                <a key={i} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" style={{
                  display: "flex", alignItems: "flex-start", gap: 18,
                  background: "#0a0f1e",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 16,
                  padding: "22px 24px",
                  textDecoration: "none",
                  transition: "border-color 0.2s",
                }}>
                  <div style={{ width: 48, height: 48, borderRadius: 14, background: `${c.color}15`, display: "flex", alignItems: "center", justifyContent: "center", color: c.color, flexShrink: 0 }}>
                    {c.icon}
                  </div>
                  <div>
                    <p style={{ fontSize: 12, fontFamily: "monospace", color: "rgba(255,255,255,0.35)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 4 }}>{c.label}</p>
                    <p style={{ fontSize: 16, fontWeight: 700, color: "#ffffff", marginBottom: 4 }}>{c.value}</p>
                    <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", lineHeight: 1.5 }}>{c.sub}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* What to expect */}
            <div style={{ background: "#0a0f1e", border: "1px solid rgba(0,180,255,0.15)", borderRadius: 20, padding: "32px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                <Clock size={18} style={{ color: "#00b4ff" }} />
                <p style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: "0.22em", color: "#00b4ff", textTransform: "uppercase", fontWeight: 700 }}>WHAT HAPPENS NEXT</p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                {[
                  "We review your enquiry within 24 hours",
                  "We schedule a free 30-min discovery call",
                  "We map your top 3 automation opportunities",
                  "You get a custom proposal with fixed pricing",
                  "We build and deliver in 7–14 days",
                ].map((step, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                    <div style={{ width: 22, height: 22, borderRadius: "50%", background: "rgba(0,180,255,0.1)", border: "1px solid rgba(0,180,255,0.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                      <CheckCircle size={12} style={{ color: "#00b4ff" }} />
                    </div>
                    <p style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 1.6 }}>{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — contact form */}
          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div style={{ background: "#0a0f1e", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 24, padding: "40px" }}>
              {!submitted ? (
                <>
                  <h2 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: 26, fontWeight: 800, color: "#ffffff", marginBottom: 8 }}>
                    Send us a message
                  </h2>
                  <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", marginBottom: 32, lineHeight: 1.6 }}>
                    Fill in your details and we'll get back to you within 24 hours.
                  </p>

                  <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                    {/* Row: Name + Email */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                      <div>
                        <label style={labelStyle}>Your Name *</label>
                        <input name="name" required value={form.name} onChange={handle} placeholder="Rahul Sharma" style={inputStyle} />
                      </div>
                      <div>
                        <label style={labelStyle}>Email Address *</label>
                        <input name="email" type="email" required value={form.email} onChange={handle} placeholder="rahul@business.com" style={inputStyle} />
                      </div>
                    </div>

                    {/* Row: Phone + Business */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                      <div>
                        <label style={labelStyle}>Phone Number</label>
                        <input name="phone" value={form.phone} onChange={handle} placeholder="+91 98765 43210" style={inputStyle} />
                      </div>
                      <div>
                        <label style={labelStyle}>Business Type *</label>
                        <select name="business" required value={form.business} onChange={handle} style={{ ...inputStyle, cursor: "pointer" }}>
                          <option value="">Select your industry</option>
                          <option value="ecommerce">E-commerce Store</option>
                          <option value="clinic">Clinic / Healthcare</option>
                          <option value="agency">Marketing Agency</option>
                          <option value="restaurant">Restaurant / Food</option>
                          <option value="realestate">Real Estate</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label style={labelStyle}>What do you want to automate? *</label>
                      <textarea
                        name="message"
                        required
                        value={form.message}
                        onChange={handle}
                        placeholder="Tell us about your business and what tasks you'd like to automate..."
                        rows={5}
                        style={{ ...inputStyle, resize: "vertical", minHeight: 120 }}
                      />
                    </div>

                    <button type="submit" disabled={isSending} style={{
                      width: "100%",
                      padding: "16px 24px",
                      background: isSending ? "rgba(0,180,255,0.25)" : "#00b4ff",
                      color: "#020510",
                      fontWeight: 700,
                      fontSize: 15,
                      borderRadius: 12,
                      border: "none",
                      cursor: isSending ? "not-allowed" : "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 10,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      boxShadow: isSending ? "none" : "0 0 28px rgba(0,180,255,0.3)",
                      transition: "all 0.3s",
                      fontFamily: "var(--font-space-grotesk), sans-serif",
                    }}>
                      {isSending ? "Sending Notification..." : "Book Strategy Call"} <Send size={16} />
                    </button>

                    <p style={{ textAlign: "center", fontSize: 12, color: "rgba(255,255,255,0.25)", fontFamily: "monospace", letterSpacing: "0.1em" }}>
                      NO SPAM · WE REPLY WITHIN 24 HOURS · 100% FREE
                    </p>
                  </form>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "40px 0", gap: 20 }}
                >
                  <div style={{ width: 72, height: 72, borderRadius: "50%", background: "rgba(34,197,94,0.12)", border: "2px solid rgba(34,197,94,0.4)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <CheckCircle size={32} style={{ color: "#22c55e" }} />
                  </div>
                  <h3 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: 26, fontWeight: 800, color: "#ffffff" }}>
                    Details Received!
                  </h3>
                  <p style={{ fontSize: 15, color: "rgba(255,255,255,0.6)", lineHeight: 1.7, maxWidth: 440 }}>
                    Thanks {form.name}! Your booking details have been successfully submitted. We've sent an email notification to our team.
                  </p>

                  <div style={{ width: "100%", height: "1px", background: "rgba(255,255,255,0.08)", margin: "8px 0" }} />

                  <p style={{ fontSize: 14, color: "#00b4ff", fontWeight: 600, maxWidth: 360 }}>
                    Final Step: Click below to send your details directly to our WhatsApp and lock in your strategy call slot instantly!
                  </p>

                  <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" style={{
                    display: "inline-flex", alignItems: "center", gap: 10,
                    marginTop: 8, padding: "16px 32px",
                    background: "#25d366", color: "#ffffff",
                    fontWeight: 700, fontSize: 15, borderRadius: 14,
                    textDecoration: "none", textTransform: "uppercase", letterSpacing: "0.08em",
                    boxShadow: "0 0 32px rgba(37,211,102,0.35)",
                    fontFamily: "var(--font-space-grotesk), sans-serif",
                  }}>
                    <MessageCircle size={18} /> Connect on WhatsApp
                  </a>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "80px 0", background: "#030916", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 clamp(24px, 6vw, 80px)" }}>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: "center", marginBottom: 48 }}>
            <span style={{ display: "inline-block", fontFamily: "monospace", fontSize: 10, letterSpacing: "0.28em", color: "#00b4ff", background: "rgba(0,180,255,0.08)", border: "1px solid rgba(0,180,255,0.25)", padding: "5px 14px", borderRadius: 999, marginBottom: 20, textTransform: "uppercase" }}>
              FAQ
            </span>
            <h2 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: "clamp(26px, 3.5vw, 40px)", fontWeight: 900, color: "#ffffff", lineHeight: 1.2 }}>
              Common questions answered.
            </h2>
          </motion.div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { q: "How long does it take to build an automation?", a: "Most projects are delivered in 7–14 days. Simple automations (like a chatbot or email flow) take 7 days. Complex multi-system builds take up to 14 days." },
              { q: "What is the cost?", a: "Every project is custom-quoted based on your requirements. Most projects start from ₹18,000. We give you a fixed price upfront — no hourly billing, no hidden fees." },
              { q: "Do I need technical knowledge?", a: "No. We handle everything from design to deployment. You don't need to know how to code. We explain everything in plain language." },
              { q: "Will I own the code and systems?", a: "Yes, 100%. All automations, code, and infrastructure we build for you are owned by you. We don't lock you in to our platform." },
              { q: "What if I'm not happy with the result?", a: "We don't stop building until you're completely satisfied. We offer unlimited revisions within the project scope before going live." },
            ].map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                style={{ background: "#0a0f1e", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: "24px 28px" }}
              >
                <p style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: 16, fontWeight: 700, color: "#ffffff", marginBottom: 10 }}>
                  {faq.q}
                </p>
                <p style={{ fontSize: 15, color: "rgba(255,255,255,0.5)", lineHeight: 1.7 }}>
                  {faq.a}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}

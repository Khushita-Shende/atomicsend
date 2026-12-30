import Link from "next/link";
import { Mail, Phone, ArrowRight } from "lucide-react";

const IconInstagram = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
  </svg>
);

const IconLinkedin = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const IconX = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4l16 16M20 4L4 20"/>
  </svg>
);

export default function Footer() {
  return (
    <footer style={{ background: "#030916", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
      {/* CTA Strip */}
      <div style={{ background: "linear-gradient(135deg, rgba(0,180,255,0.08) 0%, rgba(0,80,160,0.08) 100%)", borderBottom: "1px solid rgba(0,180,255,0.1)", padding: "40px clamp(24px, 6vw, 80px)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 20 }}>
          <div>
            <p style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: 22, fontWeight: 700, color: "#ffffff", marginBottom: 6 }}>
              Ready to grow your business?
            </p>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)" }}>
              Free strategy call. No pressure. No obligation.
            </p>
          </div>
          <Link href="/contact" style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "14px 28px",
            background: "#00b4ff",
            color: "#020510",
            fontWeight: 700,
            fontSize: 14,
            borderRadius: 12,
            textDecoration: "none",
            textTransform: "uppercase",
            letterSpacing: "0.07em",
            boxShadow: "0 0 24px rgba(0,180,255,0.3)",
            whiteSpace: "nowrap",
          }}>
            Book Free Call <ArrowRight size={15} />
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "64px clamp(24px, 6vw, 80px) 48px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48 }}>

          {/* Brand column */}
          <div>
            <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg, #00b4ff 0%, #0077cc 100%)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 12px rgba(0,180,255,0.35)" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="3" fill="white" />
                  <ellipse cx="12" cy="12" rx="9" ry="4.5" stroke="white" strokeWidth="1.5" fill="none" />
                  <ellipse cx="12" cy="12" rx="9" ry="4.5" stroke="white" strokeWidth="1.5" fill="none" transform="rotate(60 12 12)" />
                  <ellipse cx="12" cy="12" rx="9" ry="4.5" stroke="white" strokeWidth="1.5" fill="none" transform="rotate(120 12 12)" />
                </svg>
              </div>
              <span style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontWeight: 700, fontSize: 17, color: "#ffffff" }}>
                ATOMIC<span style={{ color: "#00b4ff" }}>SEND</span>
              </span>
            </Link>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", lineHeight: 1.7, marginBottom: 24, maxWidth: 280 }}>
              AI automation agency building chatbots, voice agents, and workflow systems that run your business 24/7 — automatically.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <a href="mailto:atomicsend@gmail.com" style={{ display: "flex", alignItems: "center", gap: 10, color: "rgba(255,255,255,0.45)", fontSize: 14, textDecoration: "none", transition: "color 0.2s" }}>
                <Mail size={15} style={{ color: "#00b4ff" }} />
                atomicsend@gmail.com
              </a>
              <a href="tel:+918208648508" style={{ display: "flex", alignItems: "center", gap: 10, color: "rgba(255,255,255,0.45)", fontSize: 14, textDecoration: "none", transition: "color 0.2s" }}>
                <Phone size={15} style={{ color: "#00b4ff" }} />
                +91 82086 48508
              </a>
            </div>
            {/* Social icons */}
            <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
              {[
                { icon: <IconInstagram />, href: "#" },
                { icon: <IconLinkedin />, href: "#" },
                { icon: <IconX />, href: "#" },
              ].map((s, i) => (
                <a key={i} href={s.href} style={{
                  width: 36, height: 36, borderRadius: 9,
                  border: "1px solid rgba(255,255,255,0.1)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "rgba(255,255,255,0.4)",
                  textDecoration: "none",
                  transition: "all 0.2s",
                }}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <p style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: "0.22em", color: "#00b4ff", textTransform: "uppercase", marginBottom: 20, fontWeight: 700 }}>
              COMPANY
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Results", href: "/results" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <Link key={link.href} href={link.href} style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", textDecoration: "none", transition: "color 0.2s" }}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <p style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: "0.22em", color: "#00b4ff", textTransform: "uppercase", marginBottom: 20, fontWeight: 700 }}>
              SERVICES
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { label: "AI Chatbots", href: "/services" },
                { label: "AI Voice Agents", href: "/services" },
                { label: "Email Automation", href: "/services" },
                { label: "Website Build", href: "/services" },
                { label: "All Services", href: "/services" },
              ].map((link, i) => (
                <Link key={i} href={link.href} style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", textDecoration: "none", transition: "color 0.2s" }}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Industries */}
          <div>
            <p style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: "0.22em", color: "#00b4ff", textTransform: "uppercase", marginBottom: 20, fontWeight: 700 }}>
              INDUSTRIES
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { label: "E-commerce Stores", href: "/services" },
                { label: "Marketing Agencies", href: "/services" },
                { label: "Dental & Medical", href: "/services" },
                { label: "Portfolio", href: "/portfolio" },
              ].map((link, i) => (
                <Link key={i} href={link.href} style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", textDecoration: "none", transition: "color 0.2s" }}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ marginTop: 64, paddingTop: 24, borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.2)" }}>
            © 2026 AtomicSend. All rights reserved.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <span style={{ fontFamily: "monospace", fontSize: 11, color: "rgba(255,255,255,0.2)", letterSpacing: "0.15em" }}>
              Built with precision for growth.
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 6px rgba(34,197,94,0.6)", animation: "pulse 2s infinite" }} />
              <span style={{ fontFamily: "monospace", fontSize: 11, color: "rgba(255,255,255,0.25)" }}>Systems Online</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

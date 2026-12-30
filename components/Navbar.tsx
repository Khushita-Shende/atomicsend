"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/results", label: "Results" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        height: 68,
        display: "flex",
        alignItems: "center",
        padding: "0 clamp(20px, 5vw, 64px)",
        background: scrolled ? "rgba(2,5,16,0.92)" : "rgba(2,5,16,0.5)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: scrolled ? "1px solid rgba(0,180,255,0.12)" : "1px solid transparent",
        transition: "all 0.3s ease",
      }}>

        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
          <div style={{
            width: 34, height: 34,
            borderRadius: 9,
            background: "linear-gradient(135deg, #00b4ff 0%, #0077cc 100%)",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 0 16px rgba(0,180,255,0.4)",
            overflow: "hidden",
          }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="2.5" fill="white" />
              {/* Outer orbit — spinning */}
              <ellipse cx="12" cy="12" rx="9" ry="4" stroke="rgba(255,255,255,0.9)" strokeWidth="1.2" fill="none"
                style={{ transformOrigin: "12px 12px", animation: "logo-spin1 4s linear infinite" }} />
              {/* Middle orbit — counter-spin */}
              <ellipse cx="12" cy="12" rx="9" ry="4" stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" fill="none"
                style={{ transformOrigin: "12px 12px", animation: "logo-spin2 6s linear infinite" }} />
              {/* Inner orbit — slower spin */}
              <ellipse cx="12" cy="12" rx="9" ry="4" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" fill="none"
                style={{ transformOrigin: "12px 12px", animation: "logo-spin3 9s linear infinite" }} />
              <style>{`
                @keyframes logo-spin1 { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                @keyframes logo-spin2 { from { transform: rotate(60deg); } to { transform: rotate(420deg); } }
                @keyframes logo-spin3 { from { transform: rotate(120deg); } to { transform: rotate(480deg); } }
              `}</style>
            </svg>
          </div>
          <span style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontWeight: 700, fontSize: 18, color: "#ffffff", letterSpacing: "-0.01em" }}>
            ATOMIC<span style={{ color: "#00b4ff" }}>SEND</span>
          </span>
        </Link>

        {/* Desktop nav links */}
        <nav style={{ display: "flex", alignItems: "center", gap: 6, marginLeft: 48, flex: 1 }}>
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  padding: "8px 14px",
                  borderRadius: 8,
                  fontSize: 14,
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? "#00b4ff" : "rgba(255,255,255,0.6)",
                  textDecoration: "none",
                  transition: "all 0.2s",
                  background: isActive ? "rgba(0,180,255,0.08)" : "transparent",
                  border: isActive ? "1px solid rgba(0,180,255,0.2)" : "1px solid transparent",
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* CTA button */}
        <Link href="/contact" style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "10px 22px",
          background: "#00b4ff",
          color: "#020510",
          fontWeight: 700,
          fontSize: 13,
          borderRadius: 10,
          textDecoration: "none",
          letterSpacing: "0.05em",
          textTransform: "uppercase",
          boxShadow: "0 0 20px rgba(0,180,255,0.25)",
          transition: "all 0.3s",
          flexShrink: 0,
          marginLeft: 16,
        }}>
          Book Free Call <ArrowRight size={14} />
        </Link>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen((v) => !v)}
          style={{
            display: "none",
            background: "transparent",
            border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: 9,
            padding: "8px",
            color: "#ffffff",
            cursor: "pointer",
            marginLeft: 12,
          }}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <style>{`
          @media (max-width: 768px) {
            nav { display: none !important; }
            header > a[href="/contact"] { display: none !important; }
            button[aria-label="Toggle menu"] { display: flex !important; }
          }
        `}</style>
      </header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            style={{
              position: "fixed",
              top: 68,
              left: 0,
              right: 0,
              zIndex: 99,
              background: "rgba(2,5,16,0.97)",
              backdropFilter: "blur(20px)",
              borderBottom: "1px solid rgba(0,180,255,0.12)",
              padding: "24px clamp(20px, 5vw, 48px) 32px",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    style={{
                      padding: "14px 16px",
                      borderRadius: 10,
                      fontSize: 16,
                      fontWeight: isActive ? 600 : 500,
                      color: isActive ? "#00b4ff" : "rgba(255,255,255,0.75)",
                      textDecoration: "none",
                      background: isActive ? "rgba(0,180,255,0.08)" : "transparent",
                      transition: "all 0.2s",
                    }}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div style={{ marginTop: 16, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                <Link href="/contact" style={{
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                  padding: "14px 24px",
                  background: "#00b4ff",
                  color: "#020510",
                  fontWeight: 700,
                  fontSize: 14,
                  borderRadius: 12,
                  textDecoration: "none",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                }}>
                  Book Free Discovery Call <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

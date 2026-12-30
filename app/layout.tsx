import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AtomicSend | AI Automation Agency — Chatbots, Voice Agents & Business Automation",
  description:
    "AtomicSend builds AI-powered chatbots, voice agents, and automation systems that handle your sales, bookings, and operations — automatically. Free discovery call.",
  keywords:
    "AI automation agency, AI chatbot, voice agent, business automation, chatbot for clinics, e-commerce automation, marketing agency automation",
  openGraph: {
    title: "AtomicSend | AI Automation Agency",
    description:
      "AI chatbots, voice agents & workflow automation for E-commerce, Clinics, and Marketing Agencies.",
    type: "website",
    url: "https://atomicsend.ai",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      style={{ scrollBehavior: "auto" }} // Ensure browser default scroll-behavior doesn't conflict with Lenis
    >
      <body className="antialiased cursor-none bg-[#020510]">
        <SmoothScroll>
          {/* Custom Cursor — z-[9999] */}
          <CustomCursor />

          {/* Sticky Navigation — z-50 */}
          <Navbar />

          {/* Page Content — z-10 relative */}
          <main className="relative z-10">
            {children}
          </main>

          {/* Footer */}
          <footer className="relative z-10">
            <Footer />
          </footer>
        </SmoothScroll>
      </body>
    </html>
  );
}

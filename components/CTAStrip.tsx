import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

export default function CTAStrip() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden border-t border-b border-[#00b4ff]/10 bg-[radial-gradient(ellipse_at_center,rgba(0,180,255,0.06)_0%,transparent_70%)] bg-[#08090f]">
      {/* Background visual detail */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,180,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(0,180,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-40" />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="font-grotesk text-3xl md:text-5xl font-bold tracking-tight mb-4 text-[#e8f4ff]">
          Stop losing leads to your competitors.
        </h2>
        <p className="text-[#7a9bbf] font-mono text-xs uppercase tracking-widest mb-10 max-w-xl mx-auto">
          Let's build your first automation this week.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <Link
            href="/contact"
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 bg-[#00b4ff] hover:bg-[#009adb] text-[#08090f] font-bold rounded-lg transition-all duration-300 font-grotesk tracking-wider uppercase text-xs shadow-[0_0_30px_rgba(0,180,255,0.3)] hover:shadow-[0_0_40px_rgba(0,180,255,0.5)] cursor-pointer"
          >
            <span>Book a Free Discovery Call</span>
            <ArrowRight size={14} />
          </Link>
          <a
            href="https://wa.me/918208648508"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 bg-[#0f1220] hover:bg-[#14182b] text-white border border-[#00b4ff]/30 hover:border-[#00b4ff]/70 font-semibold rounded-lg transition-all duration-300 font-grotesk tracking-wider uppercase text-xs cursor-pointer"
          >
            <MessageCircle size={14} className="text-[#00b4ff]" />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </div>
    </section>
  );
}

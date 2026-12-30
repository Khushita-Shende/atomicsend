"use client";

import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { Service } from "@/data/services";

interface Props {
  service: Service;
}

function TextSection({
  title,
  subtitle,
  progress,
  inStart,
  inEnd,
  outStart,
  outEnd,
  themeColor,
  align = "left",
}: {
  title: string;
  subtitle: string;
  progress: any;
  inStart: number;
  inEnd: number;
  outStart: number;
  outEnd: number;
  themeColor: string;
  align?: "left" | "right" | "center";
}) {
  const opacity = useTransform(
    progress,
    [inStart, inEnd, outStart, outEnd],
    [0, 1, 1, 0]
  );
  const y = useTransform(
    progress,
    [inStart, inEnd, outStart, outEnd],
    [40, 0, 0, -40]
  );

  const alignClass =
    align === "right"
      ? "items-end text-right"
      : align === "center"
      ? "items-center text-center"
      : "items-start text-left";

  return (
    <motion.div
      style={{ opacity, y }}
      className={`absolute inset-0 flex flex-col justify-center px-10 md:px-20 ${alignClass} pointer-events-none`}
    >
      <div className={`max-w-lg ${align === "right" ? "ml-auto" : align === "center" ? "mx-auto" : ""}`}>
        <h2
          className="font-grotesk font-bold leading-none mb-4"
          style={{
            fontSize: "clamp(2.5rem, 6vw, 5rem)",
            color: themeColor,
            textShadow: `0 0 30px ${themeColor}60`,
          }}
        >
          {title}
        </h2>
        {subtitle && (
          <p className="font-outfit text-white/70 leading-relaxed"
            style={{ fontSize: "clamp(1rem, 2vw, 1.25rem)" }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </motion.div>
  );
}

export default function ServiceTextOverlays({ service }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const statsOpacity = useTransform(scrollYProgress, [0.78, 0.85, 0.95, 1], [0, 1, 1, 0]);
  const statsY = useTransform(scrollYProgress, [0.78, 0.85], [20, 0]);

  return (
    <div ref={containerRef} className="relative h-[500vh] -mt-[500vh]" style={{ pointerEvents: "none" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Section 1 — 0% to 25% */}
        <TextSection
          title={service.section1.title}
          subtitle={service.section1.subtitle}
          progress={scrollYProgress}
          inStart={0} inEnd={0.05}
          outStart={0.2} outEnd={0.25}
          themeColor={service.themeColor}
          align="left"
        />

        {/* Section 2 — 25% to 50% */}
        <TextSection
          title={service.section2.title}
          subtitle={service.section2.subtitle}
          progress={scrollYProgress}
          inStart={0.25} inEnd={0.32}
          outStart={0.44} outEnd={0.5}
          themeColor={service.themeColor}
          align="right"
        />

        {/* Section 3 — 50% to 75% */}
        <TextSection
          title={service.section3.title}
          subtitle={service.section3.subtitle}
          progress={scrollYProgress}
          inStart={0.5} inEnd={0.57}
          outStart={0.69} outEnd={0.75}
          themeColor={service.themeColor}
          align="left"
        />

        {/* Section 4 — 75% to 100% */}
        <TextSection
          title={service.section4.title}
          subtitle={service.section4.subtitle}
          progress={scrollYProgress}
          inStart={0.75} inEnd={0.82}
          outStart={0.93} outEnd={1.0}
          themeColor={service.themeColor}
          align="center"
        />

        {/* Stats row — appears at 80% */}
        <motion.div
          style={{
            opacity: statsOpacity,
            y: statsY,
          }}
          className="absolute bottom-24 left-1/2 -translate-x-1/2 flex gap-8 pointer-events-none"
        >
          {service.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1 glass-card px-6 py-3 rounded-2xl">
              <span
                className="text-2xl md:text-3xl font-bold font-grotesk"
                style={{ color: service.themeColor }}
              >
                {stat.val}
              </span>
              <span className="text-xs text-white/50 font-outfit tracking-wider uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

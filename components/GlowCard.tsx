"use client";

import { ReactNode, useRef, useState } from "react";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  glowColor?: string;
}

export default function GlowCard({ children, className = "", onClick, glowColor = "rgba(0, 180, 255, 0.12)" }: GlowCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoords({ x, y });

    // Calculate 3D tilt (capped at 8 degrees for clean professional feel)
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = -((y - centerY) / centerY) * 8;
    const rotateY = ((x - centerX) / centerX) * 8;
    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className={`${onClick ? "cursor-pointer" : ""} card-hover`}
      style={{
        position: "relative",
        boxSizing: "border-box",
        borderRadius: "20px",
        overflow: "hidden",
        padding: "36px 32px",
        display: "flex",
        flexDirection: "column",
        width: "100%",
        minHeight: "100%",
        background: "#0a0f1e",
        border: "1px solid rgba(255, 255, 255, 0.07)",
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: isHovered 
          ? "transform 0.1s ease-out, border-color 0.3s, box-shadow 0.3s" 
          : "transform 0.6s ease, border-color 0.3s, box-shadow 0.3s",
        borderColor: isHovered ? "rgba(0, 180, 255, 0.3)" : "rgba(255, 255, 255, 0.07)",
        boxShadow: isHovered 
          ? "0 10px 30px -10px rgba(0, 180, 255, 0.15), inset 0 0 20px rgba(0, 180, 255, 0.03)" 
          : "none",
      }}
    >
      {/* Dynamic Cursor Spotlight Radial Gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: `radial-gradient(350px circle at ${coords.x}px ${coords.y}px, ${glowColor}, transparent 80%)`,
          opacity: isHovered ? 1 : 0,
          transition: "opacity 0.4s ease",
          zIndex: 0,
        }}
      />
      <div 
        className={className}
        style={{ 
          position: "relative", 
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          flex: "1 1 auto",
          width: "100%",
          height: "100%",
        }}
      >
        {children}
      </div>
    </div>
  );
}

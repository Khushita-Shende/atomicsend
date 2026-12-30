"use client";

import { useEffect, useState, useRef } from "react";

interface CounterStatProps {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number; // duration in ms
  staticDisplay?: string; // If we want to display a static string (like "24/7") instead of counting
}

export default function CounterStat({ 
  target, 
  suffix = "", 
  prefix = "", 
  duration = 1500,
  staticDisplay
}: CounterStatProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted || staticDisplay) return;

    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing function: easeOutExpo
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      setCount(Math.floor(easeProgress * target));
      
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };
    
    requestAnimationFrame(step);
  }, [hasStarted, target, duration, staticDisplay]);

  if (staticDisplay) {
    return (
      <div ref={elementRef} className="font-grotesk text-3xl md:text-5xl font-bold text-white glow-primary">
        {staticDisplay}
      </div>
    );
  }

  return (
    <div ref={elementRef} className="font-grotesk text-3xl md:text-5xl font-bold text-white glow-primary tracking-tight">
      {prefix}{count}{suffix}
    </div>
  );
}

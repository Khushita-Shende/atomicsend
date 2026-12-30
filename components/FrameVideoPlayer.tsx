"use client";

import { useEffect, useState, useRef } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";

export default function FrameVideoPlayer() {
  const [currentFrame, setCurrentFrame] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [preloaded, setPreloaded] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const totalFrames = 250;
  const frameRate = 1000 / 24; // 24 FPS
  
  const playIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Pad frame number (e.g. 1 -> "001")
  const getFramePath = (frameNum: number) => {
    const padded = String(frameNum).padStart(3, "0");
    return `/frames/ezgif-frame-${padded}.jpg`;
  };

  // Preload first 50 frames immediately for quick play, then load the rest
  useEffect(() => {
    let loadedCount = 0;
    const preloadBatch = async () => {
      const promises = Array.from({ length: totalFrames }).map((_, i) => {
        return new Promise<void>((resolve) => {
          const img = new Image();
          img.src = getFramePath(i + 1);
          img.onload = () => {
            loadedCount++;
            setPreloaded(Math.round((loadedCount / totalFrames) * 100));
            resolve();
          };
          img.onerror = () => {
            // resolve anyway to avoid blocking
            resolve();
          };
        });
      });
      
      await Promise.all(promises);
      setIsLoading(false);
    };

    preloadBatch();
  }, []);

  // Frame player loop
  useEffect(() => {
    if (isPlaying && !isLoading) {
      playIntervalRef.current = setInterval(() => {
        setCurrentFrame((prev) => {
          if (prev >= totalFrames) return 1;
          return prev + 1;
        });
      }, frameRate);
    } else {
      if (playIntervalRef.current) {
        clearInterval(playIntervalRef.current);
      }
    }

    return () => {
      if (playIntervalRef.current) {
        clearInterval(playIntervalRef.current);
      }
    };
  }, [isPlaying, isLoading]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const resetVideo = () => setCurrentFrame(1);

  return (
    <div className="w-full max-w-4xl mx-auto neon-border rounded-xl overflow-hidden bg-[#0f1220] shadow-2xl">
      {/* Browser Mockup Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#08090f] border-b border-white/5 select-none">
        {/* Window controls */}
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        {/* Mock Address Bar */}
        <div className="hidden sm:block text-[11px] font-mono text-[#7a9bbf] px-6 py-1 bg-[#0f1220] border border-white/5 rounded-md min-w-[280px] text-center">
          atomicsend.ai/core-engine/visualizer
        </div>
        {/* Connection status */}
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#00b4ff] animate-pulse" />
          <span className="text-[10px] font-mono text-[#00b4ff]">ONLINE</span>
        </div>
      </div>

      {/* Screen / Frame Renderer */}
      <div className="relative aspect-video w-full bg-[#08090f] overflow-hidden flex items-center justify-center">
        {isLoading ? (
          <div className="flex flex-col items-center gap-3">
            <div className="relative w-12 h-12 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-white/5 border-t-[#00b4ff] animate-spin" />
            </div>
            <div className="text-sm font-mono text-[#7a9bbf]">
              Buffering core telemetry... {preloaded}%
            </div>
          </div>
        ) : (
          <>
            {/* The Image Tag rendering the frame */}
            <img
              src={getFramePath(currentFrame)}
              alt={`Core assembly frame ${currentFrame}`}
              className="w-full h-full object-cover pointer-events-none"
            />
            
            {/* Holographic scanner overlay line */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#00b4ff]/5 via-transparent to-transparent pointer-events-none mix-blend-screen" />
          </>
        )}
      </div>

      {/* Controller Bar */}
      <div className="flex items-center justify-between px-6 py-4 bg-[#08090f] border-t border-white/5 font-mono text-xs text-[#7a9bbf]">
        {/* Controls */}
        <div className="flex items-center gap-4">
          <button
            onClick={togglePlay}
            disabled={isLoading}
            className="p-2 bg-[#0f1220] border border-white/10 hover:border-[#00b4ff]/40 text-white rounded-lg transition-all duration-200 cursor-pointer disabled:opacity-50"
            title={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? <Pause size={14} /> : <Play size={14} />}
          </button>
          <button
            onClick={resetVideo}
            disabled={isLoading}
            className="p-2 bg-[#0f1220] border border-white/10 hover:border-[#00b4ff]/40 text-white rounded-lg transition-all duration-200 cursor-pointer disabled:opacity-50"
            title="Reset"
          >
            <RotateCcw size={14} />
          </button>
        </div>

        {/* Frame / Time Counter */}
        <div className="text-[11px] text-[#7a9bbf] tracking-widest">
          FRAME <span className="text-white">{String(currentFrame).padStart(3, "0")}</span> / {totalFrames}
        </div>

        {/* Dynamic Frame Scrubber */}
        <div className="hidden sm:flex items-center gap-2 min-w-[150px]">
          <div className="w-full h-1 bg-[#0f1220] rounded-full overflow-hidden border border-white/5">
            <div 
              className="h-full bg-[#00b4ff]" 
              style={{ width: `${(currentFrame / totalFrames) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

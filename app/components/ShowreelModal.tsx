"use client";

import { useState, useEffect } from "react";

interface ShowreelModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ShowreelModal({ isOpen, onClose }: ShowreelModalProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(35);
  const [quality, setQuality] = useState("4K HDR");

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isOpen && isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 0 : prev + 0.5));
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isOpen, isPlaying]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-fadeInUp">
      {/* Container */}
      <div className="relative w-full max-w-5xl bg-[#0a0a0a] border border-[#28c43a]/30 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(57,255,20,0.2)]">
        
        {/* Header bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-black/60">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-red-500 animate-rec-pulse" />
            <span className="text-xs font-mono tracking-widest text-red-500 uppercase font-bold">
              REC // LIVE SHOWREEL
            </span>
            <span className="text-xs font-mono text-white/40 border-l border-white/20 pl-3">
              00:01:42:18
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#28c43a] hover:text-black transition-colors flex items-center justify-center text-white font-bold"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {/* Video Screen Area */}
        <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden group">
          {/* Background image preview / video simulator */}
          <img
            src="/hero_cinema.png"
            alt="Events Night & Day Cinema Showreel"
            className={`w-full h-full object-cover transition-transform duration-700 ${
              isPlaying ? "scale-105" : "scale-100 filter brightness-50"
            }`}
          />

          {/* Film Grain & Grid Overlay */}
          <div className="absolute inset-0 film-grain pointer-events-none opacity-40" />
          
          {/* Viewfinder crosshairs */}
          <div className="absolute inset-8 border border-white/15 pointer-events-none flex justify-between items-between">
            <span className="w-4 h-4 border-t-2 border-l-2 border-[#28c43a]" />
            <span className="w-4 h-4 border-t-2 border-r-2 border-[#28c43a]" />
          </div>

          {/* Pause overlay button when clicked */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/40 transition-colors group"
          >
            <div className="w-20 h-20 rounded-full bg-[#28c43a]/90 text-black flex items-center justify-center text-2xl font-bold shadow-[0_0_30px_#28c43a] group-hover:scale-110 transition-transform">
              {isPlaying ? "❚❚" : "▶"}
            </div>
          </button>

          {/* Technical On-screen display info */}
          <div className="absolute bottom-4 left-6 pointer-events-none text-xs font-mono text-white/80 bg-black/60 px-3 py-1.5 rounded border border-white/10 backdrop-blur-md">
            <div>CAM: RED V-RAPTOR 8K VV</div>
            <div className="text-[#28c43a]">LENS: COOKIE ANAMORPHIC 50MM</div>
            <div>COLOR: LOG3G10 / REDWIDEGAMUT</div>
          </div>

          <div className="absolute top-4 right-6 pointer-events-none text-xs font-mono text-[#28c43a] bg-black/60 px-3 py-1.5 rounded border border-[#28c43a]/30 backdrop-blur-md">
            {quality} • 60 FPS
          </div>
        </div>

        {/* Video Controls Bar */}
        <div className="p-6 bg-[#0e0e0e] space-y-4">
          {/* Progress Bar */}
          <div className="space-y-1">
            <div
              className="h-2 w-full bg-white/10 rounded-full cursor-pointer overflow-hidden relative"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const clickX = e.clientX - rect.left;
                setProgress((clickX / rect.width) * 100);
              }}
            >
              <div
                className="h-full bg-gradient-to-r from-[#28c43a] to-emerald-400 rounded-full transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex justify-between text-xs font-mono text-white/50 pt-1">
              <span>{Math.floor((progress / 100) * 180)}s</span>
              <span>03:00 (Total Showreel)</span>
            </div>
          </div>

          {/* Lower Action buttons */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="px-4 py-2 bg-[#28c43a] text-black font-bold rounded-lg text-sm hover:bg-[#28c43a]/80 transition-colors"
              >
                {isPlaying ? "Pause Video" : "Play Reel"}
              </button>

              <button
                onClick={() => setIsMuted(!isMuted)}
                className="px-4 py-2 border border-white/20 text-white/80 rounded-lg text-sm hover:border-[#28c43a] hover:text-[#28c43a] transition-colors"
              >
                {isMuted ? "🔇 Muted" : "🔊 Audio On"}
              </button>
            </div>

            <div className="flex items-center gap-2">
              {["1080p", "4K HDR", "8K Raw"].map((q) => (
                <button
                  key={q}
                  onClick={() => setQuality(q)}
                  className={`px-3 py-1 text-xs rounded border transition-colors ${
                    quality === q
                      ? "border-[#28c43a] text-[#28c43a] bg-[#28c43a]/10"
                      : "border-white/10 text-white/50 hover:text-white"
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}


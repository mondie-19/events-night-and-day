"use client";

import { useState, useRef, MouseEvent, TouchEvent } from "react";

export default function NightDaySpotlight() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  };

  const onMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (isDragging) handleMove(e.clientX);
  };

  const onTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (isDragging) handleMove(e.touches[0].clientX);
  };

  return (
    <section className="py-32 px-6 relative overflow-hidden bg-[#070707]">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-mono text-[#28c43a] tracking-widest uppercase font-semibold block">
            ☀️ DAYLIGHT & 🌙 NIGHTFALL EXPERTISE
          </span>
          <h2 className="text-3xl sm:text-4xl font-playfair font-bold">
            Mastery Across <span className="text-[#28c43a]">Every Light State</span>
          </h2>
          <p className="text-[#f5f5f5]/70 text-base leading-relaxed">
            Drag the handle to compare high-precision daylight stills against immersive nightfall videography.
          </p>
        </div>

        {/* Interactive Comparison Container */}
        <div
          ref={containerRef}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onMouseLeave={() => setIsDragging(false)}
          onMouseMove={onMouseMove}
          onTouchStart={() => setIsDragging(true)}
          onTouchEnd={() => setIsDragging(false)}
          onTouchMove={onTouchMove}
          className="relative h-[500px] md:h-[620px] w-full rounded-3xl overflow-hidden select-none cursor-ew-resize border border-white/10 shadow-2xl"
        >
          {/* NIGHTFALL VIDEOGRAPHY (Base Layer) */}
          <div className="absolute inset-0 bg-[#050505] flex items-center justify-center">
            <img
              src="/hero_cinema.png"
              alt="Nightfall Videography"
              className="absolute inset-0 w-full h-full object-cover filter contrast-125 saturate-125"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            
            {/* Minimal Night Label Badge */}
            <div className="absolute bottom-8 right-8 bg-black/70 backdrop-blur-md border border-[#28c43a]/30 px-6 py-3 rounded-2xl text-right">
              <span className="text-xs font-mono text-[#28c43a] block tracking-widest uppercase font-bold">
                🌙 NIGHTFALL CINEMATOGRAPHY
              </span>
              <span className="text-sm font-playfair text-white font-semibold">Low-Light 8K Video</span>
            </div>
          </div>

          {/* DAYLIGHT PHOTOGRAPHY (Clipped Overlay Layer) */}
          <div
            className="absolute inset-y-0 left-0 overflow-hidden bg-black"
            style={{ width: `${sliderPosition}%` }}
          >
            <img
              src="/wedding_cinema.png"
              alt="Daylight Photography"
              className="absolute top-0 left-0 h-full max-w-none object-cover"
              style={{
                width: containerRef.current
                  ? `${containerRef.current.getBoundingClientRect().width}px`
                  : "100%",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            {/* Minimal Day Label Badge */}
            <div className="absolute bottom-8 left-8 bg-black/70 backdrop-blur-md border border-amber-400/30 px-6 py-3 rounded-2xl text-left">
              <span className="text-xs font-mono text-amber-400 block tracking-widest uppercase font-bold">
                ☀️ DAYLIGHT PHOTOGRAPHY
              </span>
              <span className="text-sm font-playfair text-white font-semibold">61MP Still Portraits</span>
            </div>
          </div>

          {/* Divider Handle */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-[#28c43a] shadow-[0_0_20px_#28c43a] pointer-events-none"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[#28c43a] text-black flex items-center justify-center shadow-[0_0_25px_#28c43a] font-bold text-sm">
              ↔
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}


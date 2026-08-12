"use client";

import { useEffect, useState } from "react";

export default function ApertureCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable on desktop/mouse devices
    if (typeof window === "undefined" || window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "BUTTON" ||
          target.tagName === "A" ||
          target.closest("button") ||
          target.closest("a") ||
          target.dataset.cursor === "focus")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const onMouseLeave = () => setIsVisible(false);

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      className="pointer-events-none fixed z-50 transition-transform duration-75 ease-out -translate-x-1/2 -translate-y-1/2 hidden md:block"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    >
      {/* Outer camera focus ring */}
      <div
        className={`w-10 h-10 border rounded-full transition-all duration-300 flex items-center justify-center ${
          isHovering
            ? "scale-150 border-[#28c43a] bg-[#28c43a]/10 shadow-[0_0_15px_#28c43a]"
            : "border-white/30"
        }`}
      >
        {/* Center reticle dot */}
        <div
          className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
            isHovering ? "bg-[#28c43a] scale-125" : "bg-white/60"
          }`}
        />
      </div>

      {/* Frame corners when hovering clickable targets */}
      {isHovering && (
        <>
          <span className="absolute -top-1 -left-1 w-2 h-2 border-t-2 border-l-2 border-[#28c43a]" />
          <span className="absolute -top-1 -right-1 w-2 h-2 border-t-2 border-r-2 border-[#28c43a]" />
          <span className="absolute -bottom-1 -left-1 w-2 h-2 border-b-2 border-l-2 border-[#28c43a]" />
          <span className="absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2 border-[#28c43a]" />
        </>
      )}
    </div>
  );
}


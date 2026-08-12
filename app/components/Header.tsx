"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#050505]/85 backdrop-blur-xl border-b border-[#28c43a]/20 transition-all duration-300">
      <nav className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center group">
          {/* Inline SVG logo — white circle, bold EVENTS + NIGHTANDDAY text, subtle cross watermarks */}
          <svg
            width="52"
            height="52"
            viewBox="0 0 100 100"
            xmlns="http://www.w3.org/2000/svg"
            className="group-hover:scale-105 transition-transform duration-300 drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]"
            aria-label="Events Night and Day Logo"
          >
            {/* White circle background */}
            <circle cx="50" cy="50" r="48" fill="white" />

            {/* Subtle cross watermarks */}
            <g opacity="0.10" fill="#000">
              {/* Top-left cross */}
              <rect x="12" y="22" width="3" height="18" rx="1" />
              <rect x="6"  y="28" width="15" height="3" rx="1" />
              {/* Bottom-right cross */}
              <rect x="72" y="58" width="3" height="18" rx="1" />
              <rect x="66" y="64" width="15" height="3" rx="1" />
              {/* Top-right cross (small) */}
              <rect x="78" y="18" width="2.5" height="14" rx="1" />
              <rect x="72" y="23" width="13" height="2.5" rx="1" />
            </g>

            {/* EVENTS — bold, heavy */}
            <text
              x="50"
              y="56"
              textAnchor="middle"
              fontFamily="Arial Black, Impact, sans-serif"
              fontWeight="900"
              fontSize="28"
              fill="#111111"
              letterSpacing="-0.5"
            >
              EVENTS
            </text>

            {/* NIGHTANDDAY — small, spaced */}
            <text
              x="50"
              y="68"
              textAnchor="middle"
              fontFamily="Arial, Helvetica, sans-serif"
              fontWeight="400"
              fontSize="8.5"
              fill="#222222"
              letterSpacing="3.5"
            >
              NIGHTANDDAY
            </text>
          </svg>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-8 text-sm font-medium">
          <Link href="#portfolio" className="text-white/80 hover:text-[#28c43a] transition-colors">
            Portfolio
          </Link>
          <Link href="#services" className="text-white/80 hover:text-[#28c43a] transition-colors">
            Services & Pricing
          </Link>
          <Link href="#about" className="text-white/80 hover:text-[#28c43a] transition-colors">
            About Us
          </Link>
          <Link href="#contact" className="text-white/80 hover:text-[#28c43a] transition-colors">
            Contact
          </Link>
        </div>

        {/* Action Button */}
        <div className="hidden sm:flex items-center gap-4">
          <Link
            href="#contact"
            className="px-5 py-2.5 bg-[#28c43a] text-black font-bold text-sm rounded-xl hover:bg-[#28c43a]/90 transition-all shadow-[0_0_20px_rgba(57,255,20,0.3)] hover:scale-105"
          >
            Book A Shoot
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-[#28c43a] hover:bg-white/10 transition-colors"
          aria-label="Toggle Navigation Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="lg:hidden bg-[#0a0a0a]/95 backdrop-blur-2xl border-b border-[#28c43a]/30 px-6 py-6 space-y-4 animate-fadeInUp">
          <Link
            href="#portfolio"
            onClick={() => setIsMenuOpen(false)}
            className="block text-lg font-medium text-white hover:text-[#28c43a]"
          >
            Portfolio
          </Link>
          <Link
            href="#services"
            onClick={() => setIsMenuOpen(false)}
            className="block text-lg font-medium text-white hover:text-[#28c43a]"
          >
            Services & Pricing
          </Link>
          <Link
            href="#about"
            onClick={() => setIsMenuOpen(false)}
            className="block text-lg font-medium text-white hover:text-[#28c43a]"
          >
            About Us
          </Link>
          <Link
            href="#contact"
            onClick={() => setIsMenuOpen(false)}
            className="block text-lg font-medium text-white hover:text-[#28c43a]"
          >
            Contact & Inquiry
          </Link>
          <div className="pt-4 border-t border-white/10">
            <Link
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
              className="block w-full py-3 bg-[#28c43a] text-black text-center font-bold rounded-xl"
            >
              Book A Shoot Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}


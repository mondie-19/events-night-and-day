"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-3 bg-brand-black/95 backdrop-blur-md border-b border-brand-green/20">
      <nav className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold font-playfair text-brand-green">
          Events Night and Day
        </Link>
        
        <div className="hidden md:flex gap-8">
          <Link href="#services" className="text-brand-white hover:text-brand-green transition-colors">
            Services
          </Link>
          <Link href="#portfolio" className="text-brand-white hover:text-brand-green transition-colors">
            Portfolio
          </Link>
          <Link href="#about" className="text-brand-white hover:text-brand-green transition-colors">
            About
          </Link>
          <Link href="#contact" className="text-brand-white hover:text-brand-green transition-colors">
            Contact
          </Link>
        </div>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-brand-green"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {isMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-brand-dark border-b border-brand-green/20 md:hidden">
            <div className="flex flex-col p-6 gap-4">
              <Link href="#services" className="text-brand-white hover:text-brand-green transition-colors">
                Services
              </Link>
              <Link href="#portfolio" className="text-brand-white hover:text-brand-green transition-colors">
                Portfolio
              </Link>
              <Link href="#about" className="text-brand-white hover:text-brand-green transition-colors">
                About
              </Link>
              <Link href="#contact" className="text-brand-white hover:text-brand-green transition-colors">
                Contact
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

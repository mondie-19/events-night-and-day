"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#040404] text-white border-t border-white/10 pt-16 pb-12 px-6">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#28c43a]/10 border border-[#28c43a]/40 flex items-center justify-center text-[#28c43a]">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <circle cx="12" cy="13" r="3" strokeWidth={2} />
                </svg>
              </div>
              <div>
                <span className="text-lg font-bold font-playfair tracking-tight text-white block leading-none">
                  EVENTS <span className="text-[#28c43a]">NIGHT & DAY</span>
                </span>
                <span className="text-[9px] font-mono tracking-widest text-white/40 uppercase">
                  8K CINEMA & PHOTO STUDIO
                </span>
              </div>
            </Link>
            <p className="text-white/60 text-xs leading-relaxed">
              Capturing light & motion across night and day. High-resolution photography, 8K video, and licensed drone cinema.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-3">
            <div className="text-xs font-mono text-[#28c43a] font-bold uppercase tracking-wider">
              NAVIGATION
            </div>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <Link href="#portfolio" className="hover:text-[#28c43a] transition-colors">
                  Visual Vault & Portfolio
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-[#28c43a] transition-colors">
                  Packages & Pricing Calculator
                </Link>
              </li>
              <li>
                <Link href="#about" className="hover:text-[#28c43a] transition-colors">
                  Studio Workflow & Philosophy
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Cinema Services */}
          <div className="space-y-3">
            <div className="text-xs font-mono text-[#28c43a] font-bold uppercase tracking-wider">
              SPECIALTIES
            </div>
            <ul className="space-y-2 text-xs text-white/60 font-mono">
              <li>• Luxury Wedding Cinematography</li>
              <li>• Nightfall Music & Stage Festivals</li>
              <li>• Corporate Keynotes & PR Stills</li>
              <li>• 5.1K Licensed Drone Flyovers</li>
              <li>• High-Fashion Editorial Portraits</li>
            </ul>
          </div>

          {/* Col 4: Social Channels */}
          <div className="space-y-3">
            <div className="text-xs font-mono text-[#28c43a] font-bold uppercase tracking-wider">
              CINEMA CHANNELS
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              {["Instagram", "Vimeo Pro", "YouTube 4K", "Unsplash", "LinkedIn"].map((platform) => (
                <span
                  key={platform}
                  className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/80 hover:border-[#28c43a] hover:text-[#28c43a] transition-all cursor-pointer"
                >
                  {platform}
                </span>
              ))}
            </div>
            <div className="pt-2 text-[11px] text-white/40 font-mono">
              CLIENT VAULT LOGIN AVAILABLE UPON REQUEST
            </div>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-white/40 gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#28c43a] animate-rec-pulse" />
            <span>© {new Date().getFullYear()} Events Night and Day. All rights reserved.</span>
          </div>
          <div>
            <span>DESIGNED WITH CINEMATIC PRECISION</span>
          </div>
        </div>

      </div>
    </footer>
  );
}


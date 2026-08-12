"use client";

interface HeroProps {
  onOpenShowreel?: () => void;
}

export default function Hero({ onOpenShowreel }: HeroProps) {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-32 pb-28 px-6 overflow-hidden bg-[#050505]">
      {/* Background Image Layer */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <img
          src="/hero_cinema.png"
          alt="Cinematic Background"
          className="w-full h-full object-cover object-center filter brightness-[0.25] scale-105"
        />
        {/* Soft Dark Vignette & Ambient Glow */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/80 via-transparent to-[#050505]/80" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#28c43a]/10 rounded-full blur-[160px] pointer-events-none" />
      </div>

      <div className="max-w-4xl text-center relative z-10 space-y-10">
        {/* Top Minimal Badge */}
        <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-black/60 border border-[#28c43a]/30 text-[#28c43a] text-xs font-mono tracking-widest uppercase backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-[#28c43a] animate-rec-pulse" />
          <span>EVENTS NIGHT AND DAY • CINEMA & STILLS</span>
        </div>

        {/* Hero Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-playfair font-extrabold tracking-tight leading-[1.1] text-white">
          Capturing Light & Motion{" "}
          <span className="block text-[#28c43a] neon-glow-text mt-2">
            Across Night & Day
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-base md:text-lg text-white/70 max-w-2xl mx-auto font-light leading-relaxed">
          From golden hour wedding portraits to electrifying night festival videography, we craft timeless visual stories in 8K resolution.
        </p>

        {/* Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
          <button
            onClick={onOpenShowreel}
            className="w-full sm:w-auto px-9 py-4 bg-[#28c43a] text-black font-bold rounded-xl hover:bg-[#28c43a]/90 transition-all flex items-center justify-center gap-3 shadow-[0_0_25px_rgba(57,255,20,0.35)] hover:scale-105 text-lg"
          >
            <span className="w-7 h-7 rounded-full bg-black text-[#28c43a] flex items-center justify-center font-bold text-xs">
              ▶
            </span>
            Watch Showreel (3:00)
          </button>

          <a
            href="#portfolio"
            className="w-full sm:w-auto px-9 py-4 bg-white/5 text-white font-bold rounded-xl border border-white/15 hover:border-[#28c43a] hover:text-[#28c43a] transition-all backdrop-blur-md text-lg text-center"
          >
            Explore Gallery
          </a>
        </div>

        {/* Clean Statistical Metrics Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 border-t border-white/10 max-w-3xl mx-auto">
          <div>
            <div className="text-2xl md:text-3xl font-bold font-playfair text-[#28c43a]">500+</div>
            <div className="text-xs text-white/50 font-mono mt-1 uppercase tracking-wider">EVENTS FILMED</div>
          </div>
          <div>
            <div className="text-2xl md:text-3xl font-bold font-playfair text-white">10+ YRS</div>
            <div className="text-xs text-white/50 font-mono mt-1 uppercase tracking-wider">EXPERIENCE</div>
          </div>
          <div>
            <div className="text-2xl md:text-3xl font-bold font-playfair text-[#28c43a]">8K HDR</div>
            <div className="text-xs text-white/50 font-mono mt-1 uppercase tracking-wider">CINEMA GRADE</div>
          </div>
          <div>
            <div className="text-2xl md:text-3xl font-bold font-playfair text-white">100%</div>
            <div className="text-xs text-white/50 font-mono mt-1 uppercase tracking-wider">SATISFACTION</div>
          </div>
        </div>
      </div>
    </section>
  );
}


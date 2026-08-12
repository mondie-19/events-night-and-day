"use client";

const processSteps = [
  {
    step: "01",
    title: "Pre-Production & Storyboarding",
    description: "Aligning on timeline, lighting layouts, shot wishlist, and color palette references.",
  },
  {
    step: "02",
    title: "Dual 8K Cinema Execution",
    description: "Deploying lead cinematographers and still photographers with seamless event flow.",
  },
  {
    step: "03",
    title: "Color Grading & Master Delivery",
    description: "DaVinci Resolve color grading, speech isolation, and high-res master delivery.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-32 px-6 bg-[#050505] relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-24">
        
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <span className="text-xs font-mono text-[#28c43a] tracking-widest uppercase font-semibold block">
              🎞️ THE STUDIO PHILOSOPHY
            </span>
            <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-white leading-tight">
              Where Storytelling Meets <span className="text-[#28c43a]">Optical Precision</span>
            </h2>
            <p className="text-white/70 text-base leading-relaxed">
              Founded on the belief that extraordinary moments don't stop when the sun sets. <strong>Events Night and Day</strong> bridges the gap between crisp daylight portraiture and high-octane low-light night cinematography.
            </p>
            <p className="text-white/60 text-sm leading-relaxed">
              Whether documenting coastal wedding vows at dusk or directing multi-stage concert visuals until midnight, our team brings cinema-grade 8K sensors and audio mastering to every production.
            </p>
          </div>

          {/* Visual Showcase Card */}
          <div className="relative rounded-3xl overflow-hidden glass-card p-2 border border-white/10 shadow-2xl">
            <img
              src="/hero_cinema.png"
              alt="Events Night and Day Production Crew"
              className="w-full h-[420px] object-cover rounded-2xl filter brightness-90 hover:brightness-100 transition-all duration-500"
            />
            <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-black/80 backdrop-blur-md border border-white/10 text-white space-y-1">
              <div className="text-xs font-mono text-[#28c43a] uppercase font-bold">DIRECTOR STATEMENT</div>
              <div className="text-lg font-playfair font-bold">"We don't just capture events; we immortalize emotion in motion."</div>
            </div>
          </div>
        </div>

        {/* 3-Step Production Workflow */}
        <div className="space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-mono text-[#28c43a] tracking-widest uppercase font-semibold">
              ⚙️ OUR CINEMA WORKFLOW
            </span>
            <h3 className="text-2xl font-playfair font-bold text-white">
              From Concept to Master Deliverables
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {processSteps.map((p, idx) => (
              <div
                key={idx}
                className="p-9 rounded-3xl bg-white/5 border border-white/10 relative group hover:border-[#28c43a]/50 transition-all space-y-4"
              >
                <div className="text-4xl font-mono font-bold text-[#28c43a]">
                  {p.step}
                </div>
                <h4 className="text-xl font-playfair font-bold text-white">
                  {p.title}
                </h4>
                <p className="text-white/60 text-sm leading-relaxed">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}


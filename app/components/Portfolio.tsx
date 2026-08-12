"use client";

import { useState } from "react";

interface PortfolioItem {
  id: string;
  category: "Cinematic Video" | "Weddings" | "Drone Cinema" | "Nightlife & Festivals" | "Fashion & Editorial";
  title: string;
  location: string;
  description: string;
  type: "photo" | "video";
  duration?: string;
  image: string;
  exif: {
    camera: string;
    lens: string;
    aperture: string;
    shutter: string;
    iso: string;
  };
}

const portfolioItems: PortfolioItem[] = [
  {
    id: "p1",
    category: "Weddings",
    title: "Elegance at Sunset Estate",
    location: "Malibu Coastline, CA",
    description: "Golden hour luxury wedding film & portrait stills captured during sunset.",
    type: "photo",
    image: "/wedding_cinema.png",
    exif: {
      camera: "Sony A7R V",
      lens: "FE 85mm f/1.4 GM",
      aperture: "f/1.4",
      shutter: "1/2000s",
      iso: "ISO 100",
    },
  },
  {
    id: "p2",
    category: "Cinematic Video",
    title: "Electric Neon Night Festival",
    location: "Downtown Amphitheater",
    description: "Multi-cam 8K video coverage featuring dynamic stage lighting and laser choreography.",
    type: "video",
    duration: "03:45",
    image: "/hero_cinema.png",
    exif: {
      camera: "RED V-Raptor 8K VV",
      lens: "Cooke Anamorphic 50mm",
      aperture: "T2.3",
      shutter: "1/120s (60 FPS)",
      iso: "ISO 1600",
    },
  },
  {
    id: "p3",
    category: "Drone Cinema",
    title: "Oceanfront Resort Aerial Cinema",
    location: "Coastal Bay",
    description: "High-altitude 5.1K ProRes drone sweeps over cliffside estate at dusk.",
    type: "video",
    duration: "02:10",
    image: "/drone_cinema.png",
    exif: {
      camera: "DJI Mavic 3 Cine",
      lens: "Hasselblad 24mm",
      aperture: "f/2.8",
      shutter: "1/50s (ND16)",
      iso: "ISO 200",
    },
  },
  {
    id: "p4",
    category: "Nightlife & Festivals",
    title: "Midnight Symphony Gala",
    location: "Grand Ballroom",
    description: "Atmospheric low-light photography showcasing luxury corporate evening awards.",
    type: "photo",
    image: "/hero_cinema.png",
    exif: {
      camera: "Sony FX6 Cinema",
      lens: "FE 50mm f/1.2 GM",
      aperture: "f/1.2",
      shutter: "1/250s",
      iso: "ISO 3200",
    },
  },
  {
    id: "p5",
    category: "Fashion & Editorial",
    title: "Vogue High-Fashion Evening",
    location: "Metropolitan Studio",
    description: "Dramatic high-key studio editorial photoshoot with vintage optical filters.",
    type: "photo",
    image: "/wedding_cinema.png",
    exif: {
      camera: "Sony A7R V",
      lens: "FE 135mm f/1.8 GM",
      aperture: "f/2.0",
      shutter: "1/500s",
      iso: "ISO 100",
    },
  },
  {
    id: "p6",
    category: "Weddings",
    title: "Midnight Fireworks Vows",
    location: "Vineyard Valley",
    description: "Sensational night wedding ceremony crowned with a custom pyrotechnic display.",
    type: "video",
    duration: "04:15",
    image: "/drone_cinema.png",
    exif: {
      camera: "Sony FX6 Cinema",
      lens: "FE 24mm f/1.4 GM",
      aperture: "f/1.4",
      shutter: "1/100s",
      iso: "ISO 6400",
    },
  },
];

const categories = [
  "All",
  "Cinematic Video",
  "Weddings",
  "Drone Cinema",
  "Nightlife & Festivals",
  "Fashion & Editorial",
] as const;

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeItem, setActiveItem] = useState<PortfolioItem | null>(null);

  const filteredItems =
    selectedCategory === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === selectedCategory);

  return (
    <section id="portfolio" className="py-32 px-6 bg-[#050505] relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-mono text-[#28c43a] tracking-widest uppercase font-semibold block">
            🎬 VISUAL VAULT & PORTFOLIO
          </span>
          <h2 className="text-3xl sm:text-4xl font-playfair font-bold">
            Featured <span className="text-[#28c43a]">Works & Cinema</span>
          </h2>
          <p className="text-white/70 text-base">
            Explore our curated gallery of stills, films, and aerial captures.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                selectedCategory === cat
                  ? "bg-[#28c43a] text-black font-bold shadow-[0_0_20px_rgba(57,255,20,0.3)]"
                  : "bg-white/5 text-white/70 hover:text-white border border-white/10 hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Spacious Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              className="group relative rounded-3xl overflow-hidden glass-card cursor-pointer border border-white/10 hover:border-[#28c43a]/50 transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between"
            >
              {/* Image Container */}
              <div className="aspect-[4/3] overflow-hidden relative bg-black">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90 group-hover:brightness-100"
                />

                {/* Subtle Gradient Shadow */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />

                {/* Media Type Badge */}
                <div className="absolute top-4 left-4">
                  <span
                    className={`px-3 py-1 text-xs font-mono font-bold rounded-lg backdrop-blur-md border ${
                      item.type === "video"
                        ? "bg-red-500/80 border-red-400 text-white"
                        : "bg-black/60 border-[#28c43a]/40 text-[#28c43a]"
                    }`}
                  >
                    {item.type === "video" ? `▶ REEL (${item.duration})` : "📷 STILL PHOTO"}
                  </span>
                </div>
              </div>

              {/* Clean Meta Content */}
              <div className="p-7 space-y-3">
                <div className="flex justify-between items-center text-xs font-mono text-white/50">
                  <span className="text-[#28c43a] uppercase tracking-wider font-semibold">
                    {item.category}
                  </span>
                  <span>{item.location}</span>
                </div>

                <h3 className="text-xl font-playfair font-bold text-white group-hover:text-[#28c43a] transition-colors">
                  {item.title}
                </h3>

                <p className="text-white/60 text-sm line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-2xl animate-fadeInUp">
          <div className="relative w-full max-w-5xl bg-[#0c0c0c] border border-[#28c43a]/30 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(57,255,20,0.3)] flex flex-col lg:flex-row max-h-[90vh]">
            {/* Left Stage */}
            <div className="lg:w-2/3 bg-black relative flex items-center justify-center overflow-hidden min-h-[320px]">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="w-full h-full object-contain max-h-[70vh]"
              />

              {activeItem.type === "video" && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                  <div className="w-20 h-20 rounded-full bg-[#28c43a] text-black flex items-center justify-center text-3xl font-bold shadow-[0_0_40px_#28c43a] cursor-pointer hover:scale-110 transition-transform">
                    ▶
                  </div>
                </div>
              )}

              <button
                onClick={() => setActiveItem(null)}
                className="absolute top-4 right-4 lg:hidden w-10 h-10 rounded-full bg-black/80 text-white flex items-center justify-center font-bold"
              >
                ✕
              </button>
            </div>

            {/* Right Meta Panel */}
            <div className="lg:w-1/3 p-8 flex flex-col justify-between overflow-y-auto space-y-6 bg-[#0a0a0a] border-t lg:border-t-0 lg:border-l border-white/10">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono text-[#28c43a] uppercase tracking-widest font-semibold">
                    {activeItem.category}
                  </span>
                  <button
                    onClick={() => setActiveItem(null)}
                    className="hidden lg:flex w-8 h-8 rounded-full bg-white/10 text-white hover:bg-[#28c43a] hover:text-black transition-colors items-center justify-center font-bold"
                  >
                    ✕
                  </button>
                </div>

                <h3 className="text-2xl font-playfair font-bold text-white">
                  {activeItem.title}
                </h3>

                <div className="text-xs font-mono text-white/50">📍 {activeItem.location}</div>

                <p className="text-white/70 text-sm leading-relaxed">{activeItem.description}</p>

                {/* Technical EXIF */}
                <div className="p-4 rounded-2xl bg-black border border-white/10 space-y-2">
                  <div className="text-xs font-mono text-[#28c43a] font-bold tracking-wider uppercase border-b border-white/10 pb-2">
                    📷 TECHNICAL CAMERA DATA
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono text-white/80 pt-1">
                    <div>
                      <span className="text-white/40 block text-[10px]">CAMERA</span>
                      {activeItem.exif.camera}
                    </div>
                    <div>
                      <span className="text-white/40 block text-[10px]">LENS</span>
                      {activeItem.exif.lens}
                    </div>
                    <div>
                      <span className="text-white/40 block text-[10px]">APERTURE</span>
                      <span className="text-[#28c43a]">{activeItem.exif.aperture}</span>
                    </div>
                    <div>
                      <span className="text-white/40 block text-[10px]">SHUTTER</span>
                      {activeItem.exif.shutter}
                    </div>
                  </div>
                </div>
              </div>

              <a
                href="#contact"
                onClick={() => setActiveItem(null)}
                className="w-full py-3.5 bg-[#28c43a] text-black font-bold text-center rounded-xl hover:bg-[#28c43a]/90 transition-all shadow-[0_0_20px_rgba(57,255,20,0.3)] block"
              >
                Inquire For Similar Shoot
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}


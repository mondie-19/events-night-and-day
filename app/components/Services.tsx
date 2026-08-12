"use client";

import { useState } from "react";

const mainServices = [
  {
    title: "Cinematic Wedding Film & Stills",
    tagline: "Unforgettable Storytelling",
    description: "8K cinema feature film combined with high-resolution photo coverage from preparation to midnight celebration.",
    features: [
      "2 Lead Directors (Cinematographer + Still Photographer)",
      "8K Highlight Film + Ceremony Edit",
      "Online Gallery with 500+ Retouched Stills",
      "Master Audio & Speech Isolation",
    ],
    price: "From $2,800",
    popular: true,
  },
  {
    title: "Nightfall Festival & Concert Video",
    tagline: "Low-Light Multi-Cam Cinema",
    description: "High-energy stage recording, crowd sweeps, and fast social reels built for festival and nightlife brands.",
    features: [
      "Sony FX6 low-light cinema cameras",
      "Dynamic Laser & Stage Color Grading",
      "4K Vertical Reels for Socials",
      "Live Sound Feed Integration",
    ],
    price: "From $1,950",
    popular: false,
  },
  {
    title: "High-Res Corporate Gala & Summit",
    tagline: "Executive Coverage & Live Stills",
    description: "Polished corporate photography, keynote video recording, and rapid same-day PR photo delivery.",
    features: [
      "Same-Day Express Photo Gallery Delivery",
      "Executive Portrait Studio On-Site",
      "Keynote Video & Audio Recording",
      "Full Commercial License",
    ],
    price: "From $1,500",
    popular: false,
  },
  {
    title: "Licensed 4K Drone Aerial Cinema",
    tagline: "Breathtaking Angles & Sweeps",
    description: "FAA Part 107 certified drone pilots delivering cinematic 5.1K aerial video of venues and estates.",
    features: [
      "5.1K Apple ProRes Aerial Footage",
      "HDR Venue Property Stills",
      "Full FAA Permits & Insurance Included",
      "Standalone or Add-on Service",
    ],
    price: "From $750",
    popular: false,
  },
];

export default function Services() {
  // Calculator state
  const [serviceType, setServiceType] = useState<"both" | "video" | "photo">("both");
  const [hours, setHours] = useState(8);
  const [addDrone, setAddDrone] = useState(true);
  const [addSameDay, setAddSameDay] = useState(false);
  const [addSecondShooter, setAddSecondShooter] = useState(true);

  // Dynamic cost math
  const baseRate = serviceType === "both" ? 300 : serviceType === "video" ? 220 : 180;
  let estimatedTotal = baseRate * hours;
  if (addDrone) estimatedTotal += 450;
  if (addSameDay) estimatedTotal += 500;
  if (addSecondShooter) estimatedTotal += 400;

  return (
    <section id="services" className="py-32 px-6 bg-[#070707] relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-20">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-mono text-[#28c43a] tracking-widest uppercase font-semibold block">
            💎 PRODUCTION PACKAGES & SERVICES
          </span>
          <h2 className="text-3xl sm:text-4xl font-playfair font-bold">
            Tailored <span className="text-[#28c43a]">Photo & Cinema Solutions</span>
          </h2>
          <p className="text-white/70 text-base">
            High-resolution photography, 8K video production, or combined dual-coverage.
          </p>
        </div>

        {/* Spacious Core Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {mainServices.map((service, idx) => (
            <div
              key={idx}
              className={`p-10 rounded-3xl glass-card relative flex flex-col justify-between transition-all duration-300 ${
                service.popular
                  ? "border-[#28c43a] bg-[#28c43a]/5 shadow-[0_0_30px_rgba(57,255,20,0.15)]"
                  : "border-white/10"
              }`}
            >
              {service.popular && (
                <div className="absolute -top-3.5 right-8 px-4 py-1 rounded-full bg-[#28c43a] text-black font-mono font-bold text-[11px]">
                  MOST POPULAR DUAL PACKAGE
                </div>
              )}

              <div className="space-y-5">
                <span className="text-xs font-mono text-[#28c43a] uppercase tracking-wider block">
                  {service.tagline}
                </span>
                <h3 className="text-2xl font-playfair font-bold text-white">
                  {service.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  {service.description}
                </p>

                {/* Features Checklist */}
                <div className="pt-5 border-t border-white/10 space-y-3">
                  {service.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-3 text-sm text-white/80">
                      <span className="w-5 h-5 rounded-full bg-[#28c43a]/20 text-[#28c43a] flex items-center justify-center text-xs font-bold shrink-0">
                        ✓
                      </span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price & CTA */}
              <div className="mt-10 pt-6 border-t border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-mono text-white/40 block uppercase">INVESTMENT</span>
                  <span className="text-2xl font-bold font-playfair text-[#28c43a]">
                    {service.price}
                  </span>
                </div>
                <a
                  href="#calculator"
                  className="px-6 py-3 bg-[#28c43a] text-black font-bold text-sm rounded-xl hover:bg-[#28c43a]/90 transition-all"
                >
                  Customize Package
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Clean Interactive Package Pricing Calculator */}
        <div id="calculator" className="p-8 md:p-12 rounded-3xl bg-black border border-[#28c43a]/30 shadow-2xl space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <span className="text-xs font-mono text-[#28c43a] tracking-widest uppercase font-semibold block">
                ⚡ INSTANT ESTIMATOR
              </span>
              <h3 className="text-2xl font-playfair font-bold text-white mt-1">
                Custom Quote <span className="text-[#28c43a]">Calculator</span>
              </h3>
            </div>

            <div className="px-7 py-4 rounded-2xl bg-[#28c43a]/10 border border-[#28c43a]/40 text-right">
              <span className="text-xs font-mono text-white/50 block">ESTIMATED INVESTMENT</span>
              <span className="text-3xl font-bold font-playfair text-[#28c43a]">
                ${estimatedTotal.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Left Controls */}
            <div className="space-y-8">
              {/* Coverage Mode Selection */}
              <div className="space-y-3">
                <label className="text-xs font-mono text-white/60 uppercase block">
                  1. COVERAGE TYPE
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: "both", label: "Dual Photo + Video" },
                    { id: "video", label: "8K Video Only" },
                    { id: "photo", label: "Stills Photo Only" },
                  ].map((mode) => (
                    <button
                      key={mode.id}
                      onClick={() => setServiceType(mode.id as any)}
                      className={`p-3.5 rounded-xl text-xs font-bold transition-all text-center border ${
                        serviceType === mode.id
                          ? "bg-[#28c43a] text-black border-[#28c43a]"
                          : "bg-white/5 text-white/70 border-white/10 hover:border-white/30"
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Hours Slider */}
              <div className="space-y-3">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-white/60 uppercase">2. HOURS OF COVERAGE</span>
                  <span className="text-[#28c43a] font-bold">{hours} HOURS</span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="14"
                  step="1"
                  value={hours}
                  onChange={(e) => setHours(Number(e.target.value))}
                  className="w-full accent-[#28c43a] bg-white/10 rounded-lg h-2 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono text-white/40">
                  <span>4 Hrs (Half Day)</span>
                  <span>8 Hrs (Full Day)</span>
                  <span>14 Hrs (Marathon)</span>
                </div>
              </div>
            </div>

            {/* Right Add-ons */}
            <div className="space-y-6">
              <label className="text-xs font-mono text-white/60 uppercase block">
                3. OPTIONAL DELIVERABLES
              </label>

              <div className="space-y-3">
                <label
                  onClick={() => setAddDrone(!addDrone)}
                  className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                    addDrone
                      ? "bg-[#28c43a]/10 border-[#28c43a] text-white"
                      : "bg-white/5 border-white/10 text-white/60"
                  }`}
                >
                  <div className="text-sm font-semibold">🚁 5.1K Drone Aerial Filming (+$450)</div>
                  <input type="checkbox" checked={addDrone} readOnly className="accent-[#28c43a] w-5 h-5" />
                </label>

                <label
                  onClick={() => setAddSecondShooter(!addSecondShooter)}
                  className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                    addSecondShooter
                      ? "bg-[#28c43a]/10 border-[#28c43a] text-white"
                      : "bg-white/5 border-white/10 text-white/60"
                  }`}
                >
                  <div className="text-sm font-semibold">🎥 Second Camera Shooter (+$400)</div>
                  <input type="checkbox" checked={addSecondShooter} readOnly className="accent-[#28c43a] w-5 h-5" />
                </label>

                <label
                  onClick={() => setAddSameDay(!addSameDay)}
                  className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                    addSameDay
                      ? "bg-[#28c43a]/10 border-[#28c43a] text-white"
                      : "bg-white/5 border-white/10 text-white/60"
                  }`}
                >
                  <div className="text-sm font-semibold">⚡ Same-Day Rush Highlight Reel (+$500)</div>
                  <input type="checkbox" checked={addSameDay} readOnly className="accent-[#28c43a] w-5 h-5" />
                </label>
              </div>

              <a
                href="#contact"
                className="w-full py-4 bg-[#28c43a] text-black font-bold text-center rounded-xl hover:bg-[#28c43a]/90 transition-all shadow-[0_0_20px_rgba(57,255,20,0.3)] block text-base"
              >
                Lock In Quote & Request Date
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}


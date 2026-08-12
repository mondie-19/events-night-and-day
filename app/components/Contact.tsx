"use client";

import { useState, FormEvent } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventDate: "",
    eventType: "Wedding Cinematography & Stills",
    coverageType: "Dual Photo & Video",
    location: "",
    budget: "$3,000 - $5,000",
    notes: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-32 px-6 bg-[#070707] relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-20">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-mono text-[#28c43a] tracking-widest uppercase font-semibold block">
            📅 BOOKINGS & INQUIRIES
          </span>
          <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-white">
            Let's Capture Your <span className="text-[#28c43a]">Next Event</span>
          </h2>
          <p className="text-white/70 text-base">
            Reserve your date or request a tailored cinema quote.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-10 rounded-3xl glass-card space-y-8">
              <h3 className="text-2xl font-playfair font-bold text-white">
                Studio Contact Details
              </h3>

              <div className="space-y-6 text-sm text-white/80 font-mono">
                <div className="flex items-start gap-4">
                  <span className="w-9 h-9 rounded-xl bg-[#28c43a]/10 border border-[#28c43a]/30 text-[#28c43a] flex items-center justify-center font-bold shrink-0">
                    ✉
                  </span>
                  <div>
                    <span className="text-white/40 block text-xs uppercase">EMAIL INQUIRIES</span>
                    <a href="mailto:booking@eventsnightandday.com" className="hover:text-[#28c43a] transition-colors">
                      booking@eventsnightandday.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="w-9 h-9 rounded-xl bg-[#28c43a]/10 border border-[#28c43a]/30 text-[#28c43a] flex items-center justify-center font-bold shrink-0">
                    📞
                  </span>
                  <div>
                    <span className="text-white/40 block text-xs uppercase">DIRECT LINE / WHATSAPP</span>
                    <a href="tel:+18005550199" className="hover:text-[#28c43a] transition-colors">
                      +1 (800) 555-0199
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="w-9 h-9 rounded-xl bg-[#28c43a]/10 border border-[#28c43a]/30 text-[#28c43a] flex items-center justify-center font-bold shrink-0">
                    📍
                  </span>
                  <div>
                    <span className="text-white/40 block text-xs uppercase">PRODUCTION STUDIO HQ</span>
                    <span>742 Cinema Parkway, Suite 400<br />Los Angeles, CA 90210</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Status Badge */}
            <div className="p-6 rounded-2xl bg-black border border-[#28c43a]/30 flex items-center gap-4">
              <span className="w-3.5 h-3.5 rounded-full bg-[#28c43a] animate-rec-pulse shrink-0" />
              <div>
                <div className="text-xs font-mono text-[#28c43a] font-bold">CALENDAR OPEN FOR 2026/2027</div>
                <div className="text-xs text-white/50">Accepting luxury wedding & festival dates</div>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="p-12 rounded-3xl bg-black border border-[#28c43a] text-center space-y-6 animate-fadeInUp">
                <div className="w-20 h-20 rounded-full bg-[#28c43a]/20 border border-[#28c43a] text-[#28c43a] flex items-center justify-center text-4xl mx-auto shadow-[0_0_30px_#28c43a]">
                  ✓
                </div>
                <h3 className="text-3xl font-playfair font-bold text-white">
                  Inquiry Received!
                </h3>
                <p className="text-white/70 text-base max-w-md mx-auto">
                  Thank you, <strong>{formData.name}</strong>. Our director will review your event details for <strong>{formData.eventDate || "your date"}</strong> and reach out shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-8 py-3 bg-[#28c43a] text-black font-bold rounded-xl hover:bg-[#28c43a]/90 transition-all text-sm"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-8 md:p-12 rounded-3xl bg-black border border-white/10 space-y-8 shadow-2xl"
              >
                <h3 className="text-2xl font-playfair font-bold text-white">
                  Reserve Date or Request Quote
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-white/60 uppercase">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-[#28c43a] focus:outline-none transition-colors text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono text-white/60 uppercase">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="jane@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-[#28c43a] focus:outline-none transition-colors text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-white/60 uppercase">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-[#28c43a] focus:outline-none transition-colors text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono text-white/60 uppercase">Event Date *</label>
                    <input
                      type="date"
                      required
                      value={formData.eventDate}
                      onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white focus:border-[#28c43a] focus:outline-none transition-colors text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-white/60 uppercase">Event Category</label>
                    <select
                      value={formData.eventType}
                      onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#121212] border border-white/10 text-white focus:border-[#28c43a] focus:outline-none transition-colors text-sm"
                    >
                      <option>Wedding Cinematography & Stills</option>
                      <option>Nightlife Festival / Concert</option>
                      <option>Corporate Summit & Gala</option>
                      <option>Licensed Drone Aerial Cinema</option>
                      <option>Fashion & Editorial Shoot</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono text-white/60 uppercase">Estimated Budget</label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#121212] border border-white/10 text-white focus:border-[#28c43a] focus:outline-none transition-colors text-sm"
                    >
                      <option>$1,500 - $3,000</option>
                      <option>$3,000 - $5,000</option>
                      <option>$5,000 - $10,000</option>
                      <option>$10,000+</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono text-white/60 uppercase">Project Notes</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your story, venue, timeline..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-[#28c43a] focus:outline-none transition-colors text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#28c43a] text-black font-bold text-center rounded-xl hover:bg-[#28c43a]/90 transition-all shadow-[0_0_20px_rgba(57,255,20,0.3)] text-base"
                >
                  Send Booking Request
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}


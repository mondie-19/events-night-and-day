"use client";

import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ShowreelModal from "./components/ShowreelModal";
import NightDaySpotlight from "./components/NightDaySpotlight";
import Portfolio from "./components/Portfolio";
import Services from "./components/Services";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ApertureCursor from "./components/ApertureCursor";

export default function Home() {
  const [isShowreelOpen, setIsShowreelOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#050505] text-[#f5f5f5] selection:bg-[#28c43a] selection:text-black">
      {/* Reticle Focus Mouse Cursor */}
      <ApertureCursor />

      {/* Main Glass Navigation Header */}
      <Header />

      {/* Hero Section */}
      <Hero onOpenShowreel={() => setIsShowreelOpen(true)} />

      {/* Interactive Day Photography vs Night Videography Split Comparison Slider */}
      <NightDaySpotlight />

      {/* Filterable Portfolio Gallery & EXIF Lightbox */}
      <Portfolio />

      {/* Production Packages & Interactive Pricing Calculator */}
      <Services />

      {/* Studio Philosophy & Workflow */}
      <About />

      {/* Booking Date & Quote Inquiry Section */}
      <Contact />

      {/* Footer */}
      <Footer />

      {/* Interactive Video Showreel Modal */}
      <ShowreelModal
        isOpen={isShowreelOpen}
        onClose={() => setIsShowreelOpen(false)}
      />
    </div>
  );
}


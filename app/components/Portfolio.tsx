const portfolioItems = [
  {
    category: "Weddings",
    title: "The Johnson Wedding",
    description: "A beautiful ceremony capturing love and celebration"
  },
  {
    category: "Corporate",
    title: "Tech Summit 2024",
    description: "Professional coverage of our annual technology conference"
  },
  {
    category: "Festivals",
    title: "Summer Music Festival",
    description: "Vibrant moments from a 3-day outdoor music event"
  },
  {
    category: "Graduations",
    title: "Class of 2024",
    description: "Celebrating academic achievements and new beginnings"
  },
  {
    category: "Weddings",
    title: "Sunset Beach Wedding",
    description: "Romantic moments as the sun sets over the ocean"
  },
  {
    category: "Corporate",
    title: "Annual Gala Night",
    description: "Elegant coverage of our company's celebration evening"
  }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-playfair font-bold mb-4">
            Our <span className="text-brand-green">Portfolio</span>
          </h2>
          <p className="text-xl text-brand-white/70">
            Witness the moments we've had the privilege to capture
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, idx) => (
            <div
              key={idx}
              className="group relative overflow-hidden rounded-lg bg-brand-dark border border-brand-green/20 hover:border-brand-green/50 transition-all cursor-pointer"
            >
              {/* Placeholder gradient */}
              <div className="aspect-square bg-gradient-to-br from-brand-green/20 to-brand-black flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-brand-green/10 group-hover:scale-110 transition-transform duration-300"></div>
                <div className="text-6xl opacity-30 group-hover:opacity-50 transition-opacity">
                  📷
                </div>
              </div>

              <div className="p-6">
                <span className="text-sm text-brand-green font-semibold uppercase tracking-wide">
                  {item.category}
                </span>
                <h3 className="text-xl font-playfair font-bold mt-2 mb-2">
                  {item.title}
                </h3>
                <p className="text-brand-white/70 text-sm">
                  {item.description}
                </p>
              </div>

              <div className="absolute inset-0 bg-brand-green/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                <button className="px-6 py-2 bg-brand-green text-brand-black font-bold rounded-lg hover:bg-brand-green hover:text-brand-black transition-all">
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const services = [
  {
    title: "Weddings",
    description: "Capture the romance and joy of your special day. From intimate ceremonies to grand celebrations.",
    icon: "💍"
  },
  {
    title: "Corporate Events",
    description: "Professional coverage of conferences, product launches, and corporate celebrations.",
    icon: "🏢"
  },
  {
    title: "Festivals",
    description: "Document the energy and excitement of large-scale festivals and music events.",
    icon: "🎪"
  },
  {
    title: "Graduations",
    description: "Celebrate academic milestones with stunning professional photography.",
    icon: "🎓"
  },
  {
    title: "Birthday Parties",
    description: "From milestone birthdays to intimate celebrations, we capture every moment.",
    icon: "🎉"
  },
  {
    title: "Custom Events",
    description: "Any special occasion deserves professional coverage. Let's discuss your vision.",
    icon: "✨"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-brand-dark/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-playfair font-bold mb-4">
            Our <span className="text-brand-green">Services</span>
          </h2>
          <p className="text-xl text-brand-white/70">
            We offer comprehensive photography solutions for all your special occasions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="p-8 bg-brand-black border border-brand-green/20 rounded-lg hover:border-brand-green/50 transition-all hover:shadow-lg hover:shadow-brand-green/10 group"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-playfair font-bold mb-3 group-hover:text-brand-green transition-colors">
                {service.title}
              </h3>
              <p className="text-brand-white/70">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

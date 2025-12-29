export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-brand-dark/50">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-playfair font-bold mb-6">
              About <span className="text-brand-green">Events Night and Day</span>
            </h2>
            <p className="text-brand-white/80 mb-4 leading-relaxed">
              Since our founding, we've been passionate about capturing the most important moments in our clients' lives. Whether it's the break of dawn at a morning wedding or the excitement of a nighttime festival, we're here to tell your story through stunning photography.
            </p>
            <p className="text-brand-white/80 leading-relaxed">
              Our team brings years of experience, creative vision, and a deep commitment to excellence. We don't just take photos – we create visual narratives that you'll treasure forever.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-brand-black border border-brand-green/20 p-8 rounded-lg">
              <div className="text-4xl font-playfair font-bold text-brand-green mb-2">500+</div>
              <p className="text-brand-white/70">Events Captured</p>
            </div>
            <div className="bg-brand-black border border-brand-green/20 p-8 rounded-lg">
              <div className="text-4xl font-playfair font-bold text-brand-green mb-2">95%</div>
              <p className="text-brand-white/70">Client Satisfaction</p>
            </div>
            <div className="bg-brand-black border border-brand-green/20 p-8 rounded-lg">
              <div className="text-4xl font-playfair font-bold text-brand-green mb-2">10+</div>
              <p className="text-brand-white/70">Years Experience</p>
            </div>
            <div className="bg-brand-black border border-brand-green/20 p-8 rounded-lg">
              <div className="text-4xl font-playfair font-bold text-brand-green mb-2">24/7</div>
              <p className="text-brand-white/70">Dedicated Support</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 pb-32 px-6 relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 right-20 w-72 h-72 bg-brand-green/10 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-brand-green/5 rounded-full blur-3xl opacity-10"></div>
      </div>

      <div className="max-w-4xl text-center">
        <h1 className="text-6xl md:text-7xl font-playfair font-bold mb-6 leading-tight">
          Capture Your
          <span className="block text-brand-green">Unforgettable Moments</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-brand-white/80 mb-8 max-w-2xl mx-auto">
          We specialize in capturing the essence of your most precious events – from intimate weddings to grand corporate celebrations.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 bg-brand-green text-brand-black font-bold rounded-lg hover:bg-brand-green hover:text-brand-black transition-all hover:shadow-lg hover:shadow-brand-green/50">
            View Our Work
          </button>
          <button className="px-8 py-4 border-2 border-brand-green text-brand-green font-bold rounded-lg hover:bg-brand-green hover:text-brand-black transition-all">
            Get In Touch
          </button>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brand-black border-t border-brand-green/20 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-brand-green font-bold text-lg mb-4">Events Night and Day</h3>
            <p className="text-brand-white/60 text-sm">
              Capturing unforgettable moments across all occasions.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-brand-white/60">
              <li><Link href="#services" className="text-brand-white/60 hover:text-brand-green transition-colors">Services</Link></li>
              <li><Link href="#portfolio" className="text-brand-white/60 hover:text-brand-green transition-colors">Portfolio</Link></li>
              <li><Link href="#about" className="text-brand-white/60 hover:text-brand-green transition-colors">About</Link></li>
              <li><Link href="#contact" className="text-brand-white/60 hover:text-brand-green transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-brand-white/60">
              <li><Link href="#" className="text-brand-white/60 hover:text-brand-green transition-colors">Weddings</Link></li>
              <li><Link href="#" className="text-brand-white/60 hover:text-brand-green transition-colors">Corporate Events</Link></li>
              <li><Link href="#" className="text-brand-white/60 hover:text-brand-green transition-colors">Festivals</Link></li>
              <li><Link href="#" className="text-brand-white/60 hover:text-brand-green transition-colors">Graduations</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-sm text-brand-white/60">
              <li>📧 info@eventsnightandday.com</li>
              <li>📱 0792575877</li>
              <li>📍 Nairobi, Kenya</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-brand-green/20 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-brand-white/60">
          <p>&copy; 2022 Events Night and Day. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="#" className="text-brand-white/60 hover:text-brand-green transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-brand-white/60 hover:text-brand-green transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

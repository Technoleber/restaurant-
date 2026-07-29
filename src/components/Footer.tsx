import { Instagram, Facebook, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-ink text-parchment/70" role="contentinfo">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          <div>
            <a href="#" aria-label="Golden Dragon Home" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-parchment/10 flex items-center justify-center border border-parchment/10"><span className="font-display text-2xl text-gold">G</span></div>
              <div>
                <h2 className="font-display text-2xl text-parchment leading-none">Golden Dragon</h2>
                <span className="text-[10px] font-body uppercase tracking-[0.2em] text-parchment/50">Chinese Fine Dining</span>
              </div>
            </a>
            <p className="font-body text-sm leading-relaxed text-parchment/60">Premium Chinese dining since 1998. Craft, heritage, and genuine hospitality in every plate.</p>
          </div>
          <div>
            <h3 className="font-display text-xl text-parchment mb-5">Quick Links</h3>
            <nav aria-label="Footer quick links" className="space-y-3">
              {['About Us','Menu','Chinese Specialties','Gallery','Events & Catering','Reviews','Contact'].map(link => (
                <a key={link} href={`#${link.toLowerCase().replace(/ /g,'-')}`} className="block font-body text-sm hover:text-gold transition-colors">{link}</a>
              ))}
            </nav>
          </div>
          <div>
            <h3 className="font-display text-xl text-parchment mb-5">Contact</h3>
            <div className="space-y-3 font-body text-sm leading-relaxed">
              <p>42, First Main Road, HSR Layout<br />Bangalore — 560102</p>
              <p><a href="tel:+919876543210" className="hover:text-gold transition-colors">+91 98765 43210</a></p>
              <p><a href="mailto:hello@goldendragon.in" className="hover:text-gold transition-colors">hello@goldendragon.in</a></p>
            </div>
          </div>
          <div>
            <h3 className="font-display text-xl text-parchment mb-5">Follow</h3>
            <div className="flex gap-3">
              <a href="#" aria-label="Instagram" className="w-11 h-11 rounded-full bg-parchment/10 flex items-center justify-center hover:bg-gold hover:text-ink transition-colors"><Instagram size={20} strokeWidth={1.5} /></a>
              <a href="#" aria-label="Facebook" className="w-11 h-11 rounded-full bg-parchment/10 flex items-center justify-center hover:bg-gold hover:text-ink transition-colors"><Facebook size={20} strokeWidth={1.5} /></a>
              <a href="https://wa.me/919876543210" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-full bg-parchment/10 flex items-center justify-center hover:bg-gold hover:text-ink transition-colors"><MessageCircle size={20} strokeWidth={1.5} /></a>
            </div>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-parchment/10 flex flex-col md:flex-row items-center justify-between gap-4 font-body text-xs text-parchment/40">
          <p>© Golden Dragon 2025. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-parchment transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-parchment transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

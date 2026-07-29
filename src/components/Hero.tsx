import { ChevronDown, MessageCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen min-h-[720px] overflow-hidden flex items-center" aria-label="Hero">
      {/* Background image with Ken Burns */}
      <div className="absolute inset-0">
        <img
          src="/uploads/restaurant/hero-bg.jpg"
          alt="Golden Dragon restaurant interior"
          className="w-full h-full object-cover animate-ken"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/40 to-ink/70" />
      </div>

      {/* Decorative lines */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-ink/30 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 w-full pt-28 pb-20">
        <div className="max-w-3xl">
          <p className="font-body text-xs sm:text-sm uppercase tracking-[0.35em] text-gold mb-6 animate-fade-up">Est. 1998 • Premium Chinese Fine Dining</p>
          <h1 className="font-display text-6xl sm:text-8xl md:text-9xl text-parchment leading-[0.88] tracking-[-0.04em] animate-fade-up" style={{ animationDelay: '0.1s' }}>
            Golden<br />
            <span className="italic font-normal font-italic text-gold">Dragon</span>
          </h1>
          <div className="mt-8 mb-10 w-24 h-[1px] bg-gold/60 animate-fade-in" style={{ animationDelay: '0.35s' }} />
          <p className="font-body text-parchment/90 text-lg sm:text-xl leading-relaxed max-w-xl mb-12 animate-fade-up" style={{ animationDelay: '0.45s' }}>
            Where centuries-old recipes meet modern elegance. From the first bite to the last, every dish tells a story of craft, heritage, and passion.
          </p>

          <div className="flex flex-wrap gap-3 animate-fade-up" style={{ animationDelay: '0.55s' }}>
            <a href="#menu" className="btn-shimmer bg-parchment text-ink px-8 py-4 rounded-full font-body text-xs uppercase tracking-[0.15em] shadow-2xl shadow-ink/20 hover:shadow-parchment/30 transition-all inline-flex items-center gap-2">View Menu</a>
            <a href="#contact" className="bg-transparent border border-parchment/50 text-parchment px-8 py-4 rounded-full font-body text-xs uppercase tracking-[0.15em] hover:bg-parchment/10 transition-all inline-flex items-center gap-2">Book a Table</a>
            <a
              href="https://wa.me/919876543210?text=Hi%20Golden%20Dragon,%20I'd%20like%20to%20place%20an%20order."
              target="_blank" rel="noopener noreferrer"
              className="bg-gold text-ink px-8 py-4 rounded-full font-body text-xs uppercase tracking-[0.15em] shadow-xl shadow-gold/25 hover:shadow-2xl hover:-translate-y-0.5 transition-all inline-flex items-center gap-2"
            >
              <MessageCircle size={16} /> Order on WhatsApp
            </a>
          </div>
        </div>

        <a href="#about" aria-label="Scroll down" className="absolute bottom-10 left-1/2 -translate-x-1/2 text-parchment/70 hover:text-gold transition-colors animate-bounce">
          <ChevronDown size={28} strokeWidth={1} />
        </a>
      </div>
    </section>
  );
}

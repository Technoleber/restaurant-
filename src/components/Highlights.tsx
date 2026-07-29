import { Clock, Users, Flower2, Wine } from 'lucide-react';

const highlights = [
  { icon: Clock, title: 'All-Day Dining', desc: 'Breakfast, lunch, and dinner with an all-day menu of favorites.' },
  { icon: Users, title: 'Private Rooms', desc: 'Elegant spaces for intimate dinners and celebrations up to 40 guests.' },
  { icon: Flower2, title: 'Fresh Ingredients', desc: 'Hand-selected produce and proteins delivered daily for peak flavor.' },
  { icon: Wine, title: 'Curated Beverages', desc: 'Premium teas, wines, and signature cocktails to pair with each dish.' },
];

export default function Highlights() {
  return (
    <section aria-label="Restaurant Highlights" className="bg-ink relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-gold/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
      <div className="mx-auto max-w-7xl px-6 py-24 lg:py-28 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-body text-xs uppercase tracking-[0.3em] text-gold">Experience</span>
          <h2 className="font-display text-5xl sm:text-6xl text-parchment tracking-[-0.03em] mt-4">Why <span className="italic font-italic text-gold">choose</span> us</h2>
          <div className="w-16 h-[1px] bg-gold/60 mx-auto mt-6 mb-6" />
          <p className="font-body text-parchment/70 text-base leading-relaxed">A restaurant built on heritage, precision, and genuine hospitality. Every visit is designed to feel special.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((h) => (
            <div key={h.title} className="group bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-colors backdrop-blur-sm">
              <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                <h.icon size={26} strokeWidth={1.2} className="text-gold" />
              </div>
              <h3 className="font-display text-xl text-parchment mb-3">{h.title}</h3>
              <p className="font-body text-sm text-parchment/60 leading-relaxed">{h.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

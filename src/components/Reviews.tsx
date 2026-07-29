import { Star } from 'lucide-react';

const reviews = [
  { name: 'Priya M.', text: 'The Peking Roast Duck was the highlight of our anniversary dinner. Service was impeccable and the ambiance felt like a luxury hotel.', stars: 5 },
  { name: 'Rahul K.', text: 'We hosted a corporate dinner for 30 people. Golden Dragon exceeded every expectation — from the food to the private room setup.', stars: 5 },
  { name: 'Anjali S.', text: 'The dim sum selection is unmatched in the city. Every bite is fresh, and the staff makes you feel genuinely welcome.', stars: 5 },
];

export default function Reviews() {
  return (
    <section id="reviews" className="bg-cream" aria-label="Customer Reviews">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:py-28">
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="font-body text-xs uppercase tracking-[0.3em] text-gold-deep">Testimonials</span>
          <h2 className="font-display text-5xl sm:text-6xl text-ink tracking-[-0.03em] mt-3">What <span className="italic font-italic text-gold-deep">Guests</span> Say</h2>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-6 mb-4" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map(r => (
            <div key={r.name} className="bg-parchment rounded-3xl p-10 shadow-md shadow-ink/5 border border-stone/40 relative card-lift">
              <div className="flex gap-1 mb-5" aria-label={`${r.stars} stars`}>
                {Array.from({ length: r.stars }).map((_, i) => <Star key={i} size={18} fill="#C8A96E" stroke="#C8A96E" />)}
              </div>
              <blockquote className="font-italic text-xl text-ink leading-relaxed mb-8">"{r.text}"</blockquote>
              <footer className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-ink text-parchment flex items-center justify-center font-display text-lg">{r.name[0]}</div>
                <div>
                  <p className="font-display text-base text-ink">{r.name}</p>
                  <p className="font-body text-xs text-slate-custom">Verified Guest</p>
                </div>
              </footer>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

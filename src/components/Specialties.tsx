import { Flame, Award, Star } from 'lucide-react';

const specials = [
  { name: 'Butter Garlic Prawns Special', desc: 'Jumbo prawns in golden butter garlic sauce with herbs.', price: '₹ 749', image: '/uploads/food/chef-special.jpg', tag: 'Chef\'s Pick', tagColor: 'bg-gold text-ink' },
  { name: 'Peking Roast Duck', desc: 'Traditional Beijing-style duck, crispy skin, pancakes, cucumber.', price: '₹ 899', image: '/uploads/food/dish-duck.jpg', tag: 'Signature', tagColor: 'bg-ink text-parchment' },
  { name: 'Kung Pao Chicken', desc: 'Wok-tossed chicken with peanuts, dried chilies, peppercorns.', price: '₹ 549', image: '/uploads/food/dish-chicken.jpg', tag: 'Popular', tagColor: 'bg-clay text-parchment' },
];

export default function Specialties() {
  return (
    <section id="specialties" className="bg-cream relative" aria-label="Chinese Specialties">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:py-28">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <span className="font-body text-xs uppercase tracking-[0.3em] text-gold-deep">Heritage</span>
            <h2 className="font-display text-5xl sm:text-6xl text-ink tracking-[-0.03em] mt-3">Chinese <span className="italic font-italic text-gold-deep">Specialties</span></h2>
          </div>
          <p className="font-body text-sm text-slate-custom max-w-md leading-relaxed">Recipes handed down through generations, refined by our chefs for modern palates.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {specials.map(s => (
            <article key={s.name} className="group relative rounded-3xl overflow-hidden shadow-xl shadow-ink/10 card-lift">
              <a href="#gallery" className="block img-zoom aspect-[4/3] relative">
                <img src={s.image} alt={s.name} loading="lazy" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/10 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className={`text-[10px] font-body uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg ${s.tagColor}`}>{s.tag}</span>
                </div>
              </a>
              <div className="bg-ink p-7">
                <div className="flex items-end justify-between gap-4 mb-2">
                  <h3 className="font-display text-2xl text-parchment leading-snug">{s.name}</h3>
                  <span className="font-display text-2xl text-gold">{s.price}</span>
                </div>
                <p className="font-body text-sm text-parchment/70 leading-relaxed mb-4">{s.desc}</p>
                <a href="#contact" className="inline-flex items-center gap-2 text-gold font-body text-xs uppercase tracking-[0.15em] hover:text-parchment transition-colors">Book this dish &rarr;</a>
              </div>
            </article>
          ))}
        </div>

        {/* Callout */}
        <div className="mt-16 bg-gold rounded-3xl p-10 lg:p-16 relative overflow-hidden shadow-2xl shadow-gold/15">
          <div className="absolute -right-10 -top-10 w-60 h-60 bg-white/10 rounded-full blur-2xl" />
          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            <img src="/uploads/food/chef-special.jpg" alt="Chef's special presentation" loading="lazy" className="w-48 h-48 lg:w-64 lg:h-64 object-cover rounded-3xl shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500" />
            <div className="text-center lg:text-left">
              <h3 className="font-display text-3xl sm:text-4xl text-ink tracking-[-0.02em] mb-4">Chef&apos;s Special</h3>
              <p className="font-italic text-xl sm:text-2xl text-ink/90 mb-6">"The art of cooking is not just technique — it is emotion made edible."</p>
              <p className="font-body text-sm text-ink/70 leading-relaxed mb-8 max-w-xl">Every week our head chef selects one dish inspired by seasonal ingredients. Currently: Butter Garlic Prawns with fresh herbs from our garden. Only available for a limited time.</p>
              <a href="#contact" className="btn-shimmer bg-ink text-parchment px-8 py-3.5 rounded-full font-body text-xs uppercase tracking-[0.15em] shadow-xl">Reserve Today</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

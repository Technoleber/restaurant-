import { useState, useMemo } from 'react';
import { menuItems } from '../data/menu';
import { Star, Flame, Leaf } from 'lucide-react';

export default function Featured() {
  const [filter, setFilter] = useState('All');
  const filtered = useMemo(() => {
    if (filter === 'All') return menuItems.filter(i => i.tags.includes('popular'));
    return menuItems.filter(i => i.category === filter && i.tags.includes('popular'));
  }, [filter]);

  return (
    <section id="menu" className="bg-cream relative" aria-label="Featured Menu">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:py-28">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <span className="font-body text-xs uppercase tracking-[0.3em] text-gold-deep">Signature</span>
            <h2 className="font-display text-5xl sm:text-6xl text-ink tracking-[-0.03em] mt-3">Featured <span className="italic font-italic text-gold-deep">Dishes</span></h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {['All', 'Starters', 'Chinese', 'Main Course', 'Rice', 'Noodles', 'Desserts'].map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`filter-pill text-xs font-body uppercase tracking-wider px-4 py-2 rounded-full border transition-all ${filter === cat ? 'active' : 'bg-transparent border-stone text-slate-custom hover:border-ink'}`}
                aria-pressed={filter === cat}
              >{cat}</button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map(item => (
            <article key={item.id} className="group bg-parchment rounded-3xl overflow-hidden shadow-md shadow-ink/5 card-lift">
              <a href="#menu" className="block img-zoom relative aspect-[4/3]">
                <img src={item.image} alt={item.name} loading="lazy" className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 flex gap-2">
                  {item.tags.includes('popular') && <span className="bg-gold text-ink text-[10px] font-body uppercase tracking-widest px-2.5 py-1 rounded-full shadow-lg"><Star size={10} className="inline mr-0.5 -mt-0.5" />Popular</span>}
                  {item.tags.includes('spicy') && <span className="bg-clay text-parchment text-[10px] font-body uppercase tracking-widest px-2.5 py-1 rounded-full shadow-lg"><Flame size={10} className="inline mr-0.5 -mt-0.5" />Spicy</span>}
                  {item.tags.includes('veg') && <span className="bg-ink text-parchment text-[10px] font-body uppercase tracking-widest px-2.5 py-1 rounded-full shadow-lg"><Leaf size={10} className="inline mr-0.5 -mt-0.5" />Veg</span>}
                </div>
              </a>
              <div className="p-7">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="font-display text-xl text-ink leading-tight">{item.name}</h3>
                  <span className="font-display text-xl text-gold-deep whitespace-nowrap">{item.price}</span>
                </div>
                <p className="font-body text-sm text-slate-custom leading-relaxed mb-5">{item.description}</p>
                <div className="flex items-center gap-3 pt-4 border-t border-stone/60">
                  <span className="text-xs font-body text-slate-custom uppercase tracking-wider">{item.category}</span>
                  <span className="w-1 h-1 rounded-full bg-stone-dark" />
                  <a href="#contact" className="ml-auto text-xs font-body text-ink font-medium hover:text-gold-deep underline underline-offset-4 transition-colors">Order Now</a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-16">
          <a href="#menu-full" className="inline-flex items-center gap-3 bg-ink text-parchment px-10 py-4 rounded-full font-body text-xs uppercase tracking-[0.15em] shadow-2xl shadow-ink/15 hover:shadow-ink/30 hover:-translate-y-1 transition-all">View Full Menu</a>
        </div>
      </div>
    </section>
  );
}

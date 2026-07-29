import { useState } from 'react';
import { menuItems, menuCategories } from '../data/menu';
import { Star, Flame, Leaf, Search } from 'lucide-react';

export default function FullMenu() {
  const [active, setActive] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = menuItems.filter(i => {
    const cat = active === 'All' || i.category === active;
    const match = i.name.toLowerCase().includes(search.toLowerCase()) || i.description.toLowerCase().includes(search.toLowerCase());
    return cat && match;
  });

  return (
    <section id="menu-full" className="bg-parchment" aria-label="Full Menu">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:py-28">
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="font-body text-xs uppercase tracking-[0.3em] text-gold-deep">Menu</span>
          <h2 className="font-display text-5xl sm:text-6xl text-ink tracking-[-0.03em] mt-3">Our <span className="italic font-italic text-gold-deep">Complete</span> Menu</h2>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-6 mb-4" />
          <p className="font-body text-sm text-slate-custom">Browse by category or search your favorite dish.</p>
        </div>

        {/* Search + filters */}
        <div className="flex flex-col md:flex-row md:items-center gap-4 mb-10 sticky top-20 z-30 bg-parchment/95 backdrop-blur-md py-4 -mx-6 px-6 border-y border-stone/60">
          <div className="relative flex-1 max-w-md">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-custom/50" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search dishes..."
              className="w-full pl-10 pr-4 py-3 rounded-2xl bg-cream border border-stone font-body text-sm text-ink focus:outline-none focus:border-gold transition-colors"
              aria-label="Search menu"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {menuCategories.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`filter-pill text-[11px] font-body uppercase tracking-wider px-3.5 py-2 rounded-full border transition-all ${active === cat ? 'active' : 'bg-transparent border-stone text-slate-custom hover:border-ink'}`}
                aria-pressed={active === cat}
              >{cat}</button>
            ))}
          </div>
        </div>

        {/* Menu grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(item => (
            <article key={item.id} className="group bg-cream rounded-3xl overflow-hidden shadow-sm shadow-ink/5 card-lift border border-stone/50">
              <div className="flex gap-5 p-5">
                <a href="#gallery" className="img-zoom w-28 h-28 flex-shrink-0 rounded-2xl overflow-hidden">
                  <img src={item.image} alt={item.name} loading="lazy" className="w-full h-full object-cover" />
                </a>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-display text-lg text-ink leading-tight">{item.name}</h3>
                    <span className="font-display text-lg text-gold-deep whitespace-nowrap">{item.price}</span>
                  </div>
                  <p className="font-body text-xs text-slate-custom leading-relaxed mb-3 line-clamp-2">{item.description}</p>
                  <div className="flex items-center gap-2 flex-wrap">
                    {item.tags.map(tag => (
                      <span key={tag} className={`text-[10px] font-body uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        tag === 'veg' ? 'bg-ink text-parchment' : tag === 'spicy' ? 'bg-clay text-parchment' : 'bg-stone text-ink'
                      }`}>{tag === 'veg' ? 'Veg' : tag === 'spicy' ? 'Spicy' : 'Popular'}</span>
                    ))}
                    <span className="ml-auto text-[10px] font-body text-slate-custom/60 uppercase tracking-wider">{item.category}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
        {filtered.length === 0 && <p className="text-center font-body text-slate-custom mt-12">No dishes found. Try another search.</p>}
      </div>
    </section>
  );
}

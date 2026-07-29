import { Award, UtensilsCrossed, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="bg-parchment relative" aria-label="About Golden Dragon">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image */}
          <div className="relative img-zoom rounded-3xl overflow-hidden shadow-2xl shadow-ink/10">
            <img
              src="/uploads/restaurant/dining.jpg"
              alt="Elegant dining setting at Golden Dragon restaurant"
              loading="lazy"
              className="w-full aspect-[4/5] object-cover"
            />
            <div className="absolute bottom-6 left-6 bg-ink/80 backdrop-blur-md text-parchment px-6 py-4 rounded-2xl shadow-xl max-w-[200px]">
              <p className="font-display text-3xl text-gold leading-none">26+</p>
              <p className="font-body text-xs uppercase tracking-[0.15em] text-parchment/80 mt-1">Years of Excellence</p>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="font-body text-xs uppercase tracking-[0.3em] text-gold-deep">Our Story</span>
            <h2 className="font-display text-5xl sm:text-6xl text-ink leading-[1.05] tracking-[-0.03em] mt-4">Crafted with <span className="italic font-italic">passion</span>.</h2>
            <div className="w-16 h-[1px] bg-gold mt-6 mb-8" />

            <div className="space-y-5 font-body text-slate-custom leading-relaxed text-[15px]">
              <p>
                Golden Dragon has been a destination for authentic Chinese cuisine since 1998. Our chefs blend regional techniques — from Sichuan heat to Cantonese subtlety — into a menu that feels both timeless and new.
              </p>
              <p>
                We source ingredients from trusted local and international suppliers to maintain consistency in every plate. From hand-pulled noodles to slow-roasted duck, everything is prepared fresh in our open kitchen.
              </p>
              <p>
                Our dining rooms are designed for comfort and conversation — intimate booths, warm lighting, and a curated playlist that complements the food without overpowering it.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-stone">
              <div>
                <Award className="text-gold mb-3" size={28} strokeWidth={1.2} />

                <h3 className="font-display text-xl text-ink">Award Winning</h3>
                <p className="font-body text-xs text-slate-custom mt-1 leading-snug">Recognized for culinary excellence year after year.</p>
              </div>
              <div>
                <UtensilsCrossed className="text-gold mb-3" size={28} strokeWidth={1.2} />
                <h3 className="font-display text-xl text-ink">Fresh Ingredients</h3>
                <p className="font-body text-xs text-slate-custom mt-1 leading-snug">Daily deliveries of premium produce and proteins.</p>
              </div>
              <div>
                <Sparkles className="text-gold mb-3" size={28} strokeWidth={1.2} />
                <h3 className="font-display text-xl text-ink">Open Kitchen</h3>
                <p className="font-body text-xs text-slate-custom mt-1 leading-snug">Watch the craft unfold in real time.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

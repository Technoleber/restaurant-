import { Cake, UserCheck, Building2, PartyPopper, Phone, MessageCircle } from 'lucide-react';

const services = [
  { icon: Cake, title: 'Birthday Parties', desc: 'Custom menus, decorations, and a private space for celebrations from 10 to 50 guests.' },
  { icon: UserCheck, title: 'Family Functions', desc: 'Multi-course meals with flexible seating, ideal for family reunions and milestones.' },
  { icon: Building2, title: 'Corporate Events', desc: 'Private dining rooms, AV setup, and curated menus for board dinners and team celebrations.' },
  { icon: PartyPopper, title: 'Celebrations', desc: 'Anniversaries, engagements, and festivals with personalized menus and service.' },
];

export default function Events() {
  return (
    <section id="events" className="bg-ink relative overflow-hidden" aria-label="Party and Event Orders">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/10 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/2" />
      <div className="mx-auto max-w-7xl px-6 py-24 lg:py-28 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <span className="font-body text-xs uppercase tracking-[0.3em] text-gold">Events</span>
            <h2 className="font-display text-5xl sm:text-6xl text-parchment tracking-[-0.03em] mt-3">Party & <span className="italic font-italic text-gold">Event</span> Orders</h2>
            <div className="w-16 h-[1px] bg-gold/60 mt-6 mb-8" />
            <p className="font-body text-parchment/80 text-base leading-relaxed mb-10">
              From intimate family dinners to large corporate gatherings, Golden Dragon provides complete catering and event services. Our team handles everything — from menu planning to decor — so you can focus on your guests.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {services.map(s => (
                <div key={s.title} className="group bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center mb-4 group-hover:bg-gold/25 transition-colors">
                    <s.icon size={22} strokeWidth={1.2} className="text-gold" />
                  </div>
                  <h3 className="font-display text-xl text-parchment mb-2">{s.title}</h3>
                  <p className="font-body text-sm text-parchment/60 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-parchment rounded-3xl p-8 lg:p-12 shadow-2xl shadow-ink/30">
            <h3 className="font-display text-3xl text-ink mb-2">Book an Event</h3>
            <p className="font-body text-sm text-slate-custom mb-8">Tell us about your occasion. We will respond within 4 hours.</p>

            <form onSubmit={e => { e.preventDefault(); alert('Thank you! We will contact you shortly to plan your event.'); }} className="space-y-4" aria-label="Event booking form">
              <div className="grid sm:grid-cols-2 gap-4">
                <input type="text" placeholder="Your Name" required aria-label="Name" className="w-full px-4 py-3 rounded-xl bg-cream border border-stone font-body text-sm text-ink focus:outline-none focus:border-gold" />
                <input type="tel" placeholder="Phone Number" required aria-label="Phone" className="w-full px-4 py-3 rounded-xl bg-cream border border-stone font-body text-sm text-ink focus:outline-none focus:border-gold" />
              </div>
              <input type="email" placeholder="Email Address" aria-label="Email" className="w-full px-4 py-3 rounded-xl bg-cream border border-stone font-body text-sm text-ink focus:outline-none focus:border-gold" />
              <select aria-label="Event type" className="w-full px-4 py-3 rounded-xl bg-cream border border-stone font-body text-sm text-ink focus:outline-none focus:border-gold">
                <option>Birthday Party</option>
                <option>Family Function</option>
                <option>Corporate Event</option>
                <option>Anniversary / Engagement</option>
                <option>Other Celebration</option>
              </select>
              <textarea placeholder="Details — guests, date, preferred menu style..." rows={3} aria-label="Event details" className="w-full px-4 py-3 rounded-xl bg-cream border border-stone font-body text-sm text-ink focus:outline-none focus:border-gold resize-none" />
              <button type="submit" className="btn-shimmer w-full bg-ink text-parchment py-4 rounded-xl font-body text-xs uppercase tracking-[0.15em] shadow-xl hover:shadow-2xl transition-all">Send Enquiry</button>
            </form>

            <div className="mt-8 pt-8 border-t border-stone flex flex-wrap gap-4">
              <a href="tel:+919876543210" className="inline-flex items-center gap-2 bg-gold text-ink px-6 py-3 rounded-full font-body text-xs uppercase tracking-[0.15em] shadow-lg hover:-translate-y-0.5 transition-all"><Phone size={16} /> Call Now</a>
              <a href="https://wa.me/919876543210?text=Hi%20Golden%20Dragon,%20I%20would%20like%20to%20book%20an%20event." target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-ink text-parchment px-6 py-3 rounded-full font-body text-xs uppercase tracking-[0.15em] shadow-lg hover:-translate-y-0.5 transition-all"><MessageCircle size={16} /> WhatsApp Us</a>
            </div>
          </div>
        </div>

        {/* Catering banner */}
        <div className="mt-14 bg-gradient-to-r from-gold-deep to-gold rounded-3xl p-10 lg:p-14 shadow-2xl shadow-gold/15 text-center relative overflow-hidden">
          <div className="absolute -right-6 -top-6 w-48 h-48 bg-white/10 rounded-full blur-2xl" />
          <div className="relative z-10">
            <h3 className="font-display text-3xl sm:text-4xl text-ink mb-3">Bulk Orders & Catering</h3>
            <p className="font-body text-ink/80 max-w-2xl mx-auto mb-8">Planning a large celebration? We offer complete catering for 50+ guests with set menus, buffet setups, and on-site chefs.</p>
            <a href="#contact" className="btn-shimmer bg-ink text-parchment px-9 py-4 rounded-full font-body text-xs uppercase tracking-[0.15em] shadow-xl inline-flex items-center gap-2">Request Catering Quote</a>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { Send, Check } from 'lucide-react';

export default function BookingForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 6000);
  };

  return (
    <section aria-label="Booking Form" className="bg-parchment">
      <div className="mx-auto max-w-2xl px-6 py-16 lg:py-24">
        <div className="bg-ink rounded-3xl p-10 lg:p-14 shadow-2xl shadow-ink/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-72 h-72 bg-gold/10 rounded-full blur-[100px] translate-x-1/3 -translate-y-1/3" />
          <div className="relative z-10">
            <h3 className="font-display text-3xl sm:text-4xl text-parchment mb-3">Book Your Table</h3>
            <p className="font-body text-parchment/70 text-sm mb-10">Reserve in minutes. We'll confirm within 2 hours.</p>

            <form onSubmit={handleSubmit} className="space-y-4" aria-label="Table booking form">
              <div className="grid sm:grid-cols-2 gap-4">
                <input required type="text" placeholder="Full Name" aria-label="Full name" className="w-full px-5 py-3.5 rounded-xl bg-white/8 border border-white/15 font-body text-sm text-parchment placeholder:text-white/40 focus:outline-none focus:border-gold transition-colors" />
                <input required type="tel" placeholder="Phone Number" aria-label="Phone number" className="w-full px-5 py-3.5 rounded-xl bg-white/8 border border-white/15 font-body text-sm text-parchment placeholder:text-white/40 focus:outline-none focus:border-gold transition-colors" />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <input required type="date" aria-label="Preferred date" className="w-full px-5 py-3.5 rounded-xl bg-white/8 border border-white/15 font-body text-sm text-parchment focus:outline-none focus:border-gold transition-colors" />
                <input required type="time" aria-label="Preferred time" className="w-full px-5 py-3.5 rounded-xl bg-white/8 border border-white/15 font-body text-sm text-parchment focus:outline-none focus:border-gold transition-colors" />
              </div>
              <input type="number" min={1} max={30} placeholder="Number of Guests" aria-label="Guests" className="w-full px-5 py-3.5 rounded-xl bg-white/8 border border-white/15 font-body text-sm text-parchment placeholder:text-white/40 focus:outline-none focus:border-gold transition-colors" />
              <textarea rows={3} placeholder="Special requests (allergies, celebrations, preferred seating...)" aria-label="Requests" className="w-full px-5 py-3.5 rounded-xl bg-white/8 border border-white/15 font-body text-sm text-parchment placeholder:text-white/40 focus:outline-none focus:border-gold transition-colors resize-none" />
              <button type="submit" className="btn-shimmer w-full bg-gold text-ink py-4 rounded-xl font-body text-xs uppercase tracking-[0.15em] shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2">
                {sent ? <><Check size={18} /> Reservation Sent</> : <><Send size={18} /> Confirm Reservation</>}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

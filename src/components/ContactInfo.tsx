import { Clock, MapPin, Phone, Mail, Navigation } from 'lucide-react';

export default function ContactInfo() {
  return (
    <section id="contact" className="bg-parchment" aria-label="Contact and Location">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Info */}
          <div>
            <span className="font-body text-xs uppercase tracking-[0.3em] text-gold-deep">Visit Us</span>
            <h2 className="font-display text-5xl sm:text-6xl text-ink tracking-[-0.03em] mt-3">Contact & <span className="italic font-italic text-gold-deep">Location</span></h2>
            <div className="w-16 h-[1px] bg-gold mt-6 mb-10" />

            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-2xl bg-ink text-parchment flex items-center justify-center shadow-lg shadow-ink/10 flex-shrink-0"><MapPin size={22} strokeWidth={1.2} /></div>
                <div>
                  <h3 className="font-display text-xl text-ink mb-1">Address</h3>
                  <p className="font-body text-sm text-slate-custom leading-relaxed">Golden Dragon Foods Pvt. Ltd.<br />42, First Main Road, HSR Layout, Sector 7<br />Bangalore — 560102, Karnataka</p>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-2xl bg-ink text-parchment flex items-center justify-center shadow-lg shadow-ink/10 flex-shrink-0"><Clock size={22} strokeWidth={1.2} /></div>
                <div>
                  <h3 className="font-display text-xl text-ink mb-1">Opening Hours</h3>
                  <p className="font-body text-sm text-slate-custom leading-relaxed">Mon — Sun: 11:00 AM to 11:00 PM<br />Kitchen: 11:30 AM to 10:30 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-2xl bg-ink text-parchment flex items-center justify-center shadow-lg shadow-ink/10 flex-shrink-0"><Phone size={22} strokeWidth={1.2} /></div>
                <div>
                  <h3 className="font-display text-xl text-ink mb-1">Phone</h3>
                  <a href="tel:+919876543210" className="font-body text-sm text-slate-custom hover:text-gold-deep transition-colors">+91 98765 43210</a>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-2xl bg-ink text-parchment flex items-center justify-center shadow-lg shadow-ink/10 flex-shrink-0"><Mail size={22} strokeWidth={1.2} /></div>
                <div>
                  <h3 className="font-display text-xl text-ink mb-1">Email</h3>
                  <a href="mailto:hello@goldendragon.in" className="font-body text-sm text-slate-custom hover:text-gold-deep transition-colors">hello@goldendragon.in</a>
                </div>
              </div>
            </div>

            <a
              href="https://maps.google.com/?q=Golden+Dragon+HSR+Layout+Bangalore"
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-ink text-parchment px-8 py-4 rounded-full font-body text-xs uppercase tracking-[0.15em] shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all"
            >
              <Navigation size={18} /> Get Directions
            </a>
          </div>

          {/* Map */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-ink/15 h-[480px] lg:h-full min-h-[400px] bg-stone/30">
            <iframe
              title="Golden Dragon Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.83612263424!2d77.6402263!3d12.9160557!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae167c9af4a63b%3A0xa8ee2e41669f6b5!2sHSR%20Layout%2C%20Bangalore%2C%20Karnataka%20560102!5e0!3m2!1sen!2sin!4v1718000000000!5m2!1sen!2sin"
              className="absolute inset-0 w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-700"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute top-4 left-4 bg-parchment rounded-2xl px-5 py-4 shadow-xl max-w-xs">
              <p className="font-display text-xl text-ink">Golden Dragon</p>
              <p className="font-body text-xs text-slate-custom">HSR Layout, Bangalore</p>
              <p className="font-body text-xs text-gold-deep mt-1">Open Now — 11 AM to 11 PM</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

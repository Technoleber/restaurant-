import { useState, useEffect, useRef } from 'react';
import { Menu, X, Phone, MapPin } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Specialties', href: '#specialties' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Events', href: '#events' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
  }, [open]);

  return (
    <>
      <nav
        ref={navRef}
        role="navigation" aria-label="Primary"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
          scrolled
            ? 'bg-cream/95 backdrop-blur-xl shadow-[0_1px_0_rgba(0,0,0,0.05)] py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 flex items-center justify-between">
          <a href="#" aria-label="Golden Dragon Home" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-ink flex items-center justify-center shadow-lg shadow-ink/20">
              <span className="font-display text-gold text-xl leading-none">G</span>
            </div>
            <div className="leading-none hidden sm:block">
              <h1 className="font-display text-xl tracking-tight text-ink leading-none">Golden Dragon</h1>
              <span className="text-[10px] font-body uppercase tracking-[0.2em] text-slate-custom">Chinese Fine Dining</span>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="relative font-body text-[13px] uppercase tracking-[0.12em] text-ink/80 hover:text-ink transition-colors gold-link"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <a href="tel:+919876543210" className="flex items-center gap-2 text-sm font-body text-ink hover:text-gold-deep transition-colors" aria-label="Call us">
              <Phone size={16} strokeWidth={1.5} />
              <span>+91 98765 43210</span>
            </a>
            <a href="#contact" className="btn-shimmer bg-ink text-parchment px-5 py-2.5 rounded-full text-xs font-body uppercase tracking-[0.12em] shadow-lg shadow-ink/15 hover:shadow-xl hover:shadow-ink/20 transition-all">Book Table</a>
          </div>

          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="lg:hidden p-2 -mr-2 text-ink hover:text-gold-deep transition-colors"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden transition-opacity duration-300 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        aria-hidden={!open}
      >
        <button onClick={() => setOpen(false)} className="absolute inset-0 bg-ink/40 backdrop-blur-sm" aria-label="Close menu" />
        <aside
          className={`absolute top-0 right-0 h-full w-[85vw] max-w-sm bg-cream shadow-2xl flex flex-col pt-24 px-8 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <nav className="flex flex-col gap-2" aria-label="Mobile primary">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="font-display text-2xl text-ink py-3 border-b border-stone/60 hover:text-gold-deep transition-colors">{l.label}</a>
            ))}
          </nav>
          <div className="mt-auto pb-10 pt-8 flex flex-col gap-4">
            <a href="tel:+919876543210" className="flex items-center gap-3 text-ink font-body text-sm"><Phone size={18} strokeWidth={1.5} /> +91 98765 43210</a>
            <a href="#contact" onClick={() => setOpen(false)} className="btn-shimmer bg-ink text-parchment px-6 py-3 rounded-full text-center font-body uppercase tracking-[0.14em] shadow-xl">Book a Table</a>
          </div>
        </aside>
      </div>
    </>
  );
}

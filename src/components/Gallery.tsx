import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

const images = [
  { src: '/uploads/food/chef-special.jpg', caption: 'Chef Special — Butter Garlic Prawns' },
  { src: '/uploads/food/dish-chicken.jpg', caption: 'Kung Pao Chicken' },
  { src: '/uploads/food/dish-duck.jpg', caption: 'Peking Roast Duck' },
  { src: '/uploads/restaurant/dining.jpg', caption: 'Dining Room Ambiance' },
  { src: '/uploads/food/dish-noodles.jpg', caption: 'Hand-Pulled Ramen' },
  { src: '/uploads/food/dish-rice.jpg', caption: 'Yangzhou Fried Rice' },
  { src: '/uploads/food/dish-springroll.jpg', caption: 'Crispy Spring Rolls' },
  { src: '/uploads/restaurant/private.jpg', caption: 'Private Dining Room' },
  { src: '/uploads/food/dish-dessert.jpg', caption: 'Mango Pudding Supreme' },
];

export default function Gallery() {
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);

  const openAt = (i: number) => { setIdx(i); setOpen(true); document.body.style.overflow = 'hidden'; };
  const close = () => { setOpen(false); document.body.style.overflow = ''; };
  const prev = () => setIdx(i => (i === 0 ? images.length - 1 : i - 1));
  const next = () => setIdx(i => (i === images.length - 1 ? 0 : i + 1));

  return (
    <section id="gallery" className="bg-parchment" aria-label="Food Gallery">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:py-28">
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="font-body text-xs uppercase tracking-[0.3em] text-gold-deep">Visuals</span>
          <h2 className="font-display text-5xl sm:text-6xl text-ink tracking-[-0.03em] mt-3">Food <span className="italic font-italic text-gold-deep">Gallery</span></h2>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-6 mb-4" />
          <p className="font-body text-sm text-slate-custom">Every plate is a work of art. Click to explore.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {images.map((img, i) => (
            <button
              key={img.src}
              onClick={() => openAt(i)}
              className="group relative img-zoom rounded-3xl overflow-hidden shadow-lg shadow-ink/10 text-left focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2"
              aria-label={`Open ${img.caption}`}
            >
              <img src={img.src} alt={img.caption} loading="lazy" className="w-full aspect-[4/3] object-cover" />
              <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/20 transition-colors flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-parchment/90 text-ink flex items-center justify-center shadow-xl opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <ZoomIn size={20} />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-ink/70 to-transparent">
                <p className="font-display text-lg text-parchment">{img.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <div
        className={`fixed inset-0 z-[70] lightbox-overlay bg-ink/90 flex items-center justify-center transition-opacity duration-300 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        aria-modal="true" role="dialog" aria-label="Image lightbox"
        onClick={close}
      >
        <button onClick={close} className="absolute top-6 right-6 text-parchment hover:text-gold transition-colors p-2" aria-label="Close lightbox"><X size={32} strokeWidth={1.2} /></button>
        <button onClick={e => { e.stopPropagation(); prev(); }} className="absolute left-4 sm:left-10 top-1/2 -translate-y-1/2 text-parchment hover:text-gold bg-ink/60 hover:bg-ink/90 rounded-full p-3 transition-colors" aria-label="Previous image"><ChevronLeft size={28} /></button>
        <button onClick={e => { e.stopPropagation(); next(); }} className="absolute right-4 sm:right-10 top-1/2 -translate-y-1/2 text-parchment hover:text-gold bg-ink/60 hover:bg-ink/90 rounded-full p-3 transition-colors" aria-label="Next image"><ChevronRight size={28} /></button>

        <div className="max-w-5xl w-[92vw] mx-auto" onClick={e => e.stopPropagation()}>
          <img src={images[idx].src} alt={images[idx].caption} className="w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl" />
          <p className="text-center font-display text-xl text-parchment mt-4">{images[idx].caption}</p>
          <p className="text-center font-body text-xs text-parchment/50 mt-1">{idx + 1} / {images.length}</p>
        </div>
      </div>
    </section>
  );
}

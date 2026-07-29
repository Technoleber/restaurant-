import { MessageCircle, Phone } from 'lucide-react';

export default function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3" aria-label="Quick contact actions">
      <a
        href="https://wa.me/919876543210?text=Hi%20Golden%20Dragon,%20I'd%20like%20to%20place%20an%20order."
        target="_blank" rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-green-600 text-white flex items-center justify-center shadow-xl shadow-green-600/30 hover:-translate-y-1 transition-all"
        aria-label="WhatsApp us"
      >
        <MessageCircle size={26} />
      </a>
      <a
        href="tel:+919876543210"
        className="w-14 h-14 rounded-full bg-ink text-parchment flex items-center justify-center shadow-xl shadow-ink/20 hover:-translate-y-1 transition-all"
        aria-label="Call us"
      >
        <Phone size={22} />
      </a>
    </div>
  );
}

import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../data/siteConfig';

export function FloatingWhatsApp() {
  const href = getWhatsAppUrl();

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with BN Creative"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-11 px-4 sm:px-5 rounded-full bg-[#1C1917] hover:bg-[#2F2A26] text-white text-sm font-semibold shadow-lg border border-white/10 transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap"
    >
      <MessageCircle
        aria-hidden="true"
        className="w-4 h-4 text-[#F28123] shrink-0"
      />
      <span>Chat on WhatsApp</span>
    </a>
  );
}

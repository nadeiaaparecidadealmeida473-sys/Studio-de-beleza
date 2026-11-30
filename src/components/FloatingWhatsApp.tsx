import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/studioConfig';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar horário pelo WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center justify-center gap-2.5 w-12 h-12 sm:w-auto sm:h-12 sm:px-5 rounded-full bg-[#2E2018] text-[#FCFBF8] border border-[#EAD3AA]/45 shadow-[0_8px_24px_rgba(46,32,24,0.22)] hover:bg-[#463226] hover:-translate-y-0.5 transition-all duration-200"
    >
      <MessageCircle className="w-5 h-5 text-[#EAD3AA]" />
      <span className="hidden sm:inline text-sm font-medium whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}

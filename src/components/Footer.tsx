import { Instagram, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, studioConfig } from '../config/studioConfig';

const quickLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Avaliações', href: '#avaliacoes' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Contato', href: '#contato' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#2E2018] text-[#EDE4D8]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#463226]">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a
              href="#inicio"
              className="font-serif text-3xl font-semibold text-[#FCFBF8] tracking-tight"
            >
              {studioConfig.brand.name}
            </a>
            <p className="mt-3 text-sm text-[#D6C7B7] leading-relaxed max-w-sm">
              {studioConfig.brand.tagline}
            </p>
            <p className="mt-4 text-xs text-[#EAD3AA] tabular-nums">
              {studioConfig.brand.rating}/5 · {studioConfig.brand.totalReviews} avaliações de clientes
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4">
            <h3 className="font-sans text-xs font-semibold text-[#EAD3AA] tracking-wide mb-4">
              Navegação
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#EDE4D8] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Direct Contact */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold text-[#EAD3AA] tracking-wide mb-4">
              Redes &amp; Atendimento
            </h3>
            <div className="flex flex-col space-y-3 text-sm">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-[#EDE4D8] hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#EAD3AA] shrink-0" />
                <span className="tabular-nums">WhatsApp · {studioConfig.contact.whatsappDisplay}</span>
              </a>
              <a
                href={studioConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-[#EDE4D8] hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#EAD3AA] shrink-0" />
                <span>{studioConfig.contact.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Subtle Credit */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#C8B7A6] text-center sm:text-left">
          <p>
            © {currentYear} {studioConfig.brand.name}. Todos os direitos reservados.
          </p>
          <p className="text-[#B8A491]">
            Desenvolvido por Vizustudio
          </p>
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { buildWhatsAppUrl, studioConfig } from '../config/studioConfig';

const navLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Contato', href: '#contato' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const whatsappUrl = buildWhatsAppUrl();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMobileNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#FCFBF8]/95 backdrop-blur-md border-[#E4D9CB] shadow-[0_2px_16px_rgba(46,32,24,0.04)]'
          : 'bg-[#FCFBF8]/90 backdrop-blur-xs border-[#EDE4D8]'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#inicio"
          className="font-serif text-[26px] sm:text-[28px] font-semibold tracking-tight text-[#2E2018] whitespace-nowrap shrink-0"
        >
          {studioConfig.brand.name}
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-8 text-[13px] font-medium tracking-wide text-[#614E43]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1.5 hover:text-[#2E2018] transition-colors duration-200 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1px] after:bg-[#C5A368] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-medium tracking-wide text-[#FCFBF8] bg-[#2E2018] hover:bg-[#463226] rounded-md transition-all duration-200 whitespace-nowrap shrink-0"
          >
            Agendar horário
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#2E2018] hover:bg-[#F4EDE3] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E4D9CB] bg-[#FCFBF8] px-5 py-5">
          <nav aria-label="Menu mobile" className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleMobileNavClick}
                className="px-3 py-3 text-base font-medium text-[#2E2018] hover:bg-[#F4EDE3] rounded-md transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 mt-2 border-t border-[#EDE4D8]">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleMobileNavClick}
                className="w-full inline-flex items-center justify-center py-3.5 px-5 text-sm font-medium text-[#FCFBF8] bg-[#2E2018] hover:bg-[#463226] rounded-md transition-colors"
              >
                Agendar horário
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

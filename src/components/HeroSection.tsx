import { ArrowRight, Star } from 'lucide-react';
import { buildWhatsAppUrl, studioConfig } from '../config/studioConfig';
import { StudioImage } from './StudioImage';

export function HeroSection() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section id="inicio" className="bg-[#FCFBF8] border-b border-[#E4D9CB]">
      {/* Full-Bleed Editorial Hero Showcase */}
      <div className="relative overflow-hidden bg-[#2E2018]">
        <div className="absolute inset-0">
          <StudioImage
            src={studioConfig.images.hero}
            alt="Cliente em momento de relaxamento e cuidado no ambiente iluminado do Studio de Beleza"
            title="Studio de Beleza"
            loading="eager"
            className="w-full h-full object-cover object-[70%_center] sm:object-center"
          />
          {/* Measured Contrast Scrim for Luxury Legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#21150F]/92 via-[#21150F]/70 to-[#21150F]/25 sm:from-[#21150F]/88 sm:via-[#21150F]/55 sm:to-[#21150F]/15"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#21150F]/65 via-transparent to-transparent sm:hidden"
          />
        </div>

        <div className="relative max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#E5C996] tracking-wide mb-4">
              {studioConfig.brand.category} · Atendimento com hora marcada
            </p>

            <h1 className="font-serif text-[clamp(2.35rem,5vw,4.25rem)] font-medium text-[#FCFBF8] leading-[1.06] tracking-tight text-balance">
              Realce sua beleza. Descubra sua{' '}
              <span className="italic font-normal text-[#EAD3AA]">melhor versão.</span>
            </h1>

            <p className="mt-5 sm:mt-6 text-base sm:text-lg text-[#F0E8DE] leading-relaxed max-w-xl">
              {studioConfig.brand.tagline}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium text-[#2E2018] bg-[#EAD3AA] hover:bg-[#F3E1BF] rounded-md transition-all duration-200 whitespace-nowrap shrink-0"
              >
                <span>Agende seu horário</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#servicos"
                className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-medium text-[#FCFBF8] bg-[#FCFBF8]/10 hover:bg-[#FCFBF8]/18 backdrop-blur-xs border border-[#FCFBF8]/35 rounded-md transition-all duration-200 whitespace-nowrap shrink-0"
              >
                Conheça nossos serviços
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Editorial Studio Signature Strip */}
      <div className="bg-[#FAF7F2]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-7 sm:py-9">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="lg:border-r lg:border-[#E4D9CB] lg:pr-6">
              <div className="flex items-center gap-1.5 text-[#2E2018]">
                <Star className="w-4 h-4 fill-[#C5A368] text-[#C5A368]" />
                <span className="font-serif text-2xl sm:text-[26px] font-semibold tabular-nums">
                  {studioConfig.brand.rating}/5
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#614E43] mt-1">
                Nota média de satisfação
              </p>
            </div>

            <div className="lg:border-r lg:border-[#E4D9CB] lg:pr-6">
              <p className="font-serif text-2xl sm:text-[26px] font-semibold text-[#2E2018] tabular-nums">
                {studioConfig.brand.totalReviews} avaliações
              </p>
              <p className="text-xs sm:text-sm text-[#614E43] mt-1">
                Opiniões reais de clientes
              </p>
            </div>

            <div className="lg:border-r lg:border-[#E4D9CB] lg:pr-6">
              <p className="font-serif text-2xl sm:text-[26px] font-semibold text-[#2E2018]">
                Hora marcada
              </p>
              <p className="text-xs sm:text-sm text-[#614E43] mt-1">
                Atendimento exclusivo e pontual
              </p>
            </div>

            <div>
              <p className="font-serif text-2xl sm:text-[26px] font-semibold text-[#2E2018]">
                Cuidado completo
              </p>
              <p className="text-xs sm:text-sm text-[#614E43] mt-1">
                Cabelos, maquiagem, face e unhas
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

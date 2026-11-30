import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { buildWhatsAppUrl, serviceCategories, servicesList } from '../config/studioConfig';
import { MotionReveal } from './MotionReveal';
import { StudioImage } from './StudioImage';

export function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState<string>('Todos');
  const whatsappUrl = buildWhatsAppUrl();

  const filteredServices =
    activeCategory === 'Todos'
      ? servicesList
      : servicesList.filter((item) => item.category === activeCategory);

  return (
    <section id="servicos" className="py-18 sm:py-24 lg:py-28 bg-[#FCFBF8] border-b border-[#E4D9CB]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#96743D] tracking-wide mb-2.5">
                Menu de Serviços
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#2E2018] leading-[1.12] text-balance">
                Cuidados completos pensados para o{' '}
                <span className="italic font-normal">seu momento</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#614E43] leading-relaxed">
                Cada procedimento é adaptado ao seu estilo e necessidades, utilizando técnicas atuais e cosméticos de alta performance.
              </p>
            </div>

            {/* Interactive Category Filter Controls */}
            <div
              role="tablist"
              aria-label="Filtrar serviços por categoria"
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F4EDE3] rounded-lg border border-[#E4D9CB] self-start lg:self-auto"
            >
              {serviceCategories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#2E2018] shadow-xs'
                        : 'text-[#614E43] hover:text-[#2E2018]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </MotionReveal>

        {/* Refined Luxury Service Cards Grid */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredServices.map((service, index) => {
            const serviceIndex = String(index + 1).padStart(2, '0');
            return (
              <MotionReveal key={service.id} delay={index * 0.05}>
                <article className="group h-full bg-white border border-[#E4D9CB] rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A368]/70 shadow-[0_6px_24px_rgba(46,32,24,0.03)]">
                  <div className="p-2.5 pb-0">
                    <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#F4EDE3]">
                      <StudioImage
                        src={service.image}
                        alt={service.imageAlt}
                        title={service.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                    <div>
                      {/* Clean Unboxed Metadata */}
                      <div className="flex items-center justify-between gap-4 text-xs text-[#614E43]">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-[#96743D]">
                            {service.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{service.duration}</span>
                        </div>
                        <span className="font-serif text-base font-medium text-[#C5A368] tabular-nums">
                          {serviceIndex}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-serif text-2xl sm:text-[26px] font-semibold text-[#2E2018] leading-snug">
                        {service.title}
                      </h3>

                      <p className="mt-2.5 text-sm text-[#614E43] leading-relaxed">
                        {service.description}
                      </p>

                      {/* Clean Hairline-Separated Rituals */}
                      <p className="mt-5 pt-4 border-t border-[#F4EDE3] text-xs text-[#614E43] tracking-wide">
                        {service.details.join('  ·  ')}
                      </p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-[#E4D9CB] flex items-center justify-between gap-4">
                      <span className="text-xs text-[#614E43]">
                        Atendimento personalizado
                      </span>

                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium text-[#FCFBF8] bg-[#2E2018] hover:bg-[#463226] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
                      >
                        <span>Agendar</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </a>
                    </div>
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

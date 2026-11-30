import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, servicesList, studioConfig } from '../config/studioConfig';
import { MotionReveal } from './MotionReveal';

export function BookingBannerSection() {
  const [quickService, setQuickService] = useState(servicesList[0].title);

  const directWhatsAppUrl = buildWhatsAppUrl();

  return (
    <section
      id="agendamento"
      className="py-20 sm:py-24 lg:py-28 bg-[#2E2018] text-[#FCFBF8] border-b border-[#463226]"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
        <MotionReveal>
          <p className="text-xs font-medium text-[#EAD3AA] tracking-wide mb-3">
            Agendamento Direto
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#FCFBF8] leading-[1.1] text-balance">
            Seu momento de cuidado{' '}
            <span className="italic font-normal text-[#EAD3AA]">começa aqui.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#DFD3C5] max-w-xl mx-auto leading-relaxed">
            Selecione o procedimento de seu interesse e converse diretamente com nossa equipe pelo WhatsApp para escolher o melhor horário.
          </p>

          <div className="mt-9 max-w-xl mx-auto bg-[#FCFBF8] border border-[#E4D9CB] rounded-xl p-3.5 sm:p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shadow-lg">
            <label htmlFor="quick-booking-service" className="sr-only">
              Escolha o serviço para agendamento
            </label>
            <select
              id="quick-booking-service"
              value={quickService}
              onChange={(e) => setQuickService(e.target.value)}
              className="flex-1 px-4 py-3 text-sm bg-[#FAF7F2] border border-[#E4D9CB] rounded-md text-[#2E2018] focus:border-[#C5A368]"
            >
              {servicesList.map((service) => (
                <option key={service.id} value={service.title}>
                  {service.title}
                </option>
              ))}
              <option value="Atendimento personalizado">
                Outro serviço ou avaliação
              </option>
            </select>

            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-[#2E2018] bg-[#EAD3AA] hover:bg-[#F3E1BF] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Agendar pelo WhatsApp</span>
            </a>
          </div>

          <p className="mt-5 text-xs text-[#CBBBA8] tabular-nums">
            Atendimento via WhatsApp: {studioConfig.contact.whatsappDisplay}
          </p>
        </MotionReveal>
      </div>
    </section>
  );
}

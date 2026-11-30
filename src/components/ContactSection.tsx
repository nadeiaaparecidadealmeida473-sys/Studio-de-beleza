import { Clock, ExternalLink, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, studioConfig } from '../config/studioConfig';
import { MotionReveal } from './MotionReveal';

export function ContactSection() {
  return (
    <section id="contato" className="py-18 sm:py-24 lg:py-28 bg-[#FAF7F2] border-b border-[#E4D9CB]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#96743D] tracking-wide mb-2.5">
              Contato &amp; Localização
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#2E2018] leading-[1.12] text-balance">
              Visite o Studio de Beleza ou fale com nossa equipe
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#614E43] leading-relaxed">
              Confira nossos canais de atendimento, endereço completo e horários de funcionamento.
            </p>
          </div>
        </MotionReveal>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Contact Details Card */}
          <MotionReveal className="lg:col-span-5">
            <div className="h-full bg-white border border-[#E4D9CB] rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-[0_6px_24px_rgba(46,32,24,0.03)]">
              <div className="space-y-6">
                {/* WhatsApp */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#F4EDE3] text-[#96743D] inline-flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#614E43]">WhatsApp</p>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-semibold text-[#2E2018] hover:text-[#96743D] transition-colors inline-flex items-center gap-1.5 mt-0.5 tabular-nums"
                    >
                      <span>{studioConfig.contact.whatsappDisplay}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </div>
                </div>

                {/* Instagram */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#F4EDE3] text-[#96743D] inline-flex items-center justify-center shrink-0">
                    <Instagram className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#614E43]">Instagram</p>
                    <a
                      href={studioConfig.contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-semibold text-[#2E2018] hover:text-[#96743D] transition-colors inline-flex items-center gap-1.5 mt-0.5"
                    >
                      <span>{studioConfig.contact.instagramHandle}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#F4EDE3] text-[#96743D] inline-flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#614E43]">Endereço</p>
                    <p className="text-base font-semibold text-[#2E2018] mt-0.5">
                      {studioConfig.contact.addressLine1}
                    </p>
                    <p className="text-sm text-[#614E43] mt-0.5">
                      {studioConfig.contact.addressLine2}
                    </p>
                  </div>
                </div>

                {/* Opening Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#F4EDE3] text-[#96743D] inline-flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-[#614E43] mb-1.5">
                      Horário de funcionamento
                    </p>
                    <dl className="space-y-1.5 text-sm">
                      {studioConfig.contact.openingHours.map((slot) => (
                        <div
                          key={slot.days}
                          className="flex items-center justify-between gap-3"
                        >
                          <dt className="text-[#614E43]">{slot.days}</dt>
                          <dd className="font-medium text-[#2E2018] tabular-nums text-right">
                            {slot.hours}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-[#EDE4D8]">
                <a
                  href={studioConfig.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#2E2018] bg-[#F4EDE3] hover:bg-[#E8DDD0] rounded-md transition-colors"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Abrir rotas no Google Maps</span>
                </a>
              </div>
            </div>
          </MotionReveal>

          {/* Right Map Embed */}
          <MotionReveal delay={0.08} className="lg:col-span-7">
            <div className="h-full p-2 rounded-2xl border border-[#E4D9CB] bg-white">
              <div className="h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[440px] rounded-xl overflow-hidden bg-[#F4EDE3]">
                <iframe
                  title="Localização do Studio de Beleza no mapa"
                  src={studioConfig.contact.googleMapsEmbedUrl}
                  loading="lazy"
                  className="w-full h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[440px] border-0 grayscale-[20%] contrast-[0.95]"
                />
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}

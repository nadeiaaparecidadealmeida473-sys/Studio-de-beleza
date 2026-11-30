import { studioConfig } from '../config/studioConfig';
import { MotionReveal } from './MotionReveal';
import { StudioImage } from './StudioImage';

export function AboutSection() {
  return (
    <section id="sobre" className="py-18 sm:py-24 lg:py-28 bg-[#FCFBF8] border-b border-[#E4D9CB]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Framed Interior Architecture Image */}
          <MotionReveal className="lg:col-span-6">
            <div className="h-full p-2 sm:p-2.5 rounded-2xl border border-[#E4D9CB] bg-white">
              <div className="h-full min-h-[280px] sm:min-h-[400px] rounded-xl overflow-hidden bg-[#F4EDE3]">
                <StudioImage
                  src={studioConfig.images.about}
                  alt="Interior acolhedor do Studio de Beleza com espelhos em arco dourado e poltronas claras"
                  title="Nosso Espaço"
                  className="w-full h-full lg:h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
            </div>
          </MotionReveal>

          {/* Editorial Story */}
          <MotionReveal delay={0.08} className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium text-[#96743D] tracking-wide mb-3">
              Sobre o Studio
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#2E2018] leading-[1.12] text-balance">
              Um refúgio de beleza, acolhimento e{' '}
              <span className="italic font-normal">cuidado pessoal</span>
            </h2>

            <p className="mt-6 text-base sm:text-lg text-[#2E2018] leading-relaxed">
              Mais do que beleza, oferecemos cuidado, dedicação e experiências que fazem você se sentir ainda mais confiante. Cada detalhe é pensado para proporcionar um atendimento especial e valorizar sua essência.
            </p>

            <p className="mt-4 text-sm sm:text-base text-[#614E43] leading-relaxed">
              No {studioConfig.brand.name}, unimos técnica apurada, cosméticos selecionados e uma atmosfera serena para transformar seu horário em uma pausa genuína de bem-estar — com escuta atenta, pontualidade e acabamentos naturais.
            </p>

            <div className="mt-8 pt-8 border-t border-[#E4D9CB] grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#2E2018]">
                  Atendimento sem pressa
                </h3>
                <p className="mt-1.5 text-sm text-[#614E43] leading-relaxed">
                  Agenda organizada para dedicar atenção exclusiva a cada cliente do início ao fim.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#2E2018]">
                  Estética natural e atemporal
                </h3>
                <p className="mt-1.5 text-sm text-[#614E43] leading-relaxed">
                  Realçamos seus traços com leveza, saúde capilar e sofisticação discreta.
                </p>
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}

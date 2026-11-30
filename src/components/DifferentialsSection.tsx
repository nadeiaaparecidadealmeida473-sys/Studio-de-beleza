import { differentialsList } from '../config/studioConfig';
import { MotionReveal } from './MotionReveal';

export function DifferentialsSection() {
  return (
    <section id="diferenciais" className="py-18 sm:py-24 lg:py-28 bg-[#FCFBF8] border-b border-[#E4D9CB]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left Sticky Editorial Intro */}
          <MotionReveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="text-xs font-medium text-[#96743D] tracking-wide mb-2.5">
                Nossos Diferenciais
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#2E2018] leading-[1.12] text-balance">
                Por que escolher o Studio de Beleza
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#614E43] leading-relaxed">
                Cada detalhe da experiência — da recepção ao acabamento final — reflete nosso compromisso em unir conforto, técnica e cuidado humano.
              </p>
            </div>
          </MotionReveal>

          {/* Right Editorial Numbered List */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-[#E4D9CB] border-t border-b border-[#E4D9CB]">
              {differentialsList.map((item, idx) => (
                <MotionReveal key={item.number} delay={idx * 0.05}>
                  <div className="py-6 sm:py-8 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-xl transition-colors duration-200 hover:bg-[#FAF7F2] grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline">
                    <div className="sm:col-span-2">
                      <span className="font-serif text-2xl sm:text-3xl font-medium text-[#96743D] tabular-nums">
                        {item.number}.
                      </span>
                    </div>
                    <div className="sm:col-span-10">
                      <h3 className="font-serif text-2xl font-semibold text-[#2E2018]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm sm:text-base text-[#614E43] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </MotionReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

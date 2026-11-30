import { Star } from 'lucide-react';
import { reviewsList, studioConfig } from '../config/studioConfig';
import { MotionReveal } from './MotionReveal';

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function ReviewsSection() {
  return (
    <section id="avaliacoes" className="py-18 sm:py-24 lg:py-28 bg-[#FAF7F2] border-b border-[#E4D9CB]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#E4D9CB]">
            <div className="max-w-xl">
              <p className="text-xs font-medium text-[#96743D] tracking-wide mb-2.5">
                Reputação e Confiança
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#2E2018] leading-[1.12] text-balance">
                A experiência de quem escolhe o Studio
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#614E43] leading-relaxed">
                O reconhecimento de nossas clientes reflete o cuidado constante com o atendimento, a técnica e o conforto em cada visita.
              </p>
            </div>

            {/* Highlighted Rating Showcase */}
            <div className="flex items-center gap-6 bg-white border border-[#E4D9CB] rounded-xl px-6 py-5 shrink-0 shadow-[0_6px_24px_rgba(46,32,24,0.03)]">
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-serif text-4xl sm:text-5xl font-semibold text-[#2E2018] tabular-nums leading-none">
                    {studioConfig.brand.rating}
                  </span>
                  <span className="text-sm font-medium text-[#614E43] tabular-nums">
                    / 5
                  </span>
                </div>
                <div
                  className="flex items-center gap-1 mt-2"
                  aria-label="Avaliação 4,9 de 5 estrelas"
                >
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className="w-4 h-4 fill-[#C5A368] text-[#C5A368]"
                    />
                  ))}
                </div>
              </div>

              <div className="h-12 w-[1px] bg-[#E4D9CB]" aria-hidden="true" />

              <div>
                <p className="font-serif text-2xl font-semibold text-[#2E2018] tabular-nums">
                  {studioConfig.brand.totalReviews} avaliações
                </p>
                <p className="text-xs text-[#614E43] mt-0.5">
                  Satisfação comprovada
                </p>
              </div>
            </div>
          </div>
        </MotionReveal>

        {/* Client Review Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviewsList.map((review, idx) => (
            <MotionReveal key={review.id} delay={idx * 0.06}>
              <article className="h-full bg-white border border-[#E4D9CB] rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C5A368]/60 shadow-[0_4px_20px_rgba(46,32,24,0.02)]">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className="flex items-center gap-1"
                      aria-label={`${review.rating} de 5 estrelas`}
                    >
                      {Array.from({ length: review.rating }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-3.5 h-3.5 fill-[#C5A368] text-[#C5A368]"
                        />
                      ))}
                    </div>
                    <span className="text-xs text-[#614E43]">{review.date}</span>
                  </div>

                  <div className="mt-5 relative">
                    <span
                      aria-hidden="true"
                      className="font-serif text-4xl leading-none text-[#C5A368]/60 select-none block mb-1"
                    >
                      “
                    </span>
                    <p className="text-sm sm:text-base text-[#2E2018] leading-relaxed">
                      {review.comment}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#F4EDE3] flex items-center gap-3.5">
                  <div
                    aria-hidden="true"
                    className="w-10 h-10 rounded-full bg-[#F4EDE3] border border-[#E4D9CB] flex items-center justify-center font-serif text-sm font-semibold text-[#2E2018] shrink-0"
                  >
                    {getInitials(review.author)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#2E2018] truncate">
                      {review.author}
                    </p>
                    <p className="text-xs text-[#614E43] truncate">
                      {review.service}
                    </p>
                  </div>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

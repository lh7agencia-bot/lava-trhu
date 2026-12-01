import {Star} from 'lucide-react';
import {TESTIMONIALS} from '../data/business';
import {RevealOnScroll} from './RevealOnScroll';

export function TestimonialsSection() {
  return (
    <section id="depoimentos" className="py-16 lg:py-24 bg-[#F6F6F6] text-[#222222]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-[#E63946] mb-2">
              Avaliações de quem passa por aqui
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#333333]"
              style={{textWrap: 'balance'}}
            >
              O que os motoristas dizem sobre o Lava Thru
            </h2>
            <p className="mt-3 text-base text-[#4A4A4A] leading-relaxed">
              Confiança construída com atendimento direto, agilidade e cuidado com cada veículo em
              Maringá.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((item, index) => (
            <RevealOnScroll key={item.id} delayMs={index * 90} className="h-full">
              <article className="h-full bg-white rounded-xl p-6 sm:p-8 border border-[#E2E2E2] flex flex-col justify-between">
                <div>
                  <div
                    className="flex items-center gap-1 mb-4"
                    aria-label={`Avaliação ${item.rating} de 5 estrelas`}
                  >
                    {Array.from({length: item.rating}).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-4 h-4 fill-[#E63946] text-[#E63946]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <p className="text-base text-[#333333] leading-relaxed">
                    “{item.text}”
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#EEEEEE] flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[#222222]">{item.name}</span>
                  <span className="text-xs text-[#4A4A4A]">{item.context}</span>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

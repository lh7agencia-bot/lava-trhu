import {SERVICES_LIST} from '../data/business';

export function ServicesSection() {
  return (
    <section id="servicos" className="py-16 lg:py-24 bg-[#F6F6F6] text-[#222222]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#E63946] mb-2">Como cuidamos do seu carro</p>
          <h2
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#333333]"
            style={{textWrap: 'balance'}}
          >
            Agilidade de lava rápido com padrão de detalhamento
          </h2>
          <p className="mt-3 text-base text-[#4A4A4A] leading-relaxed">
            Do enxágue externo ao cuidado interno, cada etapa no Lava Thru foi estruturada para
            entregar praticidade sem abrir mão do resultado final.
          </p>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {SERVICES_LIST.map((service, index) => {
            const spanClass =
              index === 0 || index === 3 ? 'md:col-span-7' : 'md:col-span-5';
            const isFeatured = Boolean(service.featured);

            return (
              <article
                key={service.number}
                className={`${spanClass} rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-colors duration-150 ${
                  isFeatured
                    ? 'bg-[#4A4A4A] text-white border border-[#4A4A4A]'
                    : 'bg-white text-[#222222] border border-[#E2E2E2]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span
                      className={`font-display text-3xl font-bold tabular-nums ${
                        isFeatured ? 'text-[#E63946]' : 'text-[#E63946]'
                      }`}
                    >
                      {service.number}.
                    </span>
                    <span
                      className={`text-xs font-medium ${
                        isFeatured ? 'text-white/75' : 'text-[#4A4A4A]'
                      }`}
                    >
                      {service.highlight}
                    </span>
                  </div>

                  <h3
                    className={`font-display text-2xl sm:text-3xl font-bold tracking-tight mb-3 ${
                      isFeatured ? 'text-white' : 'text-[#333333]'
                    }`}
                  >
                    {service.title}
                  </h3>

                  <p
                    className={`text-sm sm:text-base leading-relaxed ${
                      isFeatured ? 'text-white/85' : 'text-[#4A4A4A]'
                    }`}
                  >
                    {service.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

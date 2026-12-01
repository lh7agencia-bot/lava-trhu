import {ArrowRight, MapPin, Phone, Clock, ShieldCheck} from 'lucide-react';
import {BUSINESS_INFO, ESTABLISHMENT_PHOTOS, buildWhatsappUrl} from '../data/business';
import {ResilientImage} from './ResilientImage';

export function Hero() {
  const heroPhoto = ESTABLISHMENT_PHOTOS[0];

  return (
    <section id="inicio" className="bg-[#4A4A4A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Core Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-medium text-white/80 mb-4 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#E63946] shrink-0" aria-hidden="true" />
                <span>Av. Colombo, 2858 · Zona 07, Maringá - PR</span>
              </p>

              <h1
                className="font-display font-bold tracking-tight text-white leading-[1.02] mb-5"
                style={{
                  fontSize: 'clamp(2.625rem, 5vw, 4.25rem)',
                  textWrap: 'balance',
                }}
              >
                Carro impecável sempre
              </h1>

              <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-xl mb-8">
                No <strong className="text-white font-semibold">{BUSINESS_INFO.name}</strong>, você
                mantém seu veículo limpo, protegido e bem cuidado sem perder tempo. Atendimento
                prático e detalhado na principal avenida de Maringá.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={buildWhatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-white bg-[#E63946] hover:bg-[#C82835] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Falar no WhatsApp</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#galeria"
                  className="inline-flex items-center justify-center px-6 py-3.5 text-base font-medium text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Ver fotos do espaço
                </a>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/80">
              <span>{BUSINESS_INFO.niche} em Maringá</span>
              <span aria-hidden="true" className="text-[#E63946]">
                ·
              </span>
              <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
              <span aria-hidden="true" className="text-[#E63946]">
                ·
              </span>
              <span>CEP 87030-120</span>
            </div>
          </div>

          {/* Right Column: Dominant Real Photo */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[280px] sm:min-h-[360px] lg:min-h-full rounded-xl overflow-hidden border border-white/15 bg-[#333333]">
              <ResilientImage
                src={heroPhoto.src}
                alt={heroPhoto.alt}
                fallbackLabel={BUSINESS_INFO.name}
                className="w-full h-full object-cover lg:h-full"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5 sm:p-6">
                <p className="text-xs font-medium text-white/80">Estrutura real em Maringá</p>
                <p className="text-base sm:text-lg font-semibold text-white">
                  {heroPhoto.caption}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Factual Bar Below Hero Split */}
        <div className="mt-10 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-[#E63946] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-white">Atendimento Ágil</p>
              <p className="text-sm text-white/75">Fluxo pensado para encaixar na sua rotina.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#E63946] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-white">Cuidado Automotivo</p>
              <p className="text-sm text-white/75">Limpeza externa e interna com acabamento limpo.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#E63946] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-white">Av. Colombo, 2858</p>
              <p className="text-sm text-white/75">Zona 07, Maringá - PR, 87030-120.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="w-5 h-5 text-[#E63946] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-white tabular-nums">
                {BUSINESS_INFO.phoneDisplay}
              </p>
              <p className="text-sm text-white/75">Atendimento direto via telefone e WhatsApp.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import {useState} from 'react';
import {ChevronDown} from 'lucide-react';
import {FAQ_ITEMS} from '../data/business';
import {RevealOnScroll} from './RevealOnScroll';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-16 lg:py-24 bg-white text-[#222222] border-t border-[#E5E5E5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="mb-10">
            <p className="text-sm font-semibold text-[#E63946] mb-2">Dúvidas frequentes</p>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#333333]"
              style={{textWrap: 'balance'}}
            >
              Perguntas sobre o atendimento
            </h2>
            <p className="mt-3 text-base text-[#4A4A4A]">
              Respostas rápidas sobre como funciona a lavagem no Lava Thru na Zona 07 de Maringá.
            </p>
          </div>
        </RevealOnScroll>

        <div className="divide-y divide-[#E5E5E5] border-y border-[#E5E5E5]">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-button`;

            return (
              <RevealOnScroll key={item.id} delayMs={index * 60}>
                <div>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63946] cursor-pointer group"
                    >
                      <span className="text-base sm:text-lg font-semibold text-[#222222] group-hover:text-[#E63946] transition-colors">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#4A4A4A] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#E63946]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="pb-5 pr-8 text-sm sm:text-base text-[#4A4A4A] leading-relaxed"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}

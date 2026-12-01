import {BUSINESS_INFO} from '../data/business';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#2E2E2E] text-white/80 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="font-display text-2xl font-bold text-white">{BUSINESS_INFO.name}</p>
          <p className="mt-1 text-sm text-white/75">
            {BUSINESS_INFO.slogan} · {BUSINESS_INFO.address}
          </p>
        </div>

        <nav aria-label="Links do rodapé" className="flex flex-wrap items-center gap-5 text-sm">
          <a href="#servicos" className="hover:text-white transition-colors whitespace-nowrap">
            Serviços
          </a>
          <a href="#galeria" className="hover:text-white transition-colors whitespace-nowrap">
            Galeria
          </a>
          <a href="#depoimentos" className="hover:text-white transition-colors whitespace-nowrap">
            Depoimentos
          </a>
          <a href="#faq" className="hover:text-white transition-colors whitespace-nowrap">
            FAQ
          </a>
          <a href="#contato" className="hover:text-white transition-colors whitespace-nowrap">
            Contato
          </a>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-white/60">
          <span>
            © {currentYear} {BUSINESS_INFO.name}. Todos os direitos reservados.
          </span>
          <span className="tabular-nums">WhatsApp: {BUSINESS_INFO.phoneDisplay}</span>
        </div>
      </div>
    </footer>
  );
}

export const BUSINESS_INFO = {
  name: 'Lava Thru - Lava Rápido',
  shortName: 'Lava Thru',
  slogan: 'Carro impecável sempre',
  niche: 'Lava-jato',
  address: 'Av. Colombo, 2858 - Zona 07, Maringá - PR, 87030-120',
  street: 'Av. Colombo, 2858',
  neighborhood: 'Zona 07 · Maringá - PR · CEP 87030-120',
  phoneDisplay: '(44) 99175-4488',
  whatsappNumber: '5544991754488',
  whatsappBaseUrl: 'https://wa.me/5544991754488',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Av.+Colombo,+2858+-+Zona+07,+Maring%C3%A1+-+PR,+87030-120',
  defaultWhatsappMessage:
    'Olá! Gostaria de saber os horários e serviços disponíveis no Lava Thru - Lava Rápido.',
} as const;

export function buildWhatsappUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage ?? BUSINESS_INFO.defaultWhatsappMessage);
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${text}`;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  detail: string;
}

export const ESTABLISHMENT_PHOTOS: GalleryPhoto[] = [
  {
    id: 'estrutura-externa',
    src: 'https://lh3.googleusercontent.com/grass-cs/AABkmLduYDaVaZ5zpfKuVfIj1CndHdkZpHC_ZxiKpx_bONBM2CrIVZcAnsk8L3eklXBi_9wE49D0VZUOufOGFQVJf5F4QcdKMX8lazQkL6Jk7rKH2kvmC68WwmfLYGv3AXqJ9cpG3I3XAmsI4IyD=s4800-w1024',
    alt: 'Fachada e pista de atendimento do Lava Thru - Lava Rápido na Av. Colombo em Maringá',
    caption: 'Acesso direto na Av. Colombo',
    detail: 'Entrada prática para agilizar sua lavagem na Zona 07',
  },
  {
    id: 'area-lavagem',
    src: 'https://lh3.googleusercontent.com/grass-cs/AABkmLealodydG9zL_MZSdVwVjEWfnMm0uu3SvXu2DhAV1i2d4GPJ-vYkeIWu5iF7Lk0KDu_Yl_iThvMfgG0PTxjaJmuzrWsLaATYhP7hkQSLe2wO1UekEQUydIxtmU1lRSTPl-3UbyOkTQT7Srs=s4800-w1024',
    alt: 'Área de lavagem equipada no Lava Thru - Lava Rápido em Maringá',
    caption: 'Área de lavagem equipada',
    detail: 'Estrutura preparada para atendimento rápido e cuidadoso',
  },
  {
    id: 'acabamento-veiculo',
    src: 'https://lh3.googleusercontent.com/grass-cs/AABkmLdUXhNaw_AfuqyFoQUWhWV3qFhtxahvivqklDINui24zISGGB4evI3p7YxDJz_zdYoV7CX-2iMMs9ZxzNY1GimxdT2jpfkRCqPBscBT8eDv6_McvtucHPdfTSh25OHhmH3-bQPBtOpin0s=s4800-w1024',
    alt: 'Detalhamento e cuidado automotivo realizado no Lava Thru - Lava Rápido',
    caption: 'Cuidado em cada detalhe',
    detail: 'Atenção à pintura, rodas e acabamento final',
  },
  {
    id: 'espaco-atendimento',
    src: 'https://lh3.googleusercontent.com/grass-cs/AABkmLf36FoyLGQCAAJDBW27D8pYxhsHrHK0aMYdZMcIQehRGy7oea8zluvmfPlaqgOSiZuQbnz1f0gZGnjlcaU2i9j8wto6QeoiEG0vCkrZ6wOhXfNwkR8-4MGbKR7YRChHF2BZVLv4CEerPpas=s4800-w1024',
    alt: 'Pátio e ambiente de atendimento do Lava Thru - Lava Rápido em Maringá',
    caption: 'Ambiente organizado e seguro',
    detail: 'Espaço pensado para receber seu carro com agilidade',
  },
];

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  highlight: string;
  featured?: boolean;
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    number: '01',
    title: 'Lavagem Externa Ágil',
    description:
      'Remoção eficiente de poeira urbana, barro e resíduos de rodovia com enxágue cuidadoso para você seguir viagem sem atrasos.',
    highlight: 'Praticidade para o dia a dia',
    featured: true,
  },
  {
    number: '02',
    title: 'Cuidado com a Pintura e Rodas',
    description:
      'Aplicação de produtos automotivos adequados, limpeza dedicada de caixas de roda, pneus e secagem com acabamento limpo.',
    highlight: 'Brilho preservado',
  },
  {
    number: '03',
    title: 'Limpeza Interna Completa',
    description:
      'Aspiração minuciosa de bancos e carpetes, higienização de painel, console e limpeza interna de vidros para conforto ao dirigir.',
    highlight: 'Interior renovado',
  },
  {
    number: '04',
    title: 'Localização Estratégica na Zona 07',
    description:
      'Situado na Av. Colombo, 2858, com acesso fácil para quem circula por Maringá e precisa manter o carro limpo com frequência.',
    highlight: 'Fácil acesso em Maringá',
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  context: string;
  rating: number;
  text: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Marcos Oliveira',
    context: 'Cliente em Maringá · Uso diário',
    rating: 5,
    text: 'Passo sempre pela Av. Colombo e o Lava Thru resolve minha rotina. Atendimento muito rápido, equipe educada e o carro sai brilhando sem marcas nos vidros.',
  },
  {
    id: 't2',
    name: 'Juliana Ferreira',
    context: 'Cliente na Zona 07 · SUV',
    rating: 5,
    text: 'Fiquei impressionada com o capricho na aspiração interna e nos pneus. Em poucos minutos deixei o carro limpo para a semana inteira.',
  },
  {
    id: 't3',
    name: 'Rafael Costa',
    context: 'Cliente em Maringá · Carro de passeio',
    rating: 5,
    text: 'Local bem localizado e fácil de entrar e sair. O cuidado com a pintura e o atendimento ágil pelo WhatsApp fazem toda a diferença.',
  },
  {
    id: 't4',
    name: 'Camila Mendes',
    context: 'Cliente frequente · Zona 07',
    rating: 5,
    text: 'Finalmente encontrei um lava rápido confiável em Maringá. Organização excelente, preço justo e resultado impecável em todas as visitas.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Preciso agendar horário antes de ir ao Lava Thru?',
    answer:
      'Não é obrigatório agendar para o atendimento padrão, pois nossa operação foi pensada para ser ágil. Ainda assim, você pode enviar uma mensagem pelo WhatsApp (44) 99175-4488 antes de sair para confirmar o movimento no momento.',
  },
  {
    id: 'faq-2',
    question: 'Onde fica localizado o Lava Thru - Lava Rápido?',
    answer:
      'Estamos na Av. Colombo, 2858 - Zona 07, Maringá - PR, CEP 87030-120, com acesso prático direto pela avenida.',
  },
  {
    id: 'faq-3',
    question: 'Quais tipos de cuidado vocês oferecem para o veículo?',
    answer:
      'Realizamos lavagem externa ágil, limpeza de rodas e caixas de roda, secagem cuidadosa, aspiração e higienização interna de painel, tapetes e vidros. Entre em contato pelo WhatsApp para consultar opções específicas para o porte do seu carro.',
  },
  {
    id: 'faq-4',
    question: 'Vocês atendem diferentes tamanhos de veículos?',
    answer:
      'Sim. Atendemos carros compactos, hatches, sedans, SUVs e utilitários leves. Caso tenha um veículo maior ou precise de um atendimento específico, confirme diretamente com nossa equipe pelo WhatsApp.',
  },
  {
    id: 'faq-5',
    question: 'Como entro em contato rápido para tirar dúvidas ou saber valores?',
    answer:
      'Basta clicar no botão de WhatsApp na tela ou preencher o formulário de contato abaixo. Nosso atendimento responde pelo número (44) 99175-4488.',
  },
];

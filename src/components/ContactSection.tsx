import {useState, type FormEvent} from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {BUSINESS_INFO, buildWhatsappUrl} from '../data/business';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SubmissionChannel = 'whatsapp' | 'email';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedChannel, setSubmittedChannel] =
    useState<SubmissionChannel | null>(null);
  const [copiedAddress, setCopiedAddress] = useState(false);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Informe seu nome.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Informe um e-mail válido.';
    }
    if (message.trim().length < 5) {
      nextErrors.message = 'Escreva sua mensagem para o atendimento.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const getFormattedMessage = () =>
    `Olá, equipe do ${BUSINESS_INFO.name}!\n\nNome: ${name.trim()}\nE-mail: ${email.trim()}\nMensagem: ${message.trim()}`;

  const getWhatsappHref = () => buildWhatsappUrl(getFormattedMessage());

  const getMailtoHref = () => {
    const subject = encodeURIComponent(`Contato - ${BUSINESS_INFO.name}`);
    const body = encodeURIComponent(getFormattedMessage());
    return `mailto:?subject=${subject}&body=${body}`;
  };

  const triggerExternalLink = (href: string, openInNewTab: boolean) => {
    const link = document.createElement('a');
    link.href = href;
    if (openInNewTab) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>,
    channel: SubmissionChannel
  ) => {
    event.preventDefault();
    if (!validate()) return;

    setSubmittedChannel(channel);
    if (channel === 'whatsapp') {
      triggerExternalLink(getWhatsappHref(), true);
    } else {
      triggerExternalLink(getMailtoHref(), false);
    }
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.address);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2500);
    } catch {
      setCopiedAddress(false);
    }
  };

  const handleReset = () => {
    setSubmittedChannel(null);
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
  };

  return (
    <section id="contato" className="py-16 lg:py-24 bg-[#F6F6F6] text-[#222222]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#E63946] mb-2">
            Contato e localização
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#333333]"
            style={{textWrap: 'balance'}}
          >
            Fale com o Lava Thru em Maringá
          </h2>
          <p className="mt-3 text-base text-[#4A4A4A] leading-relaxed">
            Envie sua mensagem diretamente pelo WhatsApp ou por e-mail, ou venha direto até a
            nossa unidade na Zona 07.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-xl p-6 sm:p-8 border border-[#E2E2E2]">
            {submittedChannel ? (
              <div className="h-full flex flex-col justify-between py-2">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#E63946]/10 text-[#E63946] flex items-center justify-center mb-5">
                    <Check className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#333333] mb-3">
                    Mensagem preparada com sucesso
                  </h3>
                  <p className="text-base text-[#4A4A4A] leading-relaxed mb-6">
                    {submittedChannel === 'whatsapp'
                      ? 'Se a janela do WhatsApp não abriu automaticamente, clique no botão abaixo para concluir o envio com seus dados preenchidos.'
                      : 'Se o seu aplicativo de e-mail não abriu automaticamente, use uma das opções abaixo para concluir o envio.'}
                  </p>

                  <div className="p-4 rounded-lg bg-[#F6F6F6] border border-[#E5E5E5] text-sm text-[#333333] space-y-1 mb-6">
                    <p>
                      <span className="font-semibold">Nome:</span> {name}
                    </p>
                    <p>
                      <span className="font-semibold">E-mail:</span> {email}
                    </p>
                    <p>
                      <span className="font-semibold">Mensagem:</span> {message}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={getWhatsappHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#E63946] hover:bg-[#C82835] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Abrir no WhatsApp</span>
                  </a>

                  <a
                    href={getMailtoHref()}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#333333] bg-[#F0F0F0] hover:bg-[#E4E4E4] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Abrir no E-mail</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-3 text-sm font-medium text-[#4A4A4A] hover:text-[#222222] underline underline-offset-4 cursor-pointer"
                  >
                    Enviar nova mensagem
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => handleSubmit(e, 'whatsapp')}
                noValidate
                className="space-y-5"
              >
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-[#333333] mb-1.5"
                  >
                    Nome
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({...prev, name: undefined}));
                    }}
                    placeholder="Seu nome completo"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full px-4 py-3 text-base rounded-lg border bg-[#FAFAFA] text-[#222222] placeholder:text-[#777777] focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:border-transparent transition-colors ${
                      errors.name ? 'border-[#E63946]' : 'border-[#D4D4D4]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-medium text-[#C82835]" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold text-[#333333] mb-1.5"
                  >
                    E-mail
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({...prev, email: undefined}));
                    }}
                    placeholder="voce@exemplo.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full px-4 py-3 text-base rounded-lg border bg-[#FAFAFA] text-[#222222] placeholder:text-[#777777] focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:border-transparent transition-colors ${
                      errors.email ? 'border-[#E63946]' : 'border-[#D4D4D4]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-[#C82835]" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-[#333333] mb-1.5"
                  >
                    Mensagem
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) {
                        setErrors((prev) => ({...prev, message: undefined}));
                      }
                    }}
                    placeholder="Escreva sua dúvida sobre lavagem, horário ou atendimento..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full px-4 py-3 text-base rounded-lg border bg-[#FAFAFA] text-[#222222] placeholder:text-[#777777] focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:border-transparent transition-colors resize-y ${
                      errors.message ? 'border-[#E63946]' : 'border-[#D4D4D4]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-[#C82835]" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#E63946] hover:bg-[#C82835] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63946] cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Enviar via WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      const form = e.currentTarget.form;
                      if (form) {
                        handleSubmit(
                          {
                            preventDefault: () => {},
                          } as FormEvent<HTMLFormElement>,
                          'email'
                        );
                      }
                    }}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-[#333333] bg-[#EFEFEF] hover:bg-[#E2E2E2] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A4A4A] cursor-pointer"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Enviar por E-mail</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Address & Direct Contact Card */}
          <div className="lg:col-span-5 bg-[#4A4A4A] text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#E63946] mb-2">
                Unidade Maringá
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-6">
                {BUSINESS_INFO.name}
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#E63946] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-white/70 mb-1">Endereço</p>
                    <p className="text-base font-medium text-white leading-snug">
                      {BUSINESS_INFO.address}
                    </p>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-white/80 hover:text-white transition-colors cursor-pointer"
                    >
                      {copiedAddress ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#E63946]" aria-hidden="true" />
                          <span>Endereço copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copiar endereço</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#E63946] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-white/70 mb-1">
                      Telefone e WhatsApp
                    </p>
                    <a
                      href={`tel:+5544991754488`}
                      className="text-lg font-semibold text-white hover:text-[#E63946] transition-colors tabular-nums"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row gap-3">
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/15 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>Ver no Google Maps</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={buildWhatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#E63946] hover:bg-[#C82835] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chamar agora</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

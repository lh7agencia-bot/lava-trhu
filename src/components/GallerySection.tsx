import {useCallback, useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight, Expand, X} from 'lucide-react';
import {ESTABLISHMENT_PHOTOS} from '../data/business';
import {ResilientImage} from './ResilientImage';
import {RevealOnScroll} from './RevealOnScroll';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const totalPhotos = ESTABLISHMENT_PHOTOS.length;

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrevious = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + totalPhotos) % totalPhotos
    );
  }, [totalPhotos]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % totalPhotos));
  }, [totalPhotos]);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        showPrevious();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrevious, showNext]);

  const activePhoto =
    activeIndex !== null ? ESTABLISHMENT_PHOTOS[activeIndex] : null;

  return (
    <section id="galeria" className="py-16 lg:py-24 bg-white text-[#222222] border-y border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#E63946] mb-2">
                Nossa estrutura em Maringá
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#333333]"
                style={{textWrap: 'balance'}}
              >
                Galeria de fotos do Lava Thru
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#4A4A4A] max-w-md">
              Conheça de perto o nosso espaço na Av. Colombo, 2858. Clique em qualquer imagem
              para ampliar.
            </p>
          </div>
        </RevealOnScroll>

        {/* Responsive Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ESTABLISHMENT_PHOTOS.map((photo, index) => (
            <RevealOnScroll key={photo.id} delayMs={index * 80} className="h-full">
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="group relative w-full h-full text-left rounded-xl overflow-hidden border border-[#E2E2E2] bg-[#2E2E2E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63946] cursor-pointer"
                aria-label={`Ampliar foto: ${photo.caption}`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <ResilientImage
                    src={photo.src}
                    alt={photo.alt}
                    fallbackLabel={photo.caption}
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-black/60 text-white flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:bg-[#E63946] transition-colors duration-150">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </div>

                <div className="p-4 bg-white border-t border-[#E5E5E5]">
                  <h3 className="font-display text-xl font-bold text-[#333333] leading-snug">
                    {photo.caption}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#4A4A4A]">
                    {photo.detail}
                  </p>
                </div>
              </button>
            </RevealOnScroll>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização ampliada: ${activePhoto.caption}`}
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-5xl bg-[#242424] rounded-xl overflow-hidden border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-b border-white/10 text-white">
              <div className="min-w-0">
                <p className="text-sm sm:text-base font-semibold truncate">
                  {activePhoto.caption}
                </p>
                <p className="text-xs text-white/70 truncate">{activePhoto.detail}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs font-medium text-white/75 tabular-nums">
                  {activeIndex + 1} / {totalPhotos}
                </span>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Fechar visualização"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/10 hover:bg-[#E63946] text-white transition-colors focus-visible:outline-2 focus-visible:outline-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Main Image Container */}
            <div className="relative bg-black flex items-center justify-center max-h-[75vh]">
              <ResilientImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                fallbackLabel={activePhoto.caption}
                className="w-full max-h-[75vh] object-contain"
              />

              <button
                type="button"
                onClick={showPrevious}
                aria-label="Foto anterior"
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-black/70 hover:bg-[#E63946] text-white flex items-center justify-center border border-white/15 transition-colors focus-visible:outline-2 focus-visible:outline-white cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Próxima foto"
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-black/70 hover:bg-[#E63946] text-white flex items-center justify-center border border-white/15 transition-colors focus-visible:outline-2 focus-visible:outline-white cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

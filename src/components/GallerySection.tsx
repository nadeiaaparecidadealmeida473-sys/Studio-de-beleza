import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { buildWhatsAppUrl, galleryItems, type GalleryItem } from '../config/studioConfig';
import { MotionReveal } from './MotionReveal';
import { StudioImage } from './StudioImage';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const whatsappUrl = buildWhatsAppUrl();

  const selectedItem: GalleryItem | null =
    selectedIndex !== null ? galleryItems[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % galleryItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + galleryItems.length) % galleryItems.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex]);

  return (
    <section id="galeria" className="py-18 sm:py-24 lg:py-28 bg-[#FAF7F2] border-b border-[#E4D9CB]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#96743D] tracking-wide mb-2.5">
                Galeria Editorial
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#2E2018] leading-[1.12] text-balance">
                Estética, leveza e detalhes do{' '}
                <span className="italic font-normal">nosso ateliê</span>
              </h2>
            </div>
            <p className="text-sm text-[#614E43] max-w-sm leading-relaxed">
              Clique em qualquer fotografia para ampliar os detalhes do nosso espaço e produções.
            </p>
          </div>
        </MotionReveal>

        {/* Magazine-Inspired Asymmetric Editorial Grid */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
          {galleryItems.map((item, idx) => {
            const isMiddleTriptych = idx >= 2 && idx <= 4;
            const aspectRatio = isMiddleTriptych
              ? 'aspect-[4/3] lg:aspect-[3/4]'
              : item.aspectClass;

            return (
              <MotionReveal
                key={item.id}
                delay={idx * 0.04}
                className={item.layoutClass}
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className="group relative w-full h-full text-left rounded-2xl overflow-hidden border border-[#E4D9CB] bg-[#F4EDE3] block cursor-pointer focus-visible:ring-2 focus-visible:ring-[#C5A368]"
                >
                  <div className={`${aspectRatio} w-full h-full overflow-hidden`}>
                    <StudioImage
                      src={item.image}
                      alt={item.imageAlt}
                      title={item.title}
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>

                  {/* Measured Contrast Editorial Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#21150F]/85 via-[#21150F]/20 to-transparent flex flex-col justify-end p-5 sm:p-6">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <span className="text-xs text-[#EAD3AA] font-medium tracking-wide">
                          {item.category}
                        </span>
                        <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#FCFBF8] leading-snug mt-0.5">
                          {item.title}
                        </h3>
                      </div>
                      <span
                        aria-hidden="true"
                        className="w-9 h-9 rounded-md bg-[#FCFBF8]/15 backdrop-blur-xs text-[#FCFBF8] inline-flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity shrink-0"
                      >
                        <Expand className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </button>
              </MotionReveal>
            );
          })}
        </div>
      </div>

      {/* Editorial Lightbox Modal */}
      {selectedItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-50 bg-[#21150F]/90 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#FCFBF8] rounded-2xl overflow-hidden border border-[#E4D9CB] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Fechar imagem"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-md bg-[#FCFBF8]/92 text-[#2E2018] hover:bg-white inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[16/10] w-full bg-[#F4EDE3]">
              <StudioImage
                src={selectedItem.image}
                alt={selectedItem.imageAlt}
                title={selectedItem.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E4D9CB]">
              <div>
                <p className="text-xs font-medium text-[#96743D]">
                  {selectedItem.category} · {selectedIndex + 1} / {galleryItems.length}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#2E2018] mt-0.5">
                  {selectedItem.title}
                </h3>
                <p className="text-sm text-[#614E43] mt-1">{selectedItem.caption}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#FCFBF8] bg-[#2E2018] hover:bg-[#463226] rounded-md transition-colors mr-1"
                >
                  <span>Agendar</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + galleryItems.length) %
                        galleryItems.length
                    )
                  }
                  aria-label="Foto anterior"
                  className="w-10 h-10 rounded-md border border-[#E4D9CB] bg-white text-[#2E2018] hover:bg-[#F4EDE3] inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex + 1) % galleryItems.length)
                  }
                  aria-label="Próxima foto"
                  className="w-10 h-10 rounded-md border border-[#E4D9CB] bg-white text-[#2E2018] hover:bg-[#F4EDE3] inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

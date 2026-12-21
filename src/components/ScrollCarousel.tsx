import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { RoomPhoto } from '../data/pousada';

interface ScrollCarouselProps {
  photos: RoomPhoto[];
  onSelectPhoto: (id: string) => void;
  aspectClass?: string;
  cardWidthClass?: string;
  ariaLabel: string;
  showCaption?: boolean;
  allowPortraitFit?: boolean;
}

export function ScrollCarousel({
  photos,
  onSelectPhoto,
  aspectClass = 'aspect-[16/9]',
  cardWidthClass = 'w-[78vw] sm:w-[46%] lg:w-[calc((100%-42px)/4)]',
  ariaLabel,
  showCaption = false,
  allowPortraitFit = false,
}: ScrollCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [visibleIndex, setVisibleIndex] = useState(1);

  const updateScrollState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const current = el.scrollLeft;
    setCanPrev(current > 4);
    setCanNext(current < maxScroll - 4);
    setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, current / maxScroll)) : 1);

    const card = el.firstElementChild as HTMLElement | null;
    if (card) {
      const approxStep = card.offsetWidth + 14;
      const idx = Math.round(current / approxStep) + 1;
      setVisibleIndex(Math.min(photos.length, Math.max(1, idx)));
    }
  }, [photos.length]);

  useEffect(() => {
    updateScrollState();
    const el = scrollerRef.current;
    if (!el) return;
    const handleResize = () => updateScrollState();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [updateScrollState]);

  const scrollByStep = (direction: 'prev' | 'next') => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = Math.max(260, el.clientWidth * 0.78);
    el.scrollBy({
      left: direction === 'next' ? amount : -amount,
      behavior: 'smooth',
    });
  };

  return (
    <div className="relative" role="region" aria-label={ariaLabel}>
      {/* Left Arrow Button */}
      <button
        type="button"
        onClick={() => scrollByStep('prev')}
        disabled={!canPrev}
        aria-label="Fotos anteriores"
        className={`hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-white/95 border border-[#07405C]/15 text-[#07405C] shadow-[0_6px_20px_rgba(6,52,78,0.16)] absolute -left-3 lg:-left-5 top-[44%] -translate-y-1/2 z-20 transition-all duration-150 ${
          canPrev
            ? 'hover:bg-[#07405C] hover:text-white cursor-pointer opacity-100'
            : 'opacity-35 cursor-not-allowed'
        }`}
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Right Arrow Button */}
      <button
        type="button"
        onClick={() => scrollByStep('next')}
        disabled={!canNext}
        aria-label="Próximas fotos"
        className={`hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-white/95 border border-[#07405C]/15 text-[#07405C] shadow-[0_6px_20px_rgba(6,52,78,0.16)] absolute -right-3 lg:-right-5 top-[44%] -translate-y-1/2 z-20 transition-all duration-150 ${
          canNext
            ? 'hover:bg-[#07405C] hover:text-white cursor-pointer opacity-100'
            : 'opacity-35 cursor-not-allowed'
        }`}
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Horizontal Scroll Track */}
      <div
        ref={scrollerRef}
        onScroll={updateScrollState}
        className="flex gap-3 sm:gap-3.5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 pt-1 px-0.5 carousel-scrollbar-hide"
      >
        {photos.map((photo) => {
          const isPortraitFit = allowPortraitFit && photo.orientation === 'portrait';
          return (
            <button
              key={photo.id}
              type="button"
              onClick={() => onSelectPhoto(photo.id)}
              className={`group relative shrink-0 snap-start ${cardWidthClass} ${aspectClass} overflow-hidden rounded-[12px] shadow-[0_4px_14px_rgba(6,52,78,0.09)] bg-[#DCE6EC] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#057FB3]`}
              aria-label={`Ampliar foto: ${photo.title}`}
            >
              {isPortraitFit && (
                <img
                  src={photo.src}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover scale-110 blur-md opacity-70 pointer-events-none"
                />
              )}
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className={`relative z-10 w-full h-full ${
                  isPortraitFit ? 'object-contain' : 'object-cover object-center'
                } transition-transform duration-300 group-hover:scale-[1.04]`}
              />
              {showCaption ? (
                <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#053149]/85 via-[#053149]/35 to-transparent px-3 py-2 text-left">
                  <span className="text-white text-[12px] sm:text-[12.5px] font-semibold leading-tight block truncate drop-shadow-sm">
                    {photo.title}
                  </span>
                </div>
              ) : (
                <div
                  className="absolute inset-0 z-20 bg-gradient-to-t from-[#053149]/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end p-3 text-left"
                  aria-hidden="true"
                >
                  <span className="text-white text-[12.5px] font-semibold leading-tight drop-shadow-sm">
                    {photo.title}
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Subtle Scroll Controls & Progress Line (matches gold & navy aesthetic) */}
      <div className="mt-3 flex items-center justify-between gap-4">
        <div className="flex-1 h-[3px] rounded-full bg-[#E3DCCD] overflow-hidden max-w-[320px]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#07405C] to-[#1289BD] transition-all duration-150"
            style={{
              width: `${Math.max(18, Math.min(100, scrollProgress * 100 || 22))}%`,
            }}
          />
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-[12.5px] font-medium text-[#476778] tabular-nums">
            {visibleIndex} / {photos.length} fotos · arraste para ver mais
          </span>
          <div className="flex sm:hidden items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollByStep('prev')}
              disabled={!canPrev}
              aria-label="Anterior"
              className="w-8 h-8 rounded-full border border-[#07405C]/25 bg-white text-[#07405C] flex items-center justify-center disabled:opacity-35"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByStep('next')}
              disabled={!canNext}
              aria-label="Próxima"
              className="w-8 h-8 rounded-full border border-[#07405C]/25 bg-white text-[#07405C] flex items-center justify-center disabled:opacity-35"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

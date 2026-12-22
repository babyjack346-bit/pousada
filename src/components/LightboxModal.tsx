import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { RoomPhoto } from '../data/pousada';

interface LightboxModalProps {
  photos: RoomPhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  photos,
  currentIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  useEffect(() => {
    if (currentIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((currentIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft')
        onChangeIndex((currentIndex - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [currentIndex, onClose, onChangeIndex, photos.length]);

  if (currentIndex === null) return null;
  const photo = photos[currentIndex];
  const isVideo = photo.kind === 'video';
  const isPortrait = photo.orientation === 'portrait';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#021E2E]/90 backdrop-blur-sm p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      onClick={onClose}
    >
      <div
        className={`relative ${
          isPortrait ? 'max-w-[520px]' : 'max-w-[920px]'
        } w-full bg-[#FAF8F4] rounded-2xl overflow-hidden shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-[#06405D]/85 hover:bg-[#06405D] text-white flex items-center justify-center transition-colors cursor-pointer"
          aria-label={isVideo ? 'Fechar vídeo' : 'Fechar foto'}
        >
          <X className="w-5 h-5" />
        </button>

        <div
          className={`relative bg-[#072638] flex items-center justify-center ${
            isPortrait ? 'h-[68vh] max-h-[680px]' : 'aspect-[16/10]'
          }`}
        >
          {isVideo ? (
            <video
              key={photo.id}
              src={photo.src}
              poster={photo.poster}
              controls
              autoPlay
              loop
              playsInline
              className="w-full h-full object-contain"
              aria-label={photo.alt}
            />
          ) : (
            <img
              src={photo.src}
              alt={photo.alt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          )}

          <button
            type="button"
            onClick={() => onChangeIndex((currentIndex - 1 + photos.length) % photos.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/85 hover:bg-white text-[#06405D] flex items-center justify-center shadow-md transition-colors cursor-pointer"
            aria-label="Mídia anterior"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => onChangeIndex((currentIndex + 1) % photos.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/85 hover:bg-white text-[#06405D] flex items-center justify-center shadow-md transition-colors cursor-pointer"
            aria-label="Próxima mídia"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <h3 className="font-serif text-[19px] sm:text-[20px] font-bold text-[#06405D] leading-tight">
              {photo.title}
            </h3>
            <p className="text-[13.5px] sm:text-[14px] text-[#325163] mt-0.5">{photo.detail}</p>
          </div>
          <span className="text-[13px] font-semibold text-[#5B7A8C] tabular-nums whitespace-nowrap shrink-0">
            {currentIndex + 1} / {photos.length}
          </span>
        </div>
      </div>
    </div>
  );
}

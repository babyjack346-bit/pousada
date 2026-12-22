import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, Play, Volume2, VolumeX } from 'lucide-react';
import { ADDRESS_TEXT, BEACH_PHOTOS, type RoomPhoto } from '../data/pousada';
import { MapPinIcon } from './Icons';

interface BeachLocationSectionProps {
  onSelectPhoto: (id: string) => void;
  isModalOpen?: boolean;
}

interface InlineVideoCardProps {
  item: RoomPhoto;
  isUnmuted: boolean;
  isModalOpen: boolean;
  onToggleMute: () => void;
  onOpenModal: () => void;
}

function InlineVideoCard({
  item,
  isUnmuted,
  isModalOpen,
  onToggleMute,
  onOpenModal,
  className = 'aspect-[3/4]',
}: InlineVideoCardProps & { className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isModalOpen) {
      video.pause();
    } else {
      const promise = video.play();
      if (promise !== undefined) {
        promise.catch(() => {
          // Autoplay may be blocked on strict mobile power-saving modes; poster stays visible
        });
      }
    }
  }, [isModalOpen]);

  return (
    <div
      className={`group relative w-full overflow-hidden rounded-[14px] shadow-[0_6px_22px_rgba(6,52,78,0.12)] bg-[#072638] ${className}`}
    >
      <video
        ref={videoRef}
        src={item.src}
        poster={item.poster}
        autoPlay
        loop
        muted={!isUnmuted}
        playsInline
        preload="metadata"
        onClick={onOpenModal}
        aria-label={item.alt}
        className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03] cursor-pointer"
      />

      {/* Clickable gradient caption + expand action */}
      <button
        type="button"
        onClick={onOpenModal}
        aria-label={`Assistir em tela cheia: ${item.title}`}
        className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#03263B]/90 via-[#03263B]/45 to-transparent px-3.5 pt-10 pb-3 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EED286]"
      >
        <span className="inline-flex items-center gap-1.5 text-[#EED286] text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.07em]">
          <Play className="w-3 h-3 fill-[#EED286] shrink-0" />
          <span>Vídeo</span>
        </span>
        <p className="mt-0.5 font-serif text-white text-[15px] sm:text-[17px] font-bold leading-snug drop-shadow-sm">
          {item.title}
        </p>
      </button>

      {/* Inline Audio Toggle & Expand Buttons */}
      <div className="absolute top-2.5 right-2.5 z-10 flex items-center gap-1.5">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleMute();
          }}
          aria-label={isUnmuted ? 'Desativar som do vídeo' : 'Ativar som do vídeo'}
          className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#042F46]/75 hover:bg-[#042F46] text-white flex items-center justify-center backdrop-blur-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EED286]"
        >
          {isUnmuted ? (
            <Volume2 className="w-4 h-4 text-[#EED286]" />
          ) : (
            <VolumeX className="w-4 h-4" />
          )}
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenModal();
          }}
          aria-label={`Ampliar vídeo: ${item.title}`}
          className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#042F46]/75 hover:bg-[#042F46] text-white flex items-center justify-center backdrop-blur-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EED286]"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

export function BeachLocationSection({
  onSelectPhoto,
  isModalOpen = false,
}: BeachLocationSectionProps) {
  const [unmutedId, setUnmutedId] = useState<string | null>(null);
  const portraitItems = BEACH_PHOTOS.filter((item) => item.orientation !== 'landscape');
  const landscapeItems = BEACH_PHOTOS.filter((item) => item.orientation === 'landscape');
  const topRow = portraitItems.slice(0, 4);
  const bottomPortraits = portraitItems.slice(4);

  const renderItem = (item: RoomPhoto, className = 'aspect-[3/4]') =>
    item.kind === 'video' ? (
      <InlineVideoCard
        key={item.id}
        item={item}
        className={className}
        isUnmuted={!isModalOpen && unmutedId === item.id}
        isModalOpen={isModalOpen}
        onToggleMute={() =>
          setUnmutedId((prev) => (prev === item.id ? null : item.id))
        }
        onOpenModal={() => {
          setUnmutedId(null);
          onSelectPhoto(item.id);
        }}
      />
    ) : (
      <button
        key={item.id}
        type="button"
        onClick={() => {
          setUnmutedId(null);
          onSelectPhoto(item.id);
        }}
        className={`group relative w-full overflow-hidden rounded-[14px] shadow-[0_6px_22px_rgba(6,52,78,0.12)] bg-[#DCE6EC] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#057FB3] ${className}`}
        aria-label={`Ampliar foto: ${item.title}`}
      >
        <img
          src={item.src}
          alt={item.alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#03263B]/90 via-[#03263B]/45 to-transparent px-3.5 pt-10 pb-3 text-left">
          <span className="inline-flex items-center gap-1 text-[#EED286] text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.07em]">
            <MapPinIcon className="w-3 h-3 shrink-0" />
            <span>Itapema SC</span>
          </span>
          <p className="mt-0.5 font-serif text-white text-[15px] sm:text-[17px] font-bold leading-snug drop-shadow-sm">
            {item.title}
          </p>
        </div>
        <div
          className="absolute top-2.5 right-2.5 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#042F46]/70 group-hover:bg-[#042F46] text-white flex items-center justify-center backdrop-blur-sm transition-colors"
          aria-hidden="true"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </div>
      </button>
    );

  return (
    <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-[#DFC48B]/60">
      {/* Gold-Ruled Section Title matching site identity */}
      <div className="flex items-center justify-center gap-4 sm:gap-6">
        <span className="hidden sm:block h-[1.5px] flex-1 max-w-[230px] bg-gradient-to-r from-transparent via-[#E0C384] to-[#D6B46B]" />
        <h3 className="font-serif italic text-[#07405C] text-[24px] sm:text-[29px] lg:text-[32px] font-bold leading-snug text-center text-balance">
          A poucos passos da Meia Praia.
        </h3>
        <span className="hidden sm:block h-[1.5px] flex-1 max-w-[230px] bg-gradient-to-l from-transparent via-[#E0C384] to-[#D6B46B]" />
      </div>

      <p className="mt-2.5 text-center text-[15px] sm:text-[15.5px] text-[#1E3B49] max-w-[680px] mx-auto leading-[1.5]">
        Localização privilegiada em Itapema SC — apenas{' '}
        <strong className="font-semibold text-[#07405C]">600 metros da areia</strong>, pertinho do Píer, da Roda Gigante e de toda a orla da Meia Praia.
      </p>

      {/* Top Row: 4 vertical cards (Pier photo + 3 vertical videos) */}
      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        {topRow.map((item) => renderItem(item, 'aspect-[3/4]'))}
      </div>

      {/* Bottom Row: 2 vertical videos + wide landscape drone video aligned flush */}
      {(bottomPortraits.length > 0 || landscapeItems.length > 0) && (
        <div className="mt-3.5 sm:mt-4 grid grid-cols-2 lg:grid-cols-12 gap-3.5 sm:gap-4 items-stretch">
          {bottomPortraits.map((item) => (
            <div key={item.id} className="lg:col-span-3">
              {renderItem(item, 'aspect-[3/4] lg:h-full')}
            </div>
          ))}
          {landscapeItems.map((item) => (
            <div key={item.id} className="col-span-2 lg:col-span-6">
              {renderItem(item, 'aspect-[16/9] lg:aspect-auto lg:h-full')}
            </div>
          ))}
        </div>
      )}

      {/* Subtle Address Line matching coastal frame */}
      <p className="mt-4 inline-flex w-full items-center justify-center gap-1.5 text-[13.5px] sm:text-[14px] font-medium text-[#315568]">
        <MapPinIcon className="w-4 h-4 text-[#057FB3] shrink-0" />
        <span>{ADDRESS_TEXT} · Toque no som para ouvir ou amplie os vídeos</span>
      </p>
    </div>
  );
}

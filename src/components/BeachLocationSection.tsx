import React from 'react';
import { ADDRESS_TEXT, BEACH_PHOTOS, HOUSE_PHOTOS } from '../data/pousada';
import { MapPinIcon } from './Icons';

interface BeachLocationSectionProps {
  onSelectPhoto: (id: string) => void;
}

export function BeachLocationSection({ onSelectPhoto }: BeachLocationSectionProps) {
  const facadePhoto = HOUSE_PHOTOS[0];
  const [bayAerial, shoreline, coastAerial] = BEACH_PHOTOS;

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

      <p className="mt-2.5 text-center text-[15px] sm:text-[15.5px] text-[#1E3B49] max-w-[660px] mx-auto leading-[1.5]">
        Localização privilegiada em Itapema SC — apenas <strong className="font-semibold text-[#07405C]">600 metros da areia</strong>, em rua tranquila com fácil acesso para ônibus, vans e carros.
      </p>

      {/* Balanced 4-photo editorial showcase: 1 large bay photo + facade + 2 beach angles */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-4 items-stretch">
        {/* Left Feature: Panoramic Meia Praia Bay */}
        <button
          type="button"
          onClick={() => onSelectPhoto(bayAerial.id)}
          className="group relative lg:col-span-7 min-h-[260px] sm:min-h-[340px] lg:min-h-[380px] w-full overflow-hidden rounded-[14px] shadow-[0_6px_22px_rgba(6,52,78,0.1)] bg-[#DCE6EC] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#057FB3]"
          aria-label={`Ampliar foto: ${bayAerial.title}`}
        >
          <img
            src={bayAerial.src}
            alt={bayAerial.alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#042F46]/85 via-[#042F46]/35 to-transparent px-4 sm:px-5 py-3.5 sm:py-4 text-left">
            <span className="inline-flex items-center gap-1.5 text-[#EED286] text-[11.5px] font-bold uppercase tracking-[0.08em]">
              <MapPinIcon className="w-3.5 h-3.5 shrink-0" />
              <span>Meia Praia · Itapema SC</span>
            </span>
            <p className="mt-0.5 font-serif text-white text-[19px] sm:text-[22px] font-bold leading-snug">
              {bayAerial.title}
            </p>
          </div>
        </button>

        {/* Right Stack: Updated Building Facade + 2 Beach Views */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 gap-3.5 sm:gap-4">
          {/* Top Right: Updated Building / Facade */}
          <button
            type="button"
            onClick={() => onSelectPhoto(facadePhoto.id)}
            className="group relative aspect-[16/10] lg:aspect-auto lg:h-full min-h-[160px] w-full overflow-hidden rounded-[14px] shadow-[0_6px_18px_rgba(6,52,78,0.09)] bg-[#DCE6EC] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#057FB3]"
            aria-label={`Ampliar foto: ${facadePhoto.title}`}
          >
            <img
              src={facadePhoto.src}
              alt={facadePhoto.alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#042F46]/85 via-[#042F46]/35 to-transparent px-3.5 py-2.5 text-left">
              <span className="text-[#EED286] text-[11px] font-bold uppercase tracking-[0.06em] block">
                Nosso prédio · nº 433
              </span>
              <span className="text-white text-[13.5px] font-semibold leading-tight block">
                {ADDRESS_TEXT}
              </span>
            </div>
          </button>

          {/* Bottom Right: Pair of Beach Photos */}
          <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={() => onSelectPhoto(shoreline.id)}
              className="group relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[140px] w-full overflow-hidden rounded-[14px] shadow-[0_6px_18px_rgba(6,52,78,0.09)] bg-[#DCE6EC] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#057FB3]"
              aria-label={`Ampliar foto: ${shoreline.title}`}
            >
              <img
                src={shoreline.src}
                alt={shoreline.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#042F46]/85 via-[#042F46]/30 to-transparent px-3 py-2 text-left">
                <span className="text-white text-[12px] font-semibold leading-tight block truncate">
                  Beira-mar · 600 m
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onSelectPhoto(coastAerial.id)}
              className="group relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[140px] w-full overflow-hidden rounded-[14px] shadow-[0_6px_18px_rgba(6,52,78,0.09)] bg-[#DCE6EC] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#057FB3]"
              aria-label={`Ampliar foto: ${coastAerial.title}`}
            >
              <img
                src={coastAerial.src}
                alt={coastAerial.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#042F46]/85 via-[#042F46]/30 to-transparent px-3 py-2 text-left">
                <span className="text-white text-[12px] font-semibold leading-tight block truncate">
                  Orla de Itapema
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

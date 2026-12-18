import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BATHROOM_PHOTOS, HOUSE_PHOTOS, PALM_LEAF_SRC } from '../data/pousada';
import { ScrollCarousel } from './ScrollCarousel';

interface InsideHouseSectionProps {
  onSelectPhoto: (id: string) => void;
}

export function InsideHouseSection({ onSelectPhoto }: InsideHouseSectionProps) {
  const [facade, hall, kitchenMain, kitchenFridges] = HOUSE_PHOTOS;

  return (
    <section
      id="estrutura"
      className="relative w-full bg-[#FAF8F4] pt-5 sm:pt-7 pb-6 sm:pb-8 overflow-x-clip"
    >
      {/* Decorative Palm Leaf matching the exact site frame */}
      <img
        src={PALM_LEAF_SRC}
        alt=""
        aria-hidden="true"
        className="hidden sm:block absolute left-0 top-14 w-[72px] md:w-[88px] lg:w-[104px] h-auto pointer-events-none select-none z-20 mix-blend-multiply opacity-90"
      />

      <div className="w-full max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Gold-Ruled Section Title matching site identity */}
        <div className="flex items-center justify-center gap-4 sm:gap-6">
          <span className="hidden sm:block h-[1.5px] flex-1 max-w-[230px] bg-gradient-to-r from-transparent via-[#E0C384] to-[#D6B46B]" />
          <h2 className="font-serif italic text-[#07405C] text-[25px] sm:text-[30px] lg:text-[34px] font-bold leading-snug text-center text-balance">
            Conheça a Casa Por Dentro e nossos Espaço
          </h2>
          <span className="hidden sm:block h-[1.5px] flex-1 max-w-[230px] bg-gradient-to-l from-transparent via-[#E0C384] to-[#D6B46B]" />
        </div>

        {/* Editorial House Collage Card — exact same model as the site's feature block */}
        <div className="mt-6 sm:mt-7 relative bg-white/85 rounded-lg overflow-hidden shadow-[0_6px_26px_rgba(7,52,78,0.06)] border border-[#07405C]/6">
          <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] xl:grid-cols-[370px_1fr] items-stretch">
            {/* Left Cream Editorial Copy */}
            <div className="relative z-10 flex flex-col justify-center bg-[#FAF8F4] px-6 sm:px-9 lg:pl-14 lg:pr-6 py-8 sm:py-10 lg:py-12">
              <h3 className="font-serif text-[#07405C] text-[32px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.06] tracking-tight">
                A pousada
                <br />
                inteira pronta
                <br />
                pra sua turma.
              </h3>

              <p className="mt-4 text-[15px] sm:text-[15.5px] text-[#1E3B49] leading-[1.52] max-w-[295px]">
                Fachada segura na Rua 226, nº 433, salão amplo com mesas, cozinha equipada com fogão industrial, freezer e geladeiras, além de banheiros práticos para grupos.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href="#banheiros"
                  className="group inline-flex items-center gap-2 rounded-full border border-[#07405C]/65 hover:border-[#07405C] hover:bg-[#07405C] text-[#07405C] hover:text-white px-5 py-2.5 text-[13.5px] font-semibold transition-all duration-150 whitespace-nowrap"
                >
                  <span>Ver banheiros</span>
                  <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>

            {/* Right Asymmetric House Collage (Facade + Hall + Kitchen) */}
            <div className="relative grid grid-cols-1 sm:grid-cols-[1.46fr_1fr] gap-[4px] bg-white min-h-[300px] sm:min-h-[340px] lg:min-h-[390px]">
              {/* Main Left Photo: Facade */}
              <button
                type="button"
                onClick={() => onSelectPhoto(facade.id)}
                className="relative w-full h-full min-h-[240px] sm:min-h-full overflow-hidden group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#057FB3]"
                aria-label={`Ampliar foto: ${facade.title}`}
              >
                <img
                  src={facade.src}
                  alt={facade.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  className="hidden lg:block absolute inset-y-0 left-0 w-[30%] collage-fade-mask pointer-events-none"
                  aria-hidden="true"
                />
                <div className="absolute bottom-3 left-3 lg:left-[26%] rounded-full bg-[#06405D]/80 text-white px-3 py-1 text-[11.5px] font-semibold backdrop-blur-sm opacity-95">
                  Fachada · nº 433
                </div>
              </button>

              {/* Right Stacked Pair: Common Hall + Kitchen */}
              <div className="grid grid-rows-2 gap-[4px] bg-white h-full">
                <button
                  type="button"
                  onClick={() => onSelectPhoto(hall.id)}
                  className="relative w-full h-full min-h-[150px] overflow-hidden group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#057FB3]"
                  aria-label={`Ampliar foto: ${hall.title}`}
                >
                  <img
                    src={hall.src}
                    alt={hall.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute bottom-2.5 left-2.5 rounded-full bg-[#06405D]/80 text-white px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur-sm">
                    Salão amplo
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectPhoto(kitchenMain.id)}
                  className="relative w-full h-full min-h-[150px] overflow-hidden group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#057FB3]"
                  aria-label={`Ampliar foto: ${kitchenMain.title}`}
                >
                  <img
                    src={kitchenMain.src}
                    alt={kitchenMain.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute bottom-2.5 left-2.5 rounded-full bg-[#06405D]/80 text-white px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur-sm">
                    Cozinha equipada
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* All 4 Inside-the-House Photos Strip (shows 03 kitchen view cleanly as well) */}
        <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5">
          {[facade, hall, kitchenMain, kitchenFridges].map((photo) => (
            <button
              key={`strip-${photo.id}`}
              type="button"
              onClick={() => onSelectPhoto(photo.id)}
              className="group relative aspect-[16/10] w-full overflow-hidden rounded-[12px] shadow-[0_4px_14px_rgba(6,52,78,0.08)] bg-[#E7ECEF] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#057FB3]"
              aria-label={`Ampliar foto: ${photo.title}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.05]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#053149]/80 via-[#053149]/35 to-transparent px-3 py-2 text-left">
                <span className="text-white text-[12px] sm:text-[12.5px] font-semibold leading-tight block truncate">
                  {photo.title}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Scrollable Bathrooms Gallery */}
        <div id="banheiros" className="mt-9 sm:mt-10 scroll-mt-6">
          <div className="flex items-center justify-center gap-4 sm:gap-6 mb-5 sm:mb-6">
            <span className="hidden sm:block h-[1.5px] flex-1 max-w-[230px] bg-gradient-to-r from-transparent via-[#E0C384] to-[#D6B46B]" />
            <h3 className="font-serif text-[#07405C] text-[23px] sm:text-[28px] lg:text-[31px] font-bold leading-snug text-center text-balance">
              Banheiros práticos e bem cuidados.
            </h3>
            <span className="hidden sm:block h-[1.5px] flex-1 max-w-[230px] bg-gradient-to-l from-transparent via-[#E0C384] to-[#D6B46B]" />
          </div>

          <ScrollCarousel
            photos={BATHROOM_PHOTOS}
            onSelectPhoto={onSelectPhoto}
            aspectClass="aspect-[3/4]"
            cardWidthClass="w-[62vw] sm:w-[32%] md:w-[24%] lg:w-[calc((100%-42px)/4)]"
            ariaLabel="Galeria de banheiros da pousada com rolagem"
          />
        </div>
      </div>
    </section>
  );
}

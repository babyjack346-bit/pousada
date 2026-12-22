import React from 'react';
import {
  AirVent,
  ArrowRight,
  BedDouble,
  CookingPot,
  Flame,
  Refrigerator,
  Snowflake,
  Tv,
  Users,
  WashingMachine,
  Wifi,
  Microwave,
} from 'lucide-react';
import {
  ACCOMMODATION_AMENITIES,
  ADDRESS_TEXT,
  GROUND_FLOOR_ROOMS,
  INSTAGRAM_HANDLE,
  PROPERTY_STATS,
  UPPER_FLOOR_ROOMS,
  WHATSAPP_DISPLAY,
} from '../data/pousada';
import { InstagramIcon, MapPinIcon, WhatsAppIcon } from './Icons';

interface AccommodationsInfoSectionProps {
  onOpenWhatsApp: () => void;
}

function AmenityIcon({ id }: { id: string }) {
  const cls = 'w-5 h-5 text-[#057FB3] shrink-0';
  switch (id) {
    case 'guests':
      return <Users className={cls} />;
    case 'rooms':
      return <BedDouble className={cls} />;
    case 'tv-room':
    case 'cable':
      return <Tv className={cls} />;
    case 'wifi':
      return <Wifi className={cls} />;
    case 'bbq':
      return <Flame className={cls} />;
    case 'dryer':
      return <WashingMachine className={cls} />;
    case 'microwave':
      return <Microwave className={cls} />;
    case 'freezer':
      return <Snowflake className={cls} />;
    case 'fridge':
      return <Refrigerator className={cls} />;
    case 'kitchen':
    default:
      return <CookingPot className={cls} />;
  }
}

export function AccommodationsInfoSection({ onOpenWhatsApp }: AccommodationsInfoSectionProps) {
  return (
    <section
      id="acomodacoes"
      className="relative w-full bg-[#FAF8F4] pt-4 sm:pt-6 pb-8 sm:pb-12 scroll-mt-6"
    >
      <div className="w-full max-w-[1180px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* 4 Key Property Numbers Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-6 lg:gap-y-0 bg-white rounded-[18px] shadow-[0_8px_28px_rgba(4,54,82,0.07)] border border-[#07405C]/8 py-6 sm:py-7 mb-10 sm:mb-12">
          {PROPERTY_STATS.map((stat, idx) => (
            <div
              key={stat.id}
              className={`flex flex-col items-center text-center px-4 ${
                idx > 0 ? 'lg:border-l lg:border-[#B9DCEB]' : ''
              } ${idx % 2 === 1 ? 'border-l border-[#D8EBF3] lg:border-l' : ''}`}
            >
              <span className="font-serif text-[40px] sm:text-[48px] font-bold leading-none text-[#07405C] tabular-nums">
                {stat.value}
              </span>
              <span className="mt-1.5 text-[13.5px] sm:text-[14.5px] font-medium text-[#2C556A]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Heading: Conheça Nossas Acomodações */}
        <div className="flex items-center justify-center gap-4 sm:gap-6">
          <span className="hidden sm:block h-[1.5px] flex-1 max-w-[230px] bg-gradient-to-r from-transparent via-[#E0C384] to-[#D6B46B]" />
          <h2 className="font-serif text-[#07405C] text-[26px] sm:text-[32px] lg:text-[35px] font-bold leading-snug text-center text-balance">
            Conheça Nossas Acomodações
          </h2>
          <span className="hidden sm:block h-[1.5px] flex-1 max-w-[230px] bg-gradient-to-l from-transparent via-[#E0C384] to-[#D6B46B]" />
        </div>

        {/* Amenities Clean List */}
        <div className="mt-6 sm:mt-7 bg-white rounded-[18px] shadow-[0_6px_22px_rgba(4,54,82,0.06)] border border-[#07405C]/8 px-5 sm:px-8 py-6 sm:py-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
            {ACCOMMODATION_AMENITIES.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 py-1.5 border-b border-[#EDF2F5] last:border-b-0 sm:last:border-b"
              >
                <AmenityIcon id={item.id} />
                <span className="text-[15px] font-medium text-[#0B3D56]">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Distribuição dos Quartos */}
        <div className="mt-10 sm:mt-12">
          <div className="text-center">
            <div className="flex items-center justify-center gap-4 sm:gap-6">
              <span className="hidden sm:block h-[1.5px] flex-1 max-w-[220px] bg-gradient-to-r from-transparent via-[#E0C384] to-[#D6B46B]" />
              <h3 className="font-serif italic text-[#07405C] text-[25px] sm:text-[30px] lg:text-[33px] font-bold leading-snug text-center text-balance">
                Distribuição dos Quartos
              </h3>
              <span className="hidden sm:block h-[1.5px] flex-1 max-w-[220px] bg-gradient-to-l from-transparent via-[#E0C384] to-[#D6B46B]" />
            </div>
            <p className="mt-2.5 inline-flex items-center justify-center gap-2 text-[14.5px] sm:text-[15.5px] font-medium text-[#1D516B]">
              <AirVent className="w-4 h-4 text-[#057FB3] shrink-0" />
              <span>Todos os quartos possuem ar-condicionado e banheiro privativo</span>
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 items-stretch">
            {/* Piso Superior */}
            <div className="bg-white rounded-[18px] shadow-[0_6px_22px_rgba(4,54,82,0.06)] border border-[#07405C]/8 overflow-hidden flex flex-col">
              <div className="bg-[#06405D] text-white px-6 py-4 flex items-center justify-between">
                <h4 className="font-serif text-[22px] font-bold leading-tight">Piso Superior</h4>
                <span className="text-[12.5px] font-medium text-white/80 tabular-nums">
                  Quartos 1 ao 7
                </span>
              </div>
              <ul className="divide-y divide-[#EBF1F4] px-6 py-2 flex-1">
                {UPPER_FLOOR_ROOMS.map((item) => (
                  <li
                    key={item.room}
                    className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-4"
                  >
                    <span className="font-serif font-bold text-[16.5px] text-[#07405C] whitespace-nowrap tabular-nums">
                      {item.room}
                    </span>
                    <span className="text-[14.5px] text-[#284D61] sm:text-right">{item.beds}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Piso Térreo */}
            <div className="bg-white rounded-[18px] shadow-[0_6px_22px_rgba(4,54,82,0.06)] border border-[#07405C]/8 overflow-hidden flex flex-col">
              <div className="bg-[#04648E] text-white px-6 py-4 flex items-center justify-between">
                <h4 className="font-serif text-[22px] font-bold leading-tight">Piso Térreo</h4>
                <span className="text-[12.5px] font-medium text-white/85 tabular-nums">
                  Quartos 8 ao 13
                </span>
              </div>
              <ul className="divide-y divide-[#EBF1F4] px-6 py-2 flex-1">
                {GROUND_FLOOR_ROOMS.map((item) => (
                  <li
                    key={item.room}
                    className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-4"
                  >
                    <span className="font-serif font-bold text-[16.5px] text-[#07405C] whitespace-nowrap tabular-nums">
                      {item.room}
                    </span>
                    <span className="text-[14.5px] text-[#284D61] sm:text-right">{item.beds}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Contact Summary & Final CTA Band right above the ocean wave footer */}
        <div className="mt-9 sm:mt-10 pt-7 border-t border-[#E1D6C0] flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-x-6 gap-y-2.5 text-[14.5px] text-[#17465F]">
            <span className="inline-flex items-center gap-2 font-medium">
              <MapPinIcon className="w-4 h-4 text-[#057FB3] shrink-0" />
              <span>{ADDRESS_TEXT}</span>
            </span>
            <a
              href="https://instagram.com/pousadaestreladomaritapema"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-medium hover:text-[#057FB3] transition-colors"
            >
              <InstagramIcon className="w-4 h-4 text-[#057FB3] shrink-0" />
              <span>Instagram: {INSTAGRAM_HANDLE}</span>
            </a>
            <button
              type="button"
              onClick={onOpenWhatsApp}
              className="inline-flex items-center gap-2 font-semibold text-[#06405D] hover:text-[#057FB3] transition-colors cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#057FB3] shrink-0" />
              <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenWhatsApp}
            className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-b from-[#FF8C1A] to-[#EA580C] hover:from-[#FF9D3B] hover:to-[#F96714] text-white px-7 py-3.5 text-[13.5px] font-extrabold tracking-[0.04em] uppercase shadow-[0_10px_28px_rgba(234,88,12,0.42)] hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] focus-visible:ring-offset-2"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Consultar no WhatsApp</span>
            <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ADDRESS_TEXT,
  ALL_ROOM_PHOTOS,
  AUDIENCE_ITEMS,
  COLLAGE_PHOTOS,
  FOOTER_STARFISH_SRC,
  GALLERY_PHOTOS,
  INSTAGRAM_HANDLE,
  PALM_LEAF_SRC,
  SEASON_ITEMS,
  WHATSAPP_DISPLAY,
} from './data/pousada';
import { HeroSection } from './components/HeroSection';
import { InsideHouseSection } from './components/InsideHouseSection';
import { ScrollCarousel } from './components/ScrollCarousel';
import { BeachLocationSection } from './components/BeachLocationSection';
import { BookingSection } from './components/BookingSection';
import { AccommodationsInfoSection } from './components/AccommodationsInfoSection';
import { WhatsAppFilterModal } from './components/WhatsAppFilterModal';
import { LightboxModal } from './components/LightboxModal';
import {
  AudienceGroupIcon,
  BusIcon,
  CalendarIcon,
  FriendsIcon,
  GraduationCapIcon,
  InstagramIcon,
  MapPinIcon,
  SunOutlineIcon,
  WaveIcon,
  WhatsAppIcon,
} from './components/Icons';

function SeasonIcon({ id }: { id: string }) {
  switch (id) {
    case 'verao':
      return <SunOutlineIcon className="w-8 h-8 text-[#0C4C6C]" />;
    case 'excursoes':
      return <BusIcon className="w-9 h-8 text-[#0C4C6C]" />;
    case 'feriados':
      return <CalendarIcon className="w-8 h-8 text-[#0C4C6C]" />;
    case 'baixa':
    default:
      return <WaveIcon className="w-11 h-8 text-[#0C4C6C]" />;
  }
}

function AudienceIcon({ id }: { id: string }) {
  switch (id) {
    case 'excursoes':
      return <BusIcon className="w-7 h-7 text-[#06405D]" />;
    case 'familias':
      return <AudienceGroupIcon className="w-7 h-7 text-[#06405D]" />;
    case 'escolas':
      return <GraduationCapIcon className="w-7 h-7 text-[#06405D]" />;
    case 'amigos':
    default:
      return <FriendsIcon className="w-7 h-7 text-[#06405D]" />;
  }
}

function GoldRuleHeading({
  children,
  italic = false,
  className = '',
}: {
  children: React.ReactNode;
  italic?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex items-center justify-center gap-4 sm:gap-6 ${className}`}>
      <span className="hidden sm:block h-[1.5px] flex-1 max-w-[230px] bg-gradient-to-r from-transparent via-[#E0C384] to-[#D6B46B]" />
      <h2
        className={`font-serif text-[#07405C] text-[24px] sm:text-[29px] lg:text-[33px] font-bold leading-snug text-center text-balance ${
          italic ? 'italic' : ''
        }`}
      >
        {children}
      </h2>
      <span className="hidden sm:block h-[1.5px] flex-1 max-w-[230px] bg-gradient-to-l from-transparent via-[#E0C384] to-[#D6B46B]" />
    </div>
  );
}

export default function App() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [whatsAppModalOpen, setWhatsAppModalOpen] = useState(false);

  const openPhotoById = (id: string) => {
    const idx = ALL_ROOM_PHOTOS.findIndex((p) => p.id === id);
    if (idx >= 0) setLightboxIndex(idx);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#08405D] flex flex-col">
      {/* 1. Hero Section with Background Video & Header */}
      <HeroSection onOpenWhatsApp={() => setWhatsAppModalOpen(true)} />

      <main className="flex-1">
        {/* 2. Page 2 — A Pousada por Dentro & Banheiros com Rolagem */}
        <InsideHouseSection onSelectPhoto={openPhotoById} />

        {/* Subtle golden hairline divider */}
        <div className="w-full bg-[#FAF8F4] py-2" aria-hidden="true">
          <div className="w-full max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-[#DFC48B]/70 to-transparent" />
          </div>
        </div>

        {/* 3. Seasonality Section (Page 3) */}
        <section
          id="o-ano-todo"
          className="relative w-full bg-[#FAF8F4] pt-6 sm:pt-8 pb-8 sm:pb-10"
        >
          <div className="w-full max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-10">
            <GoldRuleHeading italic>
              Natal lota. E o resto do ano, quem encontra vocês?
            </GoldRuleHeading>

            <div className="mt-7 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-7 lg:gap-y-0">
              {SEASON_ITEMS.map((item, idx) => (
                <div
                  key={item.id}
                  className={`flex flex-col items-center text-center px-4 sm:px-6 ${
                    idx > 0 ? 'lg:border-l lg:border-[#A4D2E4]' : ''
                  }`}
                >
                  <div className="h-9 flex items-center justify-center mb-2.5">
                    <SeasonIcon id={item.id} />
                  </div>
                  <h3 className="font-serif text-[20px] sm:text-[21px] font-bold text-[#07405C] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] sm:text-[14px] text-[#264656] leading-[1.45] max-w-[235px]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. About & 3-Photo Room Collage */}
        <section
          id="a-pousada"
          className="relative w-full bg-[#FAF8F4] py-4 sm:py-6 overflow-x-clip"
        >
          <img
            src={PALM_LEAF_SRC}
            alt=""
            aria-hidden="true"
            className="hidden sm:block absolute left-0 top-1 sm:top-2 w-[78px] md:w-[96px] lg:w-[112px] h-auto pointer-events-none select-none z-20 mix-blend-multiply"
          />

          <div className="w-full max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="relative bg-white/80 rounded-lg overflow-hidden shadow-[0_6px_26px_rgba(7,52,78,0.06)] border border-[#07405C]/6">
              <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] xl:grid-cols-[370px_1fr] items-stretch">
                <div className="relative z-10 flex flex-col justify-center bg-[#FAF8F4] px-6 sm:px-9 lg:pl-14 lg:pr-6 py-8 sm:py-10 lg:py-12">
                  <h2 className="font-serif text-[#07405C] text-[34px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.06] tracking-tight">
                    Conforto e
                    <br />
                    tranquilidade
                    <br />
                    pertinho do mar.
                  </h2>

                  <p className="mt-4 text-[15px] sm:text-[15.5px] text-[#1E3B49] leading-[1.52] max-w-[290px]">
                    Pousada para excursões na Meia Praia, feita para receber famílias, amigos e turmas que vêm viver bons momentos em Itapema.
                  </p>

                  <div className="mt-6">
                    <a
                      href="#quartos"
                      className="group inline-flex items-center gap-2 rounded-full border border-[#07405C]/65 hover:border-[#07405C] hover:bg-[#07405C] text-[#07405C] hover:text-white px-5 py-2.5 text-[13.5px] font-semibold transition-all duration-150 whitespace-nowrap"
                    >
                      <span>Estrutura para famílias e grupos</span>
                      <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </div>

                <div className="relative grid grid-cols-1 sm:grid-cols-[1.46fr_1fr] gap-[4px] bg-white min-h-[300px] sm:min-h-[340px] lg:min-h-[395px]">
                  <button
                    type="button"
                    onClick={() => openPhotoById(COLLAGE_PHOTOS.main.id)}
                    className="relative w-full h-full min-h-[240px] sm:min-h-full overflow-hidden group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#057FB3]"
                    aria-label={`Ampliar foto: ${COLLAGE_PHOTOS.main.title}`}
                  >
                    <img
                      src={COLLAGE_PHOTOS.main.src}
                      alt={COLLAGE_PHOTOS.main.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div
                      className="hidden lg:block absolute inset-y-0 left-0 w-[34%] collage-fade-mask pointer-events-none"
                      aria-hidden="true"
                    />
                  </button>

                  <div className="grid grid-rows-2 gap-[4px] bg-white h-full">
                    <button
                      type="button"
                      onClick={() => openPhotoById(COLLAGE_PHOTOS.topRight.id)}
                      className="relative w-full h-full min-h-[150px] overflow-hidden group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#057FB3]"
                      aria-label={`Ampliar foto: ${COLLAGE_PHOTOS.topRight.title}`}
                    >
                      <img
                        src={COLLAGE_PHOTOS.topRight.src}
                        alt={COLLAGE_PHOTOS.topRight.alt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => openPhotoById(COLLAGE_PHOTOS.bottomRight.id)}
                      className="relative w-full h-full min-h-[150px] overflow-hidden group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#057FB3]"
                      aria-label={`Ampliar foto: ${COLLAGE_PHOTOS.bottomRight.title}`}
                    >
                      <img
                        src={COLLAGE_PHOTOS.bottomRight.src}
                        alt={COLLAGE_PHOTOS.bottomRight.alt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Rooms Gallery Carousel — ALL 36 updated room photos */}
        <section id="quartos" className="w-full bg-[#FAF8F4] pt-6 sm:pt-8 pb-6 sm:pb-8">
          <div className="w-full max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-10">
            <GoldRuleHeading className="mb-5 sm:mb-6">
              Espaço de verdade pra turma descansar.
            </GoldRuleHeading>

            <ScrollCarousel
              photos={GALLERY_PHOTOS}
              onSelectPhoto={openPhotoById}
              aspectClass="aspect-[16/10]"
              cardWidthClass="w-[78vw] sm:w-[46%] lg:w-[calc((100%-42px)/4)]"
              ariaLabel="Galeria de quartos com rolagem horizontal"
              allowPortraitFit
            />
          </div>
        </section>

        {/* 6. Audience Strip + Meia Praia & Building Showcase */}
        <section id="meia-praia" className="w-full bg-[#FAF8F4] pt-3 sm:pt-4 pb-8 sm:pb-10">
          <div className="w-full max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-10">
            <GoldRuleHeading>Excursão, família, escola ou amigos.</GoldRuleHeading>

            <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-y-4">
              {AUDIENCE_ITEMS.map((item, idx) => (
                <div
                  key={item.id}
                  className={`flex items-center justify-center gap-2.5 px-6 sm:px-10 py-1.5 ${
                    idx > 0 ? 'sm:border-l sm:border-[#9CCAE0]' : ''
                  }`}
                >
                  <AudienceIcon id={item.id} />
                  <span className="text-[17px] sm:text-[18.5px] font-medium text-[#184862] whitespace-nowrap">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            <BeachLocationSection
              onSelectPhoto={openPhotoById}
              isModalOpen={lightboxIndex !== null}
            />
          </div>
        </section>

        {/* 7. Lower Beach Banner & Multi-Step Booking Card */}
        <BookingSection />

        {/* 8. Property Numbers, Full Amenities & Room Distribution */}
        <AccommodationsInfoSection onOpenWhatsApp={() => setWhatsAppModalOpen(true)} />
      </main>

      {/* 9. Wave Transition & Deep Ocean Footer */}
      <footer id="contato" className="relative w-full bg-[#FAF8F4] pt-2 overflow-hidden">
        <div className="relative w-full leading-none -mb-px pointer-events-none">
          <svg
            viewBox="0 0 1440 72"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-[38px] sm:h-[52px] lg:h-[64px]"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 32C220 2 480 4 760 28C1040 52 1260 44 1440 16V72H0V32Z"
              fill="#38A8D3"
            />
            <path
              d="M0 44C250 18 520 20 820 42C1090 62 1280 54 1440 30V72H0V44Z"
              fill="#0474A8"
            />
            <path
              d="M0 54C280 32 580 36 880 52C1150 66 1320 56 1440 42V72H0V54Z"
              fill="#03547A"
            />
          </svg>
        </div>

        <div className="footer-wave-bg text-white relative">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute inset-x-0 bottom-0 w-full h-full opacity-20 pointer-events-none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 78C300 112 620 40 960 66C1180 82 1320 96 1440 80V120H0V78Z"
              fill="#0B7CB0"
            />
          </svg>

          <div className="relative z-10 w-full max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-10 py-8 sm:py-10 flex flex-col md:flex-row items-center justify-between gap-7">
            {/* Left Starfish Brand Lockup */}
            <a
              href="#inicio"
              className="flex items-center gap-3.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C673] rounded-lg"
            >
              <img
                src={FOOTER_STARFISH_SRC}
                alt="Estrela do Mar"
                referrerPolicy="no-referrer"
                className="w-[54px] h-[54px] sm:w-[60px] sm:h-[60px] object-contain drop-shadow-md"
              />
              <div className="flex flex-col leading-none text-white">
                <span className="font-serif text-[14px] sm:text-[15px] tracking-[0.1em] uppercase text-white/90">
                  POUSADA
                </span>
                <span className="font-serif text-[20px] sm:text-[23px] font-semibold tracking-[0.02em] uppercase whitespace-nowrap mt-0.5">
                  ESTRELA DO MAR
                </span>
              </div>
            </a>

            {/* Center Script Message & Address */}
            <div className="text-center flex flex-col items-center">
              <p className="font-script text-[36px] sm:text-[42px] font-semibold leading-none text-white tracking-wide">
                Itapema espera por você.
              </p>
              <p className="mt-2 inline-flex items-center gap-2 text-[14.5px] sm:text-[15.5px] text-white/90 font-medium">
                <MapPinIcon className="w-4 h-4 text-[#E7C673] shrink-0" />
                <span>{ADDRESS_TEXT}</span>
              </p>
            </div>

            {/* Right Instagram & WhatsApp */}
            <div className="flex flex-col items-center md:items-end gap-2 shrink-0">
              <a
                href="https://instagram.com/pousadaestreladomaritapema"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/95 hover:text-[#E7C673] transition-colors text-[14.5px] sm:text-[15.5px] font-medium whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C673] rounded-lg px-2 py-0.5"
              >
                <InstagramIcon className="w-5 h-5 shrink-0" />
                <span>{INSTAGRAM_HANDLE}</span>
              </a>
              <button
                type="button"
                onClick={() => setWhatsAppModalOpen(true)}
                className="inline-flex items-center gap-2 text-white/90 hover:text-[#E7C673] transition-colors text-[14px] font-medium whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C673] rounded-lg px-2 py-0.5"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#E7C673] shrink-0" />
                <span>{WHATSAPP_DISPLAY}</span>
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Pre-WhatsApp Lead Filter Modal */}
      <WhatsAppFilterModal
        open={whatsAppModalOpen}
        onClose={() => setWhatsAppModalOpen(false)}
      />

      {/* Room Gallery Lightbox */}
      <LightboxModal
        photos={ALL_ROOM_PHOTOS}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}

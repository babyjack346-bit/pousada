import React, { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import {
  HERO_POSTER_SRC,
  HERO_VIDEO_SRC,
  NAV_LINKS,
} from '../data/pousada';
import {
  FamilyIcon,
  GroupPeopleIcon,
  HeaderStarfishLogo,
  MapPinIcon,
  SunOutlineIcon,
  WhatsAppIcon,
} from './Icons';

interface HeroSectionProps {
  onOpenWhatsApp: () => void;
}

export function HeroSection({ onOpenWhatsApp }: HeroSectionProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <section
      id="inicio"
      className="relative w-full min-h-[620px] lg:min-h-[690px] xl:min-h-[720px] overflow-hidden bg-[#04648E] flex flex-col justify-between"
    >
      {/* Background Video (exact user-uploaded video, brighter and clearer) */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster={HERO_POSTER_SRC}
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none brightness-[1.12] contrast-[1.03] saturate-[1.04]"
        aria-hidden="true"
      >
        <source src={HERO_VIDEO_SRC} type="video/mp4" />
      </video>

      {/* Subtle sky tint at top for header legibility matching reference */}
      <div
        className="absolute inset-x-0 top-0 h-28 md:h-32 bg-gradient-to-b from-[#B2DDF5]/58 via-[#83C8EC]/22 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Light left ocean-teal scrim so video shines brighter while white copy stays legible */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#025A82]/48 via-[#0471A0]/18 to-transparent pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#034C6E]/14 via-transparent to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Header Navigation */}
      <header className="relative z-20 w-full max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-10 pt-4 md:pt-5 pb-3 flex items-center justify-between gap-6">
        {/* Brand Lockup */}
        <a
          href="#inicio"
          className="flex items-center gap-2.5 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06405D] rounded-lg"
          aria-label="Pousada Estrela do Mar - Início"
        >
          <HeaderStarfishLogo className="w-12 h-10 sm:w-14 sm:h-11 drop-shadow-sm transition-transform duration-200 group-hover:scale-105" />
          <div className="flex flex-col leading-none text-[#073E59]">
            <span className="font-serif text-[11px] sm:text-[13px] font-semibold tracking-[0.14em] uppercase">
              POUSADA
            </span>
            <span className="font-serif text-[15px] sm:text-[19px] font-bold tracking-[0.03em] uppercase whitespace-nowrap">
              ESTRELA DO MAR
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav
          className="hidden lg:flex items-center gap-6 xl:gap-8 text-[14px] font-semibold text-[#063A54]"
          aria-label="Navegação principal"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-[#021E2D] relative py-1 transition-colors duration-150 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#06405D] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Primary Header Action — opens pre-WhatsApp filter modal */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenWhatsApp}
            className="inline-flex items-center gap-2 rounded-full bg-[#06405D] hover:bg-[#042F46] text-white px-5 py-2.5 text-[12px] font-bold tracking-[0.06em] uppercase shadow-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>CONSULTAR RESERVA</span>
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#06405D]/90 text-white shadow-md hover:bg-[#042F46] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden relative z-30 mx-4 mb-2 rounded-2xl bg-[#FAF8F4]/98 backdrop-blur-md shadow-xl border border-[#06405D]/10 px-5 py-4">
          <nav className="flex flex-col gap-1" aria-label="Menu móvel">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-3 rounded-lg text-[15px] font-semibold text-[#06405D] hover:bg-[#06405D]/8 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenWhatsApp();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#06405D] hover:bg-[#042F46] text-white px-5 py-3 text-[13px] font-bold tracking-[0.05em] uppercase transition-colors cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>CONSULTAR RESERVA</span>
            </button>
          </nav>
        </div>
      )}

      {/* Hero Foreground Content */}
      <div className="relative z-10 w-full max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-10 pt-10 sm:pt-14 lg:pt-16 pb-24 sm:pb-28 lg:pb-32 flex-1 flex flex-col justify-center">
        <div className="max-w-[650px]">
          <p className="font-sans text-white text-[17px] sm:text-[22px] lg:text-[25px] font-medium tracking-[0.03em] uppercase hero-text-shadow leading-tight">
            SUA PRÓXIMA EXCURSÃO É EM
          </p>

          <h1 className="font-serif text-white text-[60px] sm:text-[84px] lg:text-[106px] font-bold leading-[0.95] tracking-[0.01em] mt-1 hero-title-shadow">
            ITAPEMA.
          </h1>

          <p className="font-sans text-white/95 text-[18px] sm:text-[22px] lg:text-[25px] font-normal leading-[1.35] mt-4 max-w-[540px] hero-text-shadow">
            Conforto, tranquilidade e aquele clima de praia, em todas as épocas do ano.
          </p>

          {/* Subtle horizontal divider line matching reference */}
          <div className="w-full max-w-[500px] h-px bg-white/35 my-6" aria-hidden="true" />

          {/* 4 Icon Highlights */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-6 gap-y-3.5 text-white hero-text-shadow">
            <div className="flex items-center gap-2">
              <GroupPeopleIcon className="w-7 h-7 shrink-0 text-white" />
              <span className="text-[14px] sm:text-[15px] leading-tight font-medium">
                Excursões e
                <br className="hidden sm:block" /> grupos
              </span>
            </div>

            <div className="flex items-center gap-2">
              <FamilyIcon className="w-7 h-7 shrink-0 text-white" />
              <span className="text-[14px] sm:text-[15px] font-medium whitespace-nowrap">
                Famílias
              </span>
            </div>

            <div className="flex items-center gap-2">
              <MapPinIcon className="w-6 h-6 shrink-0 text-white" />
              <span className="text-[14px] sm:text-[15px] font-medium whitespace-nowrap">
                Perto da praia
              </span>
            </div>

            <div className="flex items-center gap-2">
              <SunOutlineIcon className="w-6 h-6 shrink-0 text-white" />
              <span className="text-[14px] sm:text-[15px] font-medium whitespace-nowrap">
                O ano todo
              </span>
            </div>
          </div>

          {/* Vibrant Orange Primary CTA — opens pre-WhatsApp filter modal */}
          <div className="mt-6">
            <button
              type="button"
              onClick={onOpenWhatsApp}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#FF8C1A] to-[#EA580C] hover:from-[#FF9D3B] hover:to-[#F96714] text-white px-5 sm:px-6 py-2.5 sm:py-3 text-[11.5px] sm:text-[12.5px] font-extrabold tracking-[0.04em] uppercase shadow-[0_10px_26px_rgba(234,88,12,0.48)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>CONSULTAR RESERVA NO WHATSAPP</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>

      {/* Layered Ocean-to-Cream Wave Transition */}
      <div className="absolute bottom-[-1px] inset-x-0 w-full leading-none pointer-events-none z-10">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-[64px] sm:h-[88px] lg:h-[112px]"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {/* Back vibrant aqua wave */}
          <path
            d="M0 44C120 96 290 106 490 66C700 24 890 10 1120 48C1260 72 1365 76 1440 58V120H0V44Z"
            fill="#1D9ED2"
          />
          {/* Middle light turquoise ribbon wave */}
          <path
            d="M0 64C150 112 330 108 560 70C780 34 1000 32 1220 72C1310 88 1390 86 1440 72V120H0V64Z"
            fill="#56BCE0"
          />
          {/* Front warm cream sand canvas */}
          <path
            d="M0 80C170 122 365 118 615 84C845 52 1065 48 1280 86C1355 99 1408 100 1440 90V120H0V80Z"
            fill="#FAF8F4"
          />
        </svg>
      </div>
    </section>
  );
}

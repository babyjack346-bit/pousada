import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Home,
  Phone,
  User,
  Users,
} from 'lucide-react';
import {
  BANNER_BEACH_SRC,
  INITIAL_BOOKING_LEAD,
  ROOM_PREFERENCE_OPTIONS,
  TRIP_TYPE_OPTIONS,
  buildWhatsAppUrl,
  computeTotalGuests,
  formatWhatsAppLeadMessage,
  type BookingLeadData,
} from '../data/pousada';
import { WhatsAppIcon } from './Icons';

const STEPS = [
  { id: 1, label: 'Sobre você' },
  { id: 2, label: 'Datas' },
  { id: 3, label: 'Viajantes' },
  { id: 4, label: 'Hospedagem' },
  { id: 5, label: 'Confirmação' },
];

export function BookingSection() {
  const [activeStep, setActiveStep] = useState(1);
  const [error, setError] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [form, setForm] = useState<BookingLeadData>(INITIAL_BOOKING_LEAD);

  const handleChange = <K extends keyof BookingLeadData>(field: K, value: BookingLeadData[K]) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'adults' || field === 'children') {
        next.totalGuests = computeTotalGuests(next.adults, next.children, next.totalGuests);
      }
      return next;
    });
    if (error) setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setError('Por favor, informe seu nome e WhatsApp para enviar a solicitação.');
      setActiveStep(1);
      return;
    }
    const msg = formatWhatsAppLeadMessage(form);
    setSubmittedMessage(msg);
    setActiveStep(5);
  };

  const resetForm = () => {
    setSubmittedMessage(null);
    setActiveStep(1);
    setError('');
  };

  const totalPreview = computeTotalGuests(form.adults, form.children, form.totalGuests);
  const finalMessage = submittedMessage || formatWhatsAppLeadMessage(form);

  return (
    <section id="como-reservar" className="relative w-full pt-4 bg-[#FAF8F4]">
      {/* Top Ocean Banner with exact beach image blended from right */}
      <div className="relative w-full overflow-hidden">
        <svg
          viewBox="0 0 1440 42"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block w-full h-[22px] sm:h-[32px] lg:h-[40px] -mb-px relative z-10 bg-[#FAF8F4]"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 10C180 38 420 40 690 20C960 0 1220 2 1440 24V42H0V10Z"
            fill="#027DB3"
          />
        </svg>

        <div className="relative w-full min-h-[300px] sm:min-h-[310px] lg:min-h-[330px] bg-[#027DB3]">
          <img
            src={BANNER_BEACH_SRC}
            alt="Vista aérea da praia de Itapema SC"
            referrerPolicy="no-referrer"
            className="absolute right-0 top-0 h-full w-full md:w-[76%] lg:w-[72%] object-cover object-center"
          />
          <div className="absolute inset-0 banner-blue-fade" aria-hidden="true" />
          <div
            className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#026A99]/50 to-transparent"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-10 pt-8 sm:pt-10 pb-36 sm:pb-32">
            <h2 className="font-serif italic font-semibold text-white text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.08] tracking-tight hero-text-shadow max-w-[650px]">
              Uma data para cada viagem.
            </h2>
            <p className="mt-2.5 text-white/95 text-[16px] sm:text-[18px] lg:text-[19px] leading-[1.4] max-w-[490px] hero-text-shadow">
              Itapema é linda o ano todo, e a Estrela do Mar
              <br className="hidden sm:inline" /> está sempre de portas abertas para você.
            </p>
          </div>
        </div>
      </div>

      {/* Floating Multi-Step Booking Card Overlapping Banner */}
      <div className="relative z-20 w-full max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 -mt-28 sm:-mt-24 pb-8 sm:pb-10">
        <div className="bg-white rounded-[20px] shadow-[0_14px_40px_rgba(4,54,82,0.14)] border border-[#06405D]/8 px-5 sm:px-8 lg:px-10 py-6 sm:py-7">
          <div className="grid grid-cols-1 lg:grid-cols-[245px_1fr] gap-6 lg:gap-8 items-center">
            {/* Left Script Callout */}
            <div className="text-center lg:text-left shrink-0">
              <p className="font-script text-[#074463] font-bold text-[38px] sm:text-[42px] lg:text-[44px] leading-[0.9] -rotate-2 inline-block">
                Vamos organizar
                <br />
                sua viagem?
              </p>
              <svg
                viewBox="0 0 210 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-[175px] sm:w-[190px] mx-auto lg:mx-0 mt-1"
                aria-hidden="true"
              >
                <path
                  d="M6 14C62 5 132 3 204 7"
                  stroke="#E5C065"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Right Multi-Step Form */}
            <div className="w-full min-w-0">
              <div className="relative flex items-start justify-between gap-2 mb-5">
                <div
                  className="absolute top-[13px] left-[10%] right-[10%] border-t-2 border-dashed border-[#85C9E2]"
                  aria-hidden="true"
                />
                {STEPS.map((step) => {
                  const isActive = activeStep === step.id;
                  const isCompleted = activeStep > step.id;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActiveStep(step.id)}
                      className="relative z-10 flex flex-col items-center gap-1.5 group flex-1 min-w-0 cursor-pointer focus-visible:outline-none"
                    >
                      <span
                        className={`w-[26px] h-[26px] rounded-full text-[13px] font-bold flex items-center justify-center tabular-nums transition-all duration-150 ${
                          isActive
                            ? 'bg-[#036B9B] text-white shadow-sm scale-110'
                            : isCompleted
                              ? 'bg-[#06405D] text-white'
                              : 'bg-[#0E79AA] text-white group-hover:bg-[#06405D]'
                        }`}
                      >
                        {step.id}
                      </span>
                      <span
                        className={`text-[11px] sm:text-[12.5px] font-semibold leading-tight text-center transition-colors ${
                          isActive
                            ? 'text-[#053B57]'
                            : 'text-[#0E3F58]/80 group-hover:text-[#053B57]'
                        }`}
                      >
                        {step.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleSubmit} noValidate>
                {activeStep === 1 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] gap-3 items-center">
                    <label className="relative block">
                      <span className="sr-only">Seu nome</span>
                      <User className="w-4 h-4 text-[#0E5D82] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="Seu nome"
                        className="w-full h-[46px] pl-10 pr-3.5 rounded-lg border border-[#CBD9E2] bg-white text-[14px] text-[#08405D] placeholder:text-[#6B8596] focus:border-[#057FB3] focus:outline-none focus:ring-2 focus:ring-[#057FB3]/20 transition-colors"
                      />
                    </label>

                    <label className="relative block">
                      <span className="sr-only">WhatsApp</span>
                      <Phone className="w-4 h-4 text-[#0E5D82] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="WhatsApp"
                        className="w-full h-[46px] pl-10 pr-3.5 rounded-lg border border-[#CBD9E2] bg-white text-[14px] text-[#08405D] placeholder:text-[#6B8596] focus:border-[#057FB3] focus:outline-none focus:ring-2 focus:ring-[#057FB3]/20 transition-colors"
                      />
                    </label>

                    <label className="relative block">
                      <span className="sr-only">Data da viagem</span>
                      <Calendar className="w-4 h-4 text-[#0E5D82] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={form.checkIn}
                        onChange={(e) => handleChange('checkIn', e.target.value)}
                        placeholder="Data da viagem"
                        className="w-full h-[46px] pl-10 pr-3.5 rounded-lg border border-[#CBD9E2] bg-white text-[14px] text-[#08405D] placeholder:text-[#6B8596] focus:border-[#057FB3] focus:outline-none focus:ring-2 focus:ring-[#057FB3]/20 transition-colors"
                      />
                    </label>

                    <button
                      type="button"
                      onClick={() => setActiveStep(2)}
                      className="h-[46px] px-7 rounded-full bg-[#06405D] hover:bg-[#042E44] text-white text-[14px] font-bold inline-flex items-center justify-center gap-2 shadow-sm transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#057FB3]"
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      <span>Enviar solicitação</span>
                    </button>
                  </div>
                )}

                {activeStep === 2 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto] gap-3 items-end">
                    <label className="block">
                      <span className="text-[11.5px] font-semibold text-[#1E4F69] block mb-1">
                        Entrada
                      </span>
                      <input
                        type="date"
                        value={form.checkIn}
                        onChange={(e) => handleChange('checkIn', e.target.value)}
                        className="w-full h-[44px] px-3 rounded-lg border border-[#CBD9E2] bg-white text-[14px] text-[#08405D] focus:border-[#057FB3] focus:outline-none focus:ring-2 focus:ring-[#057FB3]/20"
                      />
                    </label>
                    <label className="block">
                      <span className="text-[11.5px] font-semibold text-[#1E4F69] block mb-1">
                        Saída
                      </span>
                      <input
                        type="date"
                        value={form.checkOut}
                        onChange={(e) => handleChange('checkOut', e.target.value)}
                        className="w-full h-[44px] px-3 rounded-lg border border-[#CBD9E2] bg-white text-[14px] text-[#08405D] focus:border-[#057FB3] focus:outline-none focus:ring-2 focus:ring-[#057FB3]/20"
                      />
                    </label>
                    <div className="flex items-center gap-2 justify-end">
                      <button
                        type="button"
                        onClick={() => setActiveStep(1)}
                        className="h-[44px] px-4 rounded-full border border-[#CBD9E2] text-[#06405D] text-[13px] font-semibold inline-flex items-center gap-1.5 hover:bg-[#F1F6F9] transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" /> Voltar
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveStep(3)}
                        className="h-[44px] px-6 rounded-full bg-[#06405D] hover:bg-[#042E44] text-white text-[13px] font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        Próximo <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {activeStep === 3 && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <label className="block">
                        <span className="text-[11.5px] font-semibold text-[#1E4F69] block mb-1">
                          Adultos
                        </span>
                        <input
                          type="number"
                          min="0"
                          max="49"
                          value={form.adults}
                          onChange={(e) => handleChange('adults', e.target.value)}
                          className="w-full h-[42px] px-3 rounded-lg border border-[#CBD9E2] bg-white text-[14px] text-[#08405D] tabular-nums focus:border-[#057FB3] focus:outline-none"
                        />
                      </label>
                      <label className="block">
                        <span className="text-[11.5px] font-semibold text-[#1E4F69] block mb-1">
                          Crianças
                        </span>
                        <input
                          type="number"
                          min="0"
                          max="49"
                          value={form.children}
                          onChange={(e) => handleChange('children', e.target.value)}
                          className="w-full h-[42px] px-3 rounded-lg border border-[#CBD9E2] bg-white text-[14px] text-[#08405D] tabular-nums focus:border-[#057FB3] focus:outline-none"
                        />
                      </label>
                      <label className="block col-span-2">
                        <span className="text-[11.5px] font-semibold text-[#1E4F69] block mb-1">
                          Idades das crianças
                        </span>
                        <input
                          type="text"
                          value={form.childrenAges}
                          onChange={(e) => handleChange('childrenAges', e.target.value)}
                          placeholder="Ex: 5, 8 e 11 anos"
                          className="w-full h-[42px] px-3 rounded-lg border border-[#CBD9E2] bg-white text-[14px] text-[#08405D] focus:border-[#057FB3] focus:outline-none"
                        />
                      </label>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3 items-end">
                      <label className="block">
                        <span className="text-[11.5px] font-semibold text-[#1E4F69] block mb-1">
                          Tipo de viagem
                        </span>
                        <select
                          value={form.tripType}
                          onChange={(e) => handleChange('tripType', e.target.value)}
                          className="w-full h-[42px] px-3 rounded-lg border border-[#CBD9E2] bg-white text-[14px] text-[#08405D] focus:border-[#057FB3] focus:outline-none"
                        >
                          {TRIP_TYPE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </label>
                      <div className="flex items-center gap-2 justify-end">
                        <button
                          type="button"
                          onClick={() => setActiveStep(2)}
                          className="h-[42px] px-4 rounded-full border border-[#CBD9E2] text-[#06405D] text-[13px] font-semibold inline-flex items-center gap-1.5 hover:bg-[#F1F6F9] transition-colors cursor-pointer"
                        >
                          <ArrowLeft className="w-4 h-4" /> Voltar
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveStep(4)}
                          className="h-[42px] px-6 rounded-full bg-[#06405D] hover:bg-[#042E44] text-white text-[13px] font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          Próximo <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {activeStep === 4 && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <label className="block">
                        <span className="text-[11.5px] font-semibold text-[#1E4F69] block mb-1">
                          Total pessoas
                        </span>
                        <div className="relative">
                          <Users className="w-4 h-4 text-[#0E5D82] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="number"
                            min="1"
                            max="49"
                            value={totalPreview}
                            onChange={(e) => handleChange('totalGuests', e.target.value)}
                            className="w-full h-[42px] pl-9 pr-2.5 rounded-lg border border-[#CBD9E2] bg-white text-[14px] text-[#08405D] tabular-nums focus:border-[#057FB3] focus:outline-none"
                          />
                        </div>
                      </label>
                      <label className="block">
                        <span className="text-[11.5px] font-semibold text-[#1E4F69] block mb-1">
                          Quartos desej.
                        </span>
                        <input
                          type="number"
                          min="1"
                          max="13"
                          value={form.roomsDesired}
                          onChange={(e) => handleChange('roomsDesired', e.target.value)}
                          className="w-full h-[42px] px-3 rounded-lg border border-[#CBD9E2] bg-white text-[14px] text-[#08405D] tabular-nums focus:border-[#057FB3] focus:outline-none"
                        />
                      </label>
                      <label className="block">
                        <span className="text-[11.5px] font-semibold text-[#1E4F69] block mb-1">
                          Preferência
                        </span>
                        <div className="relative">
                          <Home className="w-4 h-4 text-[#0E5D82] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <select
                            value={form.roomPreference}
                            onChange={(e) => handleChange('roomPreference', e.target.value)}
                            className="w-full h-[42px] pl-9 pr-2 rounded-lg border border-[#CBD9E2] bg-white text-[13.5px] text-[#08405D] focus:border-[#057FB3] focus:outline-none"
                          >
                            {ROOM_PREFERENCE_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </label>
                      <label className="block">
                        <span className="text-[11.5px] font-semibold text-[#1E4F69] block mb-1">
                          Vai levar pet?
                        </span>
                        <select
                          value={form.hasPet}
                          onChange={(e) => handleChange('hasPet', e.target.value as 'Sim' | 'Não')}
                          className="w-full h-[42px] px-3 rounded-lg border border-[#CBD9E2] bg-white text-[14px] text-[#08405D] focus:border-[#057FB3] focus:outline-none"
                        >
                          <option value="Não">Não</option>
                          <option value="Sim">Sim</option>
                        </select>
                      </label>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3 items-center">
                      <input
                        type="text"
                        value={form.notes}
                        onChange={(e) => handleChange('notes', e.target.value)}
                        placeholder="Observações (opcional)"
                        className="w-full h-[42px] px-3.5 rounded-lg border border-[#CBD9E2] bg-white text-[14px] text-[#08405D] placeholder:text-[#6B8596] focus:border-[#057FB3] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="h-[42px] px-6 rounded-full bg-[#06405D] hover:bg-[#042E44] text-white text-[14px] font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>Gerar solicitação</span>
                      </button>
                    </div>
                  </div>
                )}

                {activeStep === 5 && (
                  <div className="rounded-xl bg-[#F1F8FB] border border-[#C6E2EE] px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-2.5 text-[#06405D]">
                      <CheckCircle2 className="w-5 h-5 text-[#057FB3] shrink-0 mt-0.5" />
                      <div className="text-[13.5px] leading-snug">
                        <p className="font-bold">Solicitação pronta para envio!</p>
                        <p className="text-[#26526A]">
                          {form.name.trim() ? `${form.name.trim()}, ` : ''}
                          sua mensagem completa com {totalPreview} pessoa(s) já está pronta para abrir no WhatsApp (47) 99135-4877.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={resetForm}
                        className="px-4 py-2 rounded-full border border-[#9CC5D8] text-[#06405D] text-[12.5px] font-semibold hover:bg-white transition-colors cursor-pointer"
                      >
                        Editar
                      </button>
                      <a
                        href={buildWhatsAppUrl(finalMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 rounded-full bg-[#06405D] hover:bg-[#042E44] text-white text-[13px] font-bold inline-flex items-center gap-2 whitespace-nowrap transition-colors"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>Abrir WhatsApp</span>
                      </a>
                    </div>
                  </div>
                )}

                {error && (
                  <p className="mt-2.5 text-[13px] font-medium text-[#B42318]" role="alert">
                    {error}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

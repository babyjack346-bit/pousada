import React, { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, X } from 'lucide-react';
import {
  INITIAL_BOOKING_LEAD,
  ROOM_PREFERENCE_OPTIONS,
  TRIP_TYPE_OPTIONS,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
  computeTotalGuests,
  formatWhatsAppLeadMessage,
  type BookingLeadData,
} from '../data/pousada';
import { WhatsAppIcon } from './Icons';

interface WhatsAppFilterModalProps {
  open: boolean;
  onClose: () => void;
}

export function WhatsAppFilterModal({ open, onClose }: WhatsAppFilterModalProps) {
  const [form, setForm] = useState<BookingLeadData>(INITIAL_BOOKING_LEAD);
  const [error, setError] = useState('');
  const [readyMessage, setReadyMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const updateField = <K extends keyof BookingLeadData>(field: K, value: BookingLeadData[K]) => {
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
    if (!form.name.trim()) {
      setError('Por favor, informe o nome do responsável.');
      return;
    }
    if (!form.phone.trim()) {
      setError('Por favor, informe o WhatsApp do responsável.');
      return;
    }
    const msg = formatWhatsAppLeadMessage(form);
    setReadyMessage(msg);
  };

  const handleCopy = async () => {
    if (!readyMessage) return;
    try {
      await navigator.clipboard.writeText(readyMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const totalPreview = computeTotalGuests(form.adults, form.children, form.totalGuests);
  const hasChildren = parseInt(form.children || '0', 10) > 0;
  const whatsappUrl = readyMessage ? buildWhatsAppUrl(readyMessage) : '#';

  const inputClass =
    'w-full h-[42px] px-3 rounded-lg border border-[#CBD9E2] bg-white text-[14px] text-[#08405D] placeholder:text-[#7490A1] focus:border-[#057FB3] focus:outline-none focus:ring-2 focus:ring-[#057FB3]/20 transition-colors';
  const labelClass = 'block text-[12px] font-semibold text-[#184862] mb-1';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#021E2E]/78 backdrop-blur-sm p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-filter-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[680px] max-h-[92vh] overflow-y-auto rounded-2xl bg-[#FAF8F4] shadow-2xl border border-[#07405C]/15"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 bg-[#06405D] text-white px-5 sm:px-7 py-4 border-b border-white/10">
          <div>
            <h2
              id="whatsapp-filter-title"
              className="font-serif text-[22px] sm:text-[25px] font-bold leading-tight"
            >
              Consultar Reserva no WhatsApp
            </h2>
            <p className="text-[13px] text-white/85 mt-0.5">
              Preencha os dados da sua viagem antes de iniciar o atendimento ({WHATSAPP_DISPLAY}).
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/12 hover:bg-white/22 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            aria-label="Fechar janela"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="px-5 sm:px-7 py-5 sm:py-6">
          {!readyMessage ? (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* DADOS DO RESPONSÁVEL */}
              <div>
                <h3 className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#057FB3] pb-1.5 border-b border-[#D9E5EC] mb-3">
                  Dados do Responsável
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="modal-name" className={labelClass}>
                      Nome *
                    </label>
                    <input
                      id="modal-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      placeholder="Seu nome completo"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="modal-phone" className={labelClass}>
                      WhatsApp *
                    </label>
                    <input
                      id="modal-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="(47) 99999-9999"
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              {/* DADOS DA VIAGEM */}
              <div>
                <h3 className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#057FB3] pb-1.5 border-b border-[#D9E5EC] mb-3">
                  Dados da Viagem
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="modal-checkin" className={labelClass}>
                      Entrada
                    </label>
                    <input
                      id="modal-checkin"
                      type="date"
                      value={form.checkIn}
                      onChange={(e) => updateField('checkIn', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="modal-checkout" className={labelClass}>
                      Saída
                    </label>
                    <input
                      id="modal-checkout"
                      type="date"
                      value={form.checkOut}
                      onChange={(e) => updateField('checkOut', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="modal-adults" className={labelClass}>
                      Adultos
                    </label>
                    <input
                      id="modal-adults"
                      type="number"
                      min="0"
                      max="49"
                      value={form.adults}
                      onChange={(e) => updateField('adults', e.target.value)}
                      className={`${inputClass} tabular-nums`}
                    />
                  </div>
                  <div>
                    <label htmlFor="modal-children" className={labelClass}>
                      Crianças
                    </label>
                    <input
                      id="modal-children"
                      type="number"
                      min="0"
                      max="49"
                      value={form.children}
                      onChange={(e) => updateField('children', e.target.value)}
                      className={`${inputClass} tabular-nums`}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="modal-ages" className={labelClass}>
                      Idades das crianças {hasChildren ? '' : '(se houver)'}
                    </label>
                    <input
                      id="modal-ages"
                      type="text"
                      value={form.childrenAges}
                      onChange={(e) => updateField('childrenAges', e.target.value)}
                      placeholder="Ex: 5, 8 e 11 anos"
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              {/* TIPO DE VIAGEM & HOSPEDAGEM */}
              <div>
                <h3 className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#057FB3] pb-1.5 border-b border-[#D9E5EC] mb-3">
                  Tipo de Viagem e Hospedagem
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="modal-trip-type" className={labelClass}>
                      Tipo de viagem
                    </label>
                    <select
                      id="modal-trip-type"
                      value={form.tripType}
                      onChange={(e) => updateField('tripType', e.target.value)}
                      className={inputClass}
                    >
                      {TRIP_TYPE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="modal-total" className={labelClass}>
                      Quantidade de pessoas (Total)
                    </label>
                    <input
                      id="modal-total"
                      type="number"
                      min="1"
                      max="49"
                      value={totalPreview}
                      onChange={(e) => updateField('totalGuests', e.target.value)}
                      className={`${inputClass} tabular-nums font-semibold`}
                    />
                  </div>
                  <div>
                    <label htmlFor="modal-rooms" className={labelClass}>
                      Quartos desejados
                    </label>
                    <input
                      id="modal-rooms"
                      type="number"
                      min="1"
                      max="13"
                      value={form.roomsDesired}
                      onChange={(e) => updateField('roomsDesired', e.target.value)}
                      placeholder="Ex: 3"
                      className={`${inputClass} tabular-nums`}
                    />
                  </div>
                  <div>
                    <label htmlFor="modal-pref" className={labelClass}>
                      Preferência de quartos
                    </label>
                    <select
                      id="modal-pref"
                      value={form.roomPreference}
                      onChange={(e) => updateField('roomPreference', e.target.value)}
                      className={inputClass}
                    >
                      {ROOM_PREFERENCE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <span className={labelClass}>Vai levar pet?</span>
                    <div className="flex items-center gap-3 mt-1">
                      {(['Não', 'Sim'] as const).map((choice) => {
                        const selected = form.hasPet === choice;
                        return (
                          <button
                            key={choice}
                            type="button"
                            onClick={() => updateField('hasPet', choice)}
                            className={`px-5 py-2 rounded-full text-[13.5px] font-semibold border transition-all cursor-pointer ${
                              selected
                                ? 'bg-[#06405D] text-white border-[#06405D]'
                                : 'bg-white text-[#184862] border-[#CBD9E2] hover:border-[#057FB3]'
                            }`}
                          >
                            {choice}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* OBSERVAÇÕES */}
              <div>
                <label htmlFor="modal-notes" className={labelClass}>
                  Observações
                </label>
                <textarea
                  id="modal-notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => updateField('notes', e.target.value)}
                  placeholder="Ex: horário previsto de chegada, ônibus de excursão, necessidade de camas específicas..."
                  className="w-full p-3 rounded-lg border border-[#CBD9E2] bg-white text-[14px] text-[#08405D] placeholder:text-[#7490A1] focus:border-[#057FB3] focus:outline-none focus:ring-2 focus:ring-[#057FB3]/20 transition-colors resize-y"
                />
              </div>

              {error && (
                <p className="text-[13px] font-semibold text-[#B42318]" role="alert">
                  {error}
                </p>
              )}

              <div className="pt-1 flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="h-[44px] px-5 rounded-full border border-[#CBD9E2] bg-white text-[#06405D] text-[13.5px] font-semibold hover:bg-[#EFF5F8] transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="h-[44px] px-7 rounded-full bg-gradient-to-b from-[#EED286] to-[#DFBC63] hover:from-[#F2D993] hover:to-[#E4C26B] text-[#073A54] text-[13.5px] font-bold inline-flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Revisar e Ir para o WhatsApp</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="rounded-xl bg-white border border-[#C6DCE7] p-4 sm:p-5">
                <p className="text-[13px] font-bold text-[#057FB3] uppercase tracking-[0.06em] mb-2">
                  Mensagem pronta para envio
                </p>
                <pre className="whitespace-pre-wrap font-sans text-[13.5px] text-[#08405D] leading-[1.55] max-h-[300px] overflow-y-auto">
                  {readyMessage}
                </pre>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setReadyMessage(null)}
                    className="h-[44px] px-4 rounded-full border border-[#CBD9E2] bg-white text-[#06405D] text-[13px] font-semibold hover:bg-[#EFF5F8] transition-colors cursor-pointer"
                  >
                    Editar dados
                  </button>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="h-[44px] px-4 rounded-full border border-[#CBD9E2] bg-white text-[#06405D] text-[13px] font-semibold inline-flex items-center gap-1.5 hover:bg-[#EFF5F8] transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4 text-[#0A7F4F]" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'Copiado!' : 'Copiar texto'}</span>
                  </button>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-[46px] px-7 rounded-full bg-[#06405D] hover:bg-[#042E44] text-white text-[14px] font-bold inline-flex items-center justify-center gap-2 shadow-md transition-colors whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Abrir no WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

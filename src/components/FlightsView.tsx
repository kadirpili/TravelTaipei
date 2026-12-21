import React, { useState } from 'react';
import { FLIGHT_BOOKING, FlightSegment } from '../data/flightsData';
import { Language } from '../data/translationsRu';
import {
  AlertTriangle,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  CreditCard,
  ExternalLink,
  FileText,
  Info,
  Mail,
  Phone,
  Plane,
  PlaneLanding,
  PlaneTakeoff,
  ShieldAlert,
  Users,
} from 'lucide-react';

interface FlightsViewProps {
  lang: Language;
  onFocusHomeBase?: () => void;
}

export const FlightsView: React.FC<FlightsViewProps> = ({ lang, onFocusHomeBase }) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showTerms, setShowTerms] = useState(false);

  const outboundSegments = FLIGHT_BOOKING.segments.filter((s) => s.direction === 'outbound');
  const returnSegments = FLIGHT_BOOKING.segments.filter((s) => s.direction === 'return');

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Ignore clipboard errors in restricted browsers
    }
  };

  const renderSegmentCard = (seg: FlightSegment) => (
    <div key={seg.id} className="space-y-2">
      <div className="rounded-xl border border-slate-200/90 bg-slate-50/60 p-3.5 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-200/70">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-md bg-slate-900 px-2 py-0.5 text-xs font-bold text-white font-mono-num">
              <Plane className="w-3 h-3" />
              {seg.flightNumber}
            </span>
            <span className="text-xs font-semibold text-slate-700">
              {seg.airline} · {seg.cabinClass}
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1 text-slate-600 font-medium">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              {lang === 'ru' ? seg.durationRu : seg.durationEn}
            </span>
            <span className="rounded bg-amber-100/90 px-1.5 py-0.5 font-mono-num font-bold text-amber-900">
              PNR: {seg.pnr}
            </span>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-3">
          {/* Departure */}
          <div className="space-y-0.5">
            <div className="text-[11px] font-medium uppercase tracking-wide text-slate-500 flex items-center gap-1">
              <PlaneTakeoff className="w-3 h-3 text-teal-700" />
              {lang === 'ru' ? 'Вылет (местн. время)' : 'Departure (Local)'}
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-slate-900 font-mono-num">
                {seg.departureTime}
              </span>
              <span className="text-xs font-semibold text-slate-700">
                {lang === 'ru' ? seg.departureDateRu : seg.departureDateEn}
              </span>
            </div>
            <div className="text-sm font-bold text-slate-900">
              {lang === 'ru' ? seg.departureCityRu : seg.departureCityEn} ({seg.departureCode})
            </div>
            <div className="text-xs text-slate-500">{seg.departureTerminal}</div>
          </div>

          {/* Arrow Divider */}
          <div className="hidden sm:flex flex-col items-center px-2 text-slate-300">
            <div className="w-16 h-px bg-slate-300" />
            <span className="text-[10px] font-mono-num text-slate-500 mt-1">
              {lang === 'ru' ? seg.durationRu : seg.durationEn}
            </span>
          </div>

          {/* Arrival */}
          <div className="space-y-0.5 sm:text-right">
            <div className="text-[11px] font-medium uppercase tracking-wide text-slate-500 flex items-center sm:justify-end gap-1">
              <PlaneLanding className="w-3 h-3 text-amber-700" />
              {lang === 'ru' ? 'Прилёт (местн. время)' : 'Arrival (Local)'}
            </div>
            <div className="flex items-baseline sm:justify-end gap-2">
              <span className="text-xl font-bold text-slate-900 font-mono-num">
                {seg.arrivalTime}
              </span>
              <span className="text-xs font-semibold text-slate-700">
                {lang === 'ru' ? seg.arrivalDateRu : seg.arrivalDateEn}
              </span>
            </div>
            <div className="text-sm font-bold text-slate-900">
              {lang === 'ru' ? seg.arrivalCityRu : seg.arrivalCityEn} ({seg.arrivalCode})
            </div>
            <div className="text-xs text-slate-500">{seg.arrivalTerminal}</div>
          </div>
        </div>
      </div>

      {seg.layoverAfterEn && (
        <div
          className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium border ${
            seg.layoverWarning
              ? 'bg-amber-50 border-amber-200 text-amber-900'
              : 'bg-slate-100/80 border-slate-200 text-slate-700'
          }`}
        >
          {seg.layoverWarning ? (
            <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-amber-700" />
          ) : (
            <Clock className="w-3.5 h-3.5 shrink-0 text-slate-500" />
          )}
          <span>{lang === 'ru' ? seg.layoverAfterRu : seg.layoverAfterEn}</span>
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-4">
      {/* Header & Reference Notice */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-amber-800 flex items-center gap-1.5">
              <Plane className="w-3.5 h-3.5" />
              {lang === 'ru'
                ? 'Подтверждённая бронь авиабилетов · Farera / Air China'
                : 'Confirmed Flight Booking · Farera / Air China'}
            </p>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5">
              {lang === 'ru'
                ? 'Алматы (ALA) ⇄ Тайбэй (TPE)'
                : 'Almaty (ALA) ⇄ Taipei Taoyuan (TPE)'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {lang === 'ru'
                ? '21 дек. 2026 – 06 янв. 2027 · 3 пассажира · Эконом-класс'
                : '21 Dec 2026 – 06 Jan 2027 · 3 Passengers · Economy Class'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {onFocusHomeBase && (
              <button
                type="button"
                onClick={onFocusHomeBase}
                className="min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold bg-teal-50 border border-teal-200 text-teal-900 hover:bg-teal-100 transition-colors"
              >
                {lang === 'ru' ? 'Жильё на карте' : 'Show Stay on Map'}
              </button>
            )}
            <a
              href={FLIGHT_BOOKING.manageBookingUrl}
              target="_blank"
              rel="noreferrer"
              className="min-h-[34px] inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-colors"
            >
              <span>{lang === 'ru' ? 'Farera MyArea' : 'Farera MyArea'}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        <div className="flex items-start gap-2 rounded-xl border border-sky-200 bg-sky-50/90 px-3 py-2.5 text-xs text-sky-950">
          <Info className="w-4 h-4 shrink-0 text-sky-700 mt-0.5" />
          <span>
            {lang === 'ru'
              ? 'Этот документ не является финальным билетом/посадочным талоном и служит только для справки. Пройдите регистрацию в аэропорту или на сайте Air China.'
              : 'This summary is not the final boarding pass and is for reference purposes only. Passengers must check in at the airport or on Air China’s website.'}
          </span>
        </div>

        {/* Key Booking Identifiers */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
          <button
            type="button"
            onClick={() => handleCopy('pnr', FLIGHT_BOOKING.pnr)}
            className="text-left rounded-xl border border-slate-200 bg-slate-50 p-2.5 hover:bg-slate-100 transition-colors"
          >
            <div className="text-[11px] font-medium text-slate-500">
              {lang === 'ru' ? 'Код брони (PNR)' : 'PNR Code'}
            </div>
            <div className="mt-0.5 flex items-center justify-between gap-1">
              <span className="font-mono-num text-sm font-bold text-slate-900">
                {FLIGHT_BOOKING.pnr}
              </span>
              {copiedKey === 'pnr' ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-slate-400" />
              )}
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleCopy('order', FLIGHT_BOOKING.orderId)}
            className="text-left rounded-xl border border-slate-200 bg-slate-50 p-2.5 hover:bg-slate-100 transition-colors"
          >
            <div className="text-[11px] font-medium text-slate-500">
              {lang === 'ru' ? 'Заказ Farera' : 'Farera Order ID'}
            </div>
            <div className="mt-0.5 flex items-center justify-between gap-1">
              <span className="font-mono-num text-sm font-bold text-slate-900">
                {FLIGHT_BOOKING.orderId}
              </span>
              {copiedKey === 'order' ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-slate-400" />
              )}
            </div>
          </button>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5">
            <div className="text-[11px] font-medium text-slate-500 flex items-center gap-1">
              <CreditCard className="w-3 h-3" />
              {lang === 'ru' ? 'Стоимость' : 'Total Paid'}
            </div>
            <div className="mt-0.5 font-mono-num text-sm font-bold text-slate-900">
              {FLIGHT_BOOKING.originalPrice}
            </div>
            <div className="text-[10px] text-slate-500">
              {FLIGHT_BOOKING.paymentMethod} ·{' '}
              {lang === 'ru'
                ? FLIGHT_BOOKING.transactionDateRu
                : FLIGHT_BOOKING.transactionDateEn}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5">
            <div className="text-[11px] font-medium text-slate-500">
              {lang === 'ru' ? 'Контакт' : 'Contact'}
            </div>
            <div className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-800 truncate">
              <Mail className="w-3 h-3 shrink-0 text-slate-400" />
              <span className="truncate">{FLIGHT_BOOKING.contactEmail}</span>
            </div>
            <div className="flex items-center gap-1 text-[11px] text-slate-800 font-mono-num">
              <Phone className="w-3 h-3 shrink-0 text-slate-400" />
              <span>{FLIGHT_BOOKING.contactPhone}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Outbound Flights */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
            <PlaneTakeoff className="w-4 h-4 text-teal-700" />
            {lang === 'ru'
              ? 'Туда: Алматы → Пекин → Тайбэй'
              : 'Outbound: Almaty → Beijing → Taipei'}
          </h3>
          <span className="text-xs font-medium text-teal-800 bg-teal-50 border border-teal-200 rounded-full px-2.5 py-0.5">
            {lang === 'ru' ? '21–22 дек. 2026' : '21–22 Dec 2026'}
          </span>
        </div>
        <div className="space-y-3">{outboundSegments.map(renderSegmentCard)}</div>
      </div>

      {/* Return Flights */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
            <PlaneLanding className="w-4 h-4 text-amber-700" />
            {lang === 'ru'
              ? 'Обратно: Тайбэй → Пекин → Алматы'
              : 'Return: Taipei → Beijing → Almaty'}
          </h3>
          <span className="text-xs font-medium text-amber-900 bg-amber-50 border border-amber-200 rounded-full px-2.5 py-0.5">
            {lang === 'ru' ? '05–06 янв. 2027' : '05–06 Jan 2027'}
          </span>
        </div>
        <div className="space-y-3">{returnSegments.map(renderSegmentCard)}</div>
      </div>

      {/* Passengers */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 space-y-3">
        <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
          <Users className="w-4 h-4 text-slate-700" />
          {lang === 'ru'
            ? `Пассажиры (${FLIGHT_BOOKING.passengers.length})`
            : `Passengers (${FLIGHT_BOOKING.passengers.length})`}
        </h3>
        <div className="divide-y divide-slate-100">
          {FLIGHT_BOOKING.passengers.map((p) => (
            <div
              key={p.fullName}
              className="py-2.5 first:pt-0 last:pb-0 flex flex-wrap items-center justify-between gap-2"
            >
              <div>
                <div className="text-sm font-bold text-slate-900">{p.fullName}</div>
                <div className="text-xs text-slate-500">
                  {lang === 'ru' ? p.birthdayRu : p.birthdayEn} ·{' '}
                  {lang === 'ru' ? p.ageAtTravelRu : p.ageAtTravelEn}
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-xs">
                <span className="rounded-full bg-slate-100 border border-slate-200 px-2.5 py-0.5 font-semibold text-slate-700">
                  {lang === 'ru' ? p.typeRu : p.typeEn}
                </span>
                <span className="rounded-full bg-slate-100 border border-slate-200 px-2.5 py-0.5 font-medium text-slate-600">
                  {lang === 'ru' ? p.genderRu : p.genderEn}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Important Reminders & Expandable Terms */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 space-y-3">
        <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-700" />
          {lang === 'ru' ? 'Важные напоминания пассажирам' : 'Traveler Responsibilities & Reminders'}
        </h3>
        <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-disc pl-5">
          {(lang === 'ru' ? FLIGHT_BOOKING.remindersRu : FLIGHT_BOOKING.remindersEn).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setShowTerms((prev) => !prev)}
            className="w-full flex items-center justify-between gap-2 text-left text-xs font-semibold text-slate-700 hover:text-slate-900 py-1"
          >
            <span className="inline-flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-slate-500" />
              {lang === 'ru'
                ? 'Условия Farera / MicroSignals и сборы за изменения'
                : 'Farera / MicroSignals Terms & Service Fees'}
            </span>
            {showTerms ? (
              <ChevronUp className="w-4 h-4 text-slate-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400" />
            )}
          </button>

          {showTerms && (
            <div className="mt-2.5 space-y-3 rounded-xl bg-slate-50 border border-slate-200/80 p-3 text-xs text-slate-700">
              <div>
                <div className="font-bold text-slate-900 mb-1">
                  {lang === 'ru' ? 'Ключевые условия бронирования' : 'Key Booking Terms'}
                </div>
                <ul className="space-y-1 list-disc pl-4">
                  {(lang === 'ru'
                    ? FLIGHT_BOOKING.termsHighlightsRu
                    : FLIGHT_BOOKING.termsHighlightsEn
                  ).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="font-bold text-slate-900 mb-1">
                  {lang === 'ru' ? 'Сервисные сборы Farera' : 'Farera Service Fees'}
                </div>
                <ul className="space-y-1 list-disc pl-4">
                  {(lang === 'ru' ? FLIGHT_BOOKING.serviceFeesRu : FLIGHT_BOOKING.serviceFeesEn).map(
                    (item) => (
                      <li key={item}>{item}</li>
                    )
                  )}
                </ul>
              </div>
              <a
                href={FLIGHT_BOOKING.termsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-amber-800 hover:underline"
              >
                {lang === 'ru'
                  ? 'Полные условия (docs.farera.com/terms)'
                  : 'Full Terms & Conditions (docs.farera.com/terms)'}
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export interface FlightSegment {
  id: string;
  direction: 'outbound' | 'return';
  legNumber: number;
  airline: string;
  flightNumber: string;
  cabinClass: string;
  pnr: string;
  departureCityEn: string;
  departureCityRu: string;
  departureCode: string;
  departureTerminal: string;
  departureDateEn: string;
  departureDateRu: string;
  departureTime: string;
  arrivalCityEn: string;
  arrivalCityRu: string;
  arrivalCode: string;
  arrivalTerminal: string;
  arrivalDateEn: string;
  arrivalDateRu: string;
  arrivalTime: string;
  durationEn: string;
  durationRu: string;
  layoverAfterEn?: string;
  layoverAfterRu?: string;
  layoverWarning?: boolean;
}

export interface FlightPassenger {
  fullName: string;
  typeEn: string;
  typeRu: string;
  genderEn: string;
  genderRu: string;
  birthdayEn: string;
  birthdayRu: string;
  ageAtTravelEn: string;
  ageAtTravelRu: string;
}

export interface FlightBookingInfo {
  agency: string;
  operatorLegalName: string;
  orderId: string;
  pnr: string;
  contactEmail: string;
  contactPhone: string;
  originalPrice: string;
  paymentMethod: string;
  transactionDateEn: string;
  transactionDateRu: string;
  manageBookingUrl: string;
  termsUrl: string;
  segments: FlightSegment[];
  passengers: FlightPassenger[];
  remindersEn: string[];
  remindersRu: string[];
  termsHighlightsEn: string[];
  termsHighlightsRu: string[];
  serviceFeesEn: string[];
  serviceFeesRu: string[];
}

export const FLIGHT_BOOKING: FlightBookingInfo = {
  agency: 'Farera',
  operatorLegalName: 'MicroSignals, Inc.',
  orderId: '25008047',
  pnr: 'NKGH0S',
  contactEmail: 'elnurabdimanapkyzy@gmail.com',
  contactPhone: '+996 0505 231 267',
  originalPrice: 'USD 1,548.81',
  paymentMethod: 'VISA',
  transactionDateEn: 'Sat, Oct 31, 2026 / 16:09',
  transactionDateRu: 'Сб, 31 окт. 2026 / 16:09',
  manageBookingUrl: 'https://farera.com',
  termsUrl: 'https://docs.farera.com/terms',
  segments: [
    {
      id: 'ca-800-ala-pek',
      direction: 'outbound',
      legNumber: 1,
      airline: 'Air China',
      flightNumber: 'CA 800',
      cabinClass: 'Economy',
      pnr: 'NKGH0S',
      departureCityEn: 'Almaty',
      departureCityRu: 'Алматы',
      departureCode: 'ALA',
      departureTerminal: 'Terminal 2',
      departureDateEn: '21 Dec 2026',
      departureDateRu: '21 дек. 2026',
      departureTime: '21:20',
      arrivalCityEn: 'Beijing',
      arrivalCityRu: 'Пекин',
      arrivalCode: 'PEK',
      arrivalTerminal: 'Terminal 3',
      arrivalDateEn: '22 Dec 2026',
      arrivalDateRu: '22 дек. 2026',
      arrivalTime: '05:20',
      durationEn: '5h 00m',
      durationRu: '5ч',
      layoverAfterEn: '2h 50m layover in Beijing (PEK) Terminal 3',
      layoverAfterRu: 'Пересадка в Пекине (PEK), Терминал 3 — 2ч 50м',
    },
    {
      id: 'ca-185-pek-tpe',
      direction: 'outbound',
      legNumber: 2,
      airline: 'Air China',
      flightNumber: 'CA 185',
      cabinClass: 'Economy',
      pnr: 'NKGH0S',
      departureCityEn: 'Beijing',
      departureCityRu: 'Пекин',
      departureCode: 'PEK',
      departureTerminal: 'Terminal 3',
      departureDateEn: '22 Dec 2026',
      departureDateRu: '22 дек. 2026',
      departureTime: '08:10',
      arrivalCityEn: 'Taipei Taoyuan',
      arrivalCityRu: 'Тайбэй Таоюань',
      arrivalCode: 'TPE',
      arrivalTerminal: 'Terminal 2',
      arrivalDateEn: '22 Dec 2026',
      arrivalDateRu: '22 дек. 2026',
      arrivalTime: '11:40',
      durationEn: '3h 30m',
      durationRu: '3ч 30м',
    },
    {
      id: 'ca-190-tpe-pek',
      direction: 'return',
      legNumber: 1,
      airline: 'Air China',
      flightNumber: 'CA 190',
      cabinClass: 'Economy',
      pnr: 'NKGH0S',
      departureCityEn: 'Taipei Taoyuan',
      departureCityRu: 'Тайбэй Таоюань',
      departureCode: 'TPE',
      departureTerminal: 'Terminal 2',
      departureDateEn: '05 Jan 2027',
      departureDateRu: '05 янв. 2027',
      departureTime: '18:45',
      arrivalCityEn: 'Beijing',
      arrivalCityRu: 'Пекин',
      arrivalCode: 'PEK',
      arrivalTerminal: 'Terminal 3',
      arrivalDateEn: '05 Jan 2027',
      arrivalDateRu: '05 янв. 2027',
      arrivalTime: '22:20',
      durationEn: '3h 35m',
      durationRu: '3ч 35м',
      layoverAfterEn: '18h 45m overnight layover in Beijing (PEK) Terminal 3 — verify transit visa / hotel options',
      layoverAfterRu: 'Ночная пересадка в Пекине (PEK), Терминал 3 — 18ч 45м (проверьте транзитную визу / отель)',
      layoverWarning: true,
    },
    {
      id: 'ca-799-pek-ala',
      direction: 'return',
      legNumber: 2,
      airline: 'Air China',
      flightNumber: 'CA 799',
      cabinClass: 'Economy',
      pnr: 'NKGH0S',
      departureCityEn: 'Beijing',
      departureCityRu: 'Пекин',
      departureCode: 'PEK',
      departureTerminal: 'Terminal 3',
      departureDateEn: '06 Jan 2027',
      departureDateRu: '06 янв. 2027',
      departureTime: '17:05',
      arrivalCityEn: 'Almaty',
      arrivalCityRu: 'Алматы',
      arrivalCode: 'ALA',
      arrivalTerminal: 'Terminal 2',
      arrivalDateEn: '06 Jan 2027',
      arrivalDateRu: '06 янв. 2027',
      arrivalTime: '20:10',
      durationEn: '6h 05m',
      durationRu: '6ч 5м',
    },
  ],
  passengers: [
    {
      fullName: 'Elnura Abdimanap Kyzy',
      typeEn: 'Adult',
      typeRu: 'Взрослый',
      genderEn: 'Female',
      genderRu: 'Женский',
      birthdayEn: '13 May 1991',
      birthdayRu: '13 мая 1991',
      ageAtTravelEn: '35 y.o. at time of travel',
      ageAtTravelRu: '35 лет на момент перелёта',
    },
    {
      fullName: 'Rafiia Zholdubaeva',
      typeEn: 'Child',
      typeRu: 'Ребёнок',
      genderEn: 'Female',
      genderRu: 'Женский',
      birthdayEn: '14 Jun 2015',
      birthdayRu: '14 июн. 2015',
      ageAtTravelEn: '11 y.o. at time of travel',
      ageAtTravelRu: '11 лет на момент перелёта',
    },
    {
      fullName: 'Rayana Narmamatova',
      typeEn: 'Child',
      typeRu: 'Ребёнок',
      genderEn: 'Female',
      genderRu: 'Женский',
      birthdayEn: '07 Apr 2015',
      birthdayRu: '07 апр. 2015',
      ageAtTravelEn: '11 y.o. at time of travel',
      ageAtTravelRu: '11 лет на момент перелёта',
    },
  ],
  remindersEn: [
    'This summary is for reference only and is NOT a boarding pass. Check in online or at the airport counter with Air China.',
    'Arrive at the airport at least 3 hours before scheduled departure (online check-in may not be available for every segment).',
    'Reconfirm flight schedule and terminals directly on Air China’s website at least 3 days before departure.',
    'Verify baggage allowances and fees directly with Air China to avoid unexpected charges.',
    'Ensure valid passports, entry visas, and transit visas (especially for the overnight layover in Beijing PEK on Jan 5–6).',
    'Tickets must be flown in exact booked sequence — skipping an outbound leg can cancel remaining return segments without refund.',
  ],
  remindersRu: [
    'Этот документ носит справочный характер и НЕ является посадочным талоном. Регистрация проходит в аэропорту или на сайте Air China.',
    'Приезжайте в аэропорт минимум за 3 часа до вылета (онлайн-регистрация доступна не на всех сегментах).',
    'Перепроверяйте расписание и терминалы на сайте Air China минимум за 3 дня до вылета.',
    'Уточните нормы провоза багажа и сборы на сайте Air China во избежание доплат.',
    'Проверьте наличие загранпаспортов, виз и транзитных виз (особенно для ночной пересадки в Пекине PEK 5–6 янв.).',
    'Сегменты нужно использовать строго по порядку — пропуск первого рейса может привести к отмене всего билета без возврата.',
  ],
  termsHighlightsEn: [
    'Farera (MicroSignals, Inc.) acts as an intermediary; flights are operated and governed by Air China policies.',
    'Change or cancellation requests must be submitted at least 5 business days before departure (otherwise contact the airline directly).',
    'Manage your booking or submit a support ticket in MyArea at farera.com using Order ID 25008047 and your email.',
    'Airline fare differences and additional carrier fees are the passenger’s responsibility. Avoid initiating credit card chargebacks to prevent booking cancellation.',
    'All times shown are local to each respective departure/arrival airport.',
  ],
  termsHighlightsRu: [
    'Farera (MicroSignals, Inc.) выступает посредником; перелёты выполняет авиакомпания Air China по своим правилам.',
    'Запросы на изменение или отмену через Farera нужно подавать минимум за 5 рабочих дней до вылета (иначе обращайтесь напрямую в авиакомпанию).',
    'Управление бронированием и обращения в поддержку — в разделе MyArea на farera.com (по Order ID 25008047 и email).',
    'Разница в тарифах и сборы авиакомпании оплачиваются отдельно. Не инициируйте чарджбэк по карте, чтобы избежать аннулирования брони.',
    'Все указанные времена — местные для соответствующих аэропортов вылета и прилёта.',
  ],
  serviceFeesEn: [
    'Flight cancellation requested by customer: $150 (or €150 / £130) per request (non-refundable mediation fee).',
    'Flight changes requested before departure: $150 (or €150 / £130) per request (plus airline fees/fare differences).',
    'If a refund is recovered, recovered balances are held for 12 months after deducting service fees.',
  ],
  serviceFeesRu: [
    'Отмена рейса по инициативе клиента: $150 (или €150 / £130) за запрос (невозвратный сервисный сбор посредника).',
    'Изменение рейса до вылета: $150 (или €150 / £130) за запрос (плюс сборы и разница тарифов авиакомпании).',
    'При возврате средств остаток после вычета сервисного сбора хранится 12 месяцев.',
  ],
};

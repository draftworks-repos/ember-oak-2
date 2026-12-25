import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { RESTAURANT_CONFIG } from '../../data/config';
import {
  buildQuickReserveMessage,
  buildWhatsAppUrl,
  getTodayIsoDate,
} from '../../utils/whatsapp';

const TIME_SLOTS = [
  '12:30 PM',
  '1:30 PM',
  '6:30 PM',
  '7:30 PM',
  '8:30 PM',
  '9:30 PM',
];

const GUEST_OPTIONS = ['2 guests', '3 guests', '4 guests', '6 guests', '8 guests', '10+ guests'];

export function QuickReserveStrip() {
  const [date, setDate] = useState(getTodayIsoDate());
  const [time, setTime] = useState('7:30 PM');
  const [guests, setGuests] = useState('2 guests');

  const whatsappUrl = buildWhatsAppUrl(
    RESTAURANT_CONFIG.whatsappNumber,
    buildQuickReserveMessage(date || 'a convenient date', time, guests)
  );

  return (
    <section aria-labelledby="quick-reserve-heading" className="py-16 sm:py-24 bg-[#FBF4E6]">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="rounded-[32px] bg-[#F3DACB] px-6 py-10 sm:px-12 sm:py-12 shadow-[0_24px_60px_-28px_rgba(20,55,44,0.2)]">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between mb-8">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#B53D24]">
                Quick table request
              </p>
              <h2
                id="quick-reserve-heading"
                className="font-display mt-2 text-3xl sm:text-4xl text-[#14372C]"
              >
                Save a warm seat tonight
              </h2>
            </div>
            <p className="text-sm text-[#564D44]">
              Opens WhatsApp with your details ready to send.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 items-end">
            <label className="block">
              <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#14372C] mb-2">
                Date
              </span>
              <input
                type="date"
                value={date}
                min={getTodayIsoDate()}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-full bg-[#FBF4E6] px-5 py-3.5 text-sm font-medium text-[#1E1A16] shadow-xs"
              />
            </label>

            <label className="block">
              <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#14372C] mb-2">
                Time
              </span>
              <div className="relative">
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full appearance-none rounded-full bg-[#FBF4E6] pl-5 pr-10 py-3.5 text-sm font-medium text-[#1E1A16] shadow-xs"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#564D44]"
                  aria-hidden="true"
                />
              </div>
            </label>

            <label className="block">
              <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#14372C] mb-2">
                Guests
              </span>
              <div className="relative">
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full appearance-none rounded-full bg-[#FBF4E6] pl-5 pr-10 py-3.5 text-sm font-medium text-[#1E1A16] shadow-xs"
                >
                  {GUEST_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#564D44]"
                  aria-hidden="true"
                />
              </div>
            </label>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#B53D24] px-6 text-sm font-semibold text-[#FBF4E6] hover:bg-[#96301B] active:scale-[0.97] transition-all shadow-[0_10px_24px_-8px_rgba(181,61,36,0.45)] whitespace-nowrap"
            >
              <FaWhatsapp className="h-4 w-4 shrink-0" />
              <span>Send on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

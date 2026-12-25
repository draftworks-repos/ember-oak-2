import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, ChevronDown, Copy } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { DINING_SPACES, OCCASIONS } from '../data/menu';
import { RESTAURANT_CONFIG } from '../data/config';
import {
  buildReservationMessage,
  buildWhatsAppUrl,
  getTodayIsoDate,
  validateReservation,
  type ReservationErrors,
  type ReservationInput,
} from '../utils/whatsapp';
import { AssetImage } from '../components/AssetImage';

const TIME_SLOTS = [
  '11:30 AM',
  '12:30 PM',
  '1:30 PM',
  '2:30 PM',
  '6:00 PM',
  '6:30 PM',
  '7:00 PM',
  '7:30 PM',
  '8:00 PM',
  '8:30 PM',
  '9:00 PM',
  '9:30 PM',
  '10:00 PM',
];

export function ReservePage() {
  const [searchParams] = useSearchParams();
  const initialSpaceParam = searchParams.get('space') ?? '';
  const matchedSpace = DINING_SPACES.find((s) => s.id === initialSpaceParam);
  const initialOccasion = searchParams.get('occasion') ?? '';

  const [form, setForm] = useState<ReservationInput>({
    name: '',
    phone: '',
    email: '',
    date: getTodayIsoDate(),
    time: '7:30 PM',
    guests: '2',
    space: matchedSpace?.name ?? DINING_SPACES[0].name,
    occasion: initialOccasion || '',
    notes: '',
  });
  const [errors, setErrors] = useState<ReservationErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedSpaceObj = useMemo(
    () => DINING_SPACES.find((s) => s.name === form.space) ?? DINING_SPACES[0],
    [form.space]
  );

  const whatsappUrl = useMemo(
    () =>
      submittedMessage
        ? buildWhatsAppUrl(RESTAURANT_CONFIG.whatsappNumber, submittedMessage)
        : '',
    [submittedMessage]
  );

  const updateField = <K extends keyof ReservationInput>(key: K, value: ReservationInput[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (submittedMessage) {
      setSubmittedMessage(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateReservation(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedMessage(null);
      return;
    }
    setErrors({});
    const msg = buildReservationMessage(form);
    setSubmittedMessage(msg);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="pt-28 pb-20 sm:pt-36 sm:pb-28 bg-[#FBF4E6]">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left editorial column */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#B53D24]">
              Reservations
            </p>
            <h1 className="font-display text-4xl sm:text-5xl text-[#14372C] leading-[1.06] tracking-tight">
              Reserve your table
            </h1>
            <p className="text-base leading-relaxed text-[#564D44]">
              Share your preferred date, time, and seating space below. Once validated, your
              request is formatted for WhatsApp so our host desk can confirm promptly.
            </p>

            <div className="arch-frame overflow-hidden aspect-[4/3] w-full shadow-[0_22px_48px_-20px_rgba(20,55,44,0.22)]">
              <AssetImage
                key={selectedSpaceObj.assetKey}
                assetKey={selectedSpaceObj.assetKey}
                alt={selectedSpaceObj.name}
                loading="eager"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="space-y-1 text-sm text-[#564D44]">
              <p className="font-display text-xl text-[#14372C]">{selectedSpaceObj.name}</p>
              <p>{selectedSpaceObj.subtitle} · {selectedSpaceObj.capacity}</p>
              <p className="pt-2">Open {RESTAURANT_CONFIG.hours.display}</p>
            </div>
          </div>

          {/* Right form column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[32px] bg-[#F3DACB]/65 p-6 sm:p-10 space-y-6"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="reserve-name"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#14372C] mb-2"
                  >
                    Full name *
                  </label>
                  <input
                    id="reserve-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-full bg-[#FBF4E6] px-5 py-3.5 text-sm text-[#1E1A16] placeholder:text-[#564D44]/60 shadow-xs"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#B53D24]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="reserve-phone"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#14372C] mb-2"
                  >
                    Phone number *
                  </label>
                  <input
                    id="reserve-phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-full bg-[#FBF4E6] px-5 py-3.5 text-sm text-[#1E1A16] placeholder:text-[#564D44]/60 shadow-xs"
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#B53D24]">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="reserve-email"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#14372C] mb-2"
                >
                  Email (optional)
                </label>
                <input
                  id="reserve-email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-full bg-[#FBF4E6] px-5 py-3.5 text-sm text-[#1E1A16] placeholder:text-[#564D44]/60 shadow-xs"
                />
                {errors.email && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-[#B53D24]">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="reserve-date"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#14372C] mb-2"
                  >
                    Date *
                  </label>
                  <input
                    id="reserve-date"
                    type="date"
                    required
                    min={getTodayIsoDate()}
                    value={form.date}
                    onChange={(e) => updateField('date', e.target.value)}
                    className="w-full rounded-full bg-[#FBF4E6] px-4 py-3.5 text-sm text-[#1E1A16] shadow-xs"
                  />
                  {errors.date && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#B53D24]">
                      {errors.date}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="reserve-time"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#14372C] mb-2"
                  >
                    Time *
                  </label>
                  <div className="relative">
                    <select
                      id="reserve-time"
                      value={form.time}
                      onChange={(e) => updateField('time', e.target.value)}
                      className="w-full appearance-none rounded-full bg-[#FBF4E6] pl-5 pr-10 py-3.5 text-sm text-[#1E1A16] shadow-xs"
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
                  {errors.time && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#B53D24]">
                      {errors.time}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="reserve-guests"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#14372C] mb-2"
                  >
                    Guests *
                  </label>
                  <input
                    id="reserve-guests"
                    type="number"
                    min={1}
                    max={30}
                    required
                    value={form.guests}
                    onChange={(e) => updateField('guests', e.target.value)}
                    className="w-full rounded-full bg-[#FBF4E6] px-5 py-3.5 text-sm text-[#1E1A16] tabular-nums shadow-xs"
                  />
                  {errors.guests && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#B53D24]">
                      {errors.guests}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="reserve-space"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#14372C] mb-2"
                  >
                    Preferred space
                  </label>
                  <div className="relative">
                    <select
                      id="reserve-space"
                      value={form.space}
                      onChange={(e) => updateField('space', e.target.value)}
                      className="w-full appearance-none rounded-full bg-[#FBF4E6] pl-5 pr-10 py-3.5 text-sm text-[#1E1A16] shadow-xs"
                    >
                      {DINING_SPACES.map((s) => (
                        <option key={s.id} value={s.name}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#564D44]"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="reserve-occasion"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#14372C] mb-2"
                  >
                    Occasion (optional)
                  </label>
                  <div className="relative">
                    <select
                      id="reserve-occasion"
                      value={form.occasion}
                      onChange={(e) => updateField('occasion', e.target.value)}
                      className="w-full appearance-none rounded-full bg-[#FBF4E6] pl-5 pr-10 py-3.5 text-sm text-[#1E1A16] shadow-xs"
                    >
                      <option value="">Just dining</option>
                      {OCCASIONS.map((o) => (
                        <option key={o.id} value={o.label}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#564D44]"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="reserve-notes"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#14372C] mb-2"
                >
                  Dietary notes or special requests
                </label>
                <textarea
                  id="reserve-notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => updateField('notes', e.target.value)}
                  placeholder="High chair, allergies, birthday dessert note..."
                  className="w-full rounded-[24px] bg-[#FBF4E6] px-5 py-3.5 text-sm text-[#1E1A16] placeholder:text-[#564D44]/60 shadow-xs resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#B53D24] px-8 py-4 text-sm font-semibold text-[#FBF4E6] hover:bg-[#96301B] active:scale-[0.98] transition-all shadow-[0_12px_26px_-10px_rgba(181,61,36,0.5)]"
              >
                <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                <span>Prepare WhatsApp reservation</span>
              </button>

              {submittedMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 rounded-[24px] bg-[#14372C] p-6 text-[#FBF4E6] space-y-4"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#EFAE45]">
                      Ready to send
                    </p>
                    <h2 className="font-display mt-1 text-2xl">
                      Your reservation message is ready
                    </h2>
                  </div>

                  <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#FBF4E6]/85 bg-[#1D4A3B]/70 rounded-2xl p-4">
                    {submittedMessage}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#EFAE45] px-6 py-3 text-sm font-semibold text-[#14372C] hover:opacity-90 active:scale-95 transition-all"
                    >
                      <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                      <span>Open WhatsApp &amp; send</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-2 rounded-full bg-[#1D4A3B] px-5 py-3 text-sm font-medium text-[#FBF4E6] hover:bg-[#265c4a] active:scale-95 transition-all"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#EFAE45]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>Copy message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

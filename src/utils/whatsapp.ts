export interface ReservationInput {
  name: string;
  phone: string;
  email?: string;
  date: string;
  time: string;
  guests: string;
  space?: string;
  occasion?: string;
  notes?: string;
}

export type ReservationErrors = Partial<Record<keyof ReservationInput, string>>;

export function buildWhatsAppUrl(whatsappNumber: string, message: string): string {
  const cleanedNumber = whatsappNumber.replace(/[^0-9A-Za-z]/g, '');
  const encodedMessage = encodeURIComponent(message.trim());
  return `https://wa.me/${cleanedNumber}?text=${encodedMessage}`;
}

export function buildOrderMessage(dishName: string, priceLabel: string): string {
  return `Hi Ember & Oak! I would like to order "${dishName}" (${priceLabel}). Could you please confirm availability?`;
}

export function buildQuickReserveMessage(date: string, time: string, guests: string): string {
  return `Hi Ember & Oak! I would like to reserve a table for ${guests} on ${date} at ${time}.`;
}

export function buildReservationMessage(input: ReservationInput): string {
  const lines = [
    'Hi Ember & Oak! I would like to request a table reservation:',
    `Name: ${input.name.trim()}`,
    `Phone: ${input.phone.trim()}`,
    `Date: ${input.date}`,
    `Time: ${input.time}`,
    `Guests: ${input.guests}`,
  ];
  if (input.space?.trim()) lines.push(`Preferred space: ${input.space.trim()}`);
  if (input.occasion?.trim()) lines.push(`Occasion: ${input.occasion.trim()}`);
  if (input.email?.trim()) lines.push(`Email: ${input.email.trim()}`);
  if (input.notes?.trim()) lines.push(`Notes: ${input.notes.trim()}`);
  return lines.join('\n');
}

export function validateReservation(input: ReservationInput): ReservationErrors {
  const errors: ReservationErrors = {};
  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  const phoneDigits = input.phone.replace(/\D/g, '');
  if (!phoneDigits || phoneDigits.length < 10) {
    errors.phone = 'Please enter a valid 10-digit phone number.';
  }
  if (input.email && input.email.trim().length > 0) {
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim());
    if (!emailOk) {
      errors.email = 'Please enter a valid email address.';
    }
  }
  if (!input.date.trim()) {
    errors.date = 'Please choose a dining date.';
  }
  if (!input.time.trim()) {
    errors.time = 'Please choose a preferred time.';
  }
  const guestCount = Number(input.guests);
  if (!Number.isFinite(guestCount) || guestCount < 1 || guestCount > 30) {
    errors.guests = 'Please choose between 1 and 30 guests.';
  }
  return errors;
}

export function getTodayIsoDate(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

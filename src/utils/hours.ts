export interface OpenStatus {
  isOpen: boolean;
  label: string;
  detail: string;
}

/**
 * Determines whether the restaurant is currently open based on daily hours.
 * Open window is [openHour, closeHour) in local time (e.g. 11:00 to 22:59 for 11 AM–11 PM).
 */
export function getOpenStatus(
  now: Date = new Date(),
  openHour: number = 11,
  closeHour: number = 23
): OpenStatus {
  const hour = now.getHours();
  const isOpen = hour >= openHour && hour < closeHour;
  const openText = formatHour12(openHour);
  const closeText = formatHour12(closeHour);

  if (isOpen) {
    return {
      isOpen: true,
      label: 'Open now',
      detail: `Serving until ${closeText} today`,
    };
  }

  return {
    isOpen: false,
    label: 'Closed',
    detail: `Opens at ${openText} daily`,
  };
}

export function formatHour12(hour24: number): string {
  const normalized = ((hour24 % 24) + 24) % 24;
  const suffix = normalized >= 12 ? 'PM' : 'AM';
  const hour12 = normalized % 12 === 0 ? 12 : normalized % 12;
  return `${hour12} ${suffix}`;
}

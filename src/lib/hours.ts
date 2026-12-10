import { SITE_CONFIG } from '../data/site';

export interface ParkStatus {
  isOpen: boolean;
  headline: string;
  sublabel: string;
}

export function getLiveParkStatus(now: Date = new Date()): ParkStatus {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: SITE_CONFIG.hours.timezone,
      hour12: false,
      hour: 'numeric',
      minute: 'numeric',
    });
    const parts = formatter.formatToParts(now);
    const hourPart = Number(parts.find((p) => p.type === 'hour')?.value ?? '12');
    const minutePart = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

    const currentMinutes = (hourPart === 24 ? 0 : hourPart) * 60 + minutePart;
    const openMinutes = SITE_CONFIG.hours.openHour24 * 60 + SITE_CONFIG.hours.openMinute;
    const closeMinutes = SITE_CONFIG.hours.closeHour24 * 60 + SITE_CONFIG.hours.closeMinute;

    if (currentMinutes >= openMinutes && currentMinutes < closeMinutes) {
      const remaining = closeMinutes - currentMinutes;
      const hrs = Math.floor(remaining / 60);
      const mins = remaining % 60;
      const closingNote =
        remaining <= 60
          ? `Closes in ${mins} min`
          : `Open for ${hrs}h ${mins > 0 ? `${mins}m` : ''}`.trim();

      return {
        isOpen: true,
        headline: 'Open now · until 8:00 PM',
        sublabel: `${closingNote} · ${SITE_CONFIG.hours.daysLabel}`,
      };
    }

    if (currentMinutes < openMinutes) {
      return {
        isOpen: false,
        headline: 'Opens today at 11:00 AM',
        sublabel: `Daily hours ${SITE_CONFIG.hours.displayLabel}`,
      };
    }

    return {
      isOpen: false,
      headline: 'Closed now · Opens 11:00 AM tomorrow',
      sublabel: `Daily hours ${SITE_CONFIG.hours.displayLabel}`,
    };
  } catch {
    return {
      isOpen: true,
      headline: `Open daily · ${SITE_CONFIG.hours.displayLabel}`,
      sublabel: SITE_CONFIG.hours.daysLabel,
    };
  }
}

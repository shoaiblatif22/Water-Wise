const HAS_UTC_OFFSET = /T.*(Z|[+-]\d{2}:?\d{2})$/i;
const UK = "Europe/London";
const HOUR = 60 * 60 * 1000;

const ukHour = new Intl.DateTimeFormat("en-GB", { timeZone: UK, hour: "numeric", hourCycle: "h23" });

const ukDateTime = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: UK,
});

/**
 * Reads an API timestamp, or returns null if it isn't one.
 *
 * Timestamps with an offset (e.g. a comment's `createdAt`) are exact. Timestamps
 * without one (e.g. a risk forecast's expiry) are UK wall-clock time.
 */
export function parseTimestamp(value: string): Date | null {
  if (HAS_UTC_OFFSET.test(value)) {
    return validOrNull(new Date(value));
  }
  const wallClock = validOrNull(new Date(`${value}Z`));
  if (!wallClock) {
    return null;
  }
  // The UK is on UTC in winter and an hour ahead of it in summer.
  const ukOffsetHours = (Number(ukHour.format(wallClock)) - wallClock.getUTCHours() + 24) % 24;
  return new Date(wallClock.getTime() - ukOffsetHours * HOUR);
}

function validOrNull(date: Date): Date | null {
  return Number.isNaN(date.getTime()) ? null : date;
}

/**
 * Formats an API timestamp in UK time, as "Saturday 22 June 2024 at 08:29",
 * whatever the time zone of the machine. Returns anything else unchanged.
 */
export function formatDateTime(value: string): string {
  const date = parseTimestamp(value);
  if (!date) {
    return value;
  }

  // Built from parts because engines disagree on punctuation ("Saturday, 22 June" vs "Saturday 22 June").
  const parts = Object.fromEntries(ukDateTime.formatToParts(date).map((part) => [part.type, part.value]));
  return `${parts.weekday} ${parts.day} ${parts.month} ${parts.year} at ${parts.hour}:${parts.minute}`;
}

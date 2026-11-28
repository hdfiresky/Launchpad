import { useEffect, useState } from 'react';

export interface ClockReading {
  /** Locale-formatted wall time, e.g. "21:04". */
  time: string;
  /** Locale day period ("AM"/"PM") when the locale uses one, otherwise empty. */
  meridiem: string;
  /** Locale-formatted long date, e.g. "Sunday, 29 November". */
  date: string;
  /** Hour-appropriate greeting, without punctuation. */
  greeting: string;
}

const greetingFor = (hour: number): string => {
  if (hour < 5) return 'Still up';
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  if (hour < 23) return 'Good evening';
  return 'Late one';
};

const readClock = (): ClockReading => {
  const now = new Date();
  const parts = new Intl.DateTimeFormat(undefined, {
    hour: '2-digit',
    minute: '2-digit',
  }).formatToParts(now);
  const meridiem = parts.find((part) => part.type === 'dayPeriod')?.value ?? '';
  const time = parts
    .filter((part) => part.type !== 'dayPeriod')
    .map((part) => part.value)
    .join('')
    .replace(/[\s\u00a0\u202f]+$/u, '')
    .trim();

  return {
    time,
    meridiem,
    date: now.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' }),
    greeting: greetingFor(now.getHours()),
  };
};

/** A live local clock, refreshed often enough that the minute never lags. */
export const useClock = (): ClockReading => {
  const [clock, setClock] = useState<ClockReading>(readClock);

  useEffect(() => {
    const id = window.setInterval(() => setClock(readClock()), 10_000);
    return () => window.clearInterval(id);
  }, []);

  return clock;
};

import type { AdventDay } from '../types/advent';

export interface CountdownParts {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  isChristmas: boolean;
}

const CHRISTMAS_MONTH_INDEX = 11; // Diciembre (0-indexed)
const CHRISTMAS_DAY = 25;

/**
 * Calcula días, horas, minutos y segundos restantes hasta el 25 de diciembre.
 * Si ya pasó el 25 de diciembre del año en curso, apunta al siguiente.
 */
export function getCountdownToChristmas(now = new Date()): CountdownParts {
  const year = now.getFullYear();
  let target = new Date(year, CHRISTMAS_MONTH_INDEX, CHRISTMAS_DAY, 0, 0, 0, 0);

  // Durante todo el 25 de diciembre mostramos 00:00:00:00 y estado festivo
  const isChristmasDay =
    now.getMonth() === CHRISTMAS_MONTH_INDEX && now.getDate() === CHRISTMAS_DAY;

  if (isChristmasDay) {
    return {
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00',
      isChristmas: true,
    };
  }

  if (now.getTime() > target.getTime()) {
    target = new Date(year + 1, CHRISTMAS_MONTH_INDEX, CHRISTMAS_DAY, 0, 0, 0, 0);
  }

  const diffMs = Math.max(0, target.getTime() - now.getTime());
  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
    isChristmas: false,
  };
}

/**
 * Compara la fecha local actual contra YYYY-MM-DD del día de adviento.
 * En modo preview/dev se habilitan todos los días para pruebas.
 */
export function isDayAvailable(
  dayItem: AdventDay,
  devPreview: boolean,
  now = new Date()
): boolean {
  if (devPreview) return true;
  if (dayItem.isPlaceholder) return false;

  const [yearStr, monthStr, dayStr] = dayItem.date.split('-');
  const unlockDate = new Date(
    Number(yearStr),
    Number(monthStr) - 1,
    Number(dayStr),
    0,
    0,
    0,
    0
  );

  return now.getTime() >= unlockDate.getTime();
}

export function formatDayDateLabel(isoDate: string): string {
  const [yearStr, monthStr, dayStr] = isoDate.split('-');
  const d = new Date(Number(yearStr), Number(monthStr) - 1, Number(dayStr));
  return d.toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'long',
  });
}

const STORAGE_KEYS = {
  openedDays: 'advent_opened_days_v1',
  redeemedDays: 'advent_redeemed_days_v1',
  hasEntered: 'advent_has_entered_v1',
};

export function loadStoredNumberArray(
  key: 'openedDays' | 'redeemedDays'
): number[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS[key]);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((n): n is number => typeof n === 'number')
      : [];
  } catch {
    return [];
  }
}

export function saveStoredNumberArray(
  key: 'openedDays' | 'redeemedDays',
  values: number[]
): void {
  try {
    localStorage.setItem(STORAGE_KEYS[key], JSON.stringify(values));
  } catch {
    // Ignore storage quota / private mode failures
  }
}

export function loadHasEntered(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEYS.hasEntered) === '1';
  } catch {
    return false;
  }
}

export function saveHasEntered(value: boolean): void {
  try {
    localStorage.setItem(STORAGE_KEYS.hasEntered, value ? '1' : '0');
  } catch {
    // Ignore storage failures
  }
}

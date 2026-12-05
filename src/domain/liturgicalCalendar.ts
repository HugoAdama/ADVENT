import type { AdventSeasonStatus, AdventYearSchedule } from './types';

const MS_PER_DAY = 24 * 60 * 60 * 1000;

function toUtcMidnight(year: number, monthIndex: number, day: number): Date {
  return new Date(Date.UTC(year, monthIndex, day));
}

function normalizeToUtcDate(date: Date): Date {
  return toUtcMidnight(date.getFullYear(), date.getMonth(), date.getDate());
}

/**
 * Computes the four Sundays of Advent for a given Gregorian year.
 * The 4th Sunday of Advent is the Sunday immediately preceding December 25
 * (between December 18 and December 24 inclusive).
 */
export function getAdventScheduleForYear(year: number): AdventYearSchedule {
  const christmasDay = toUtcMidnight(year, 11, 25); // Dec 25
  const christmasDow = christmasDay.getUTCDay(); // 0 = Sun, 1 = Mon, ... 6 = Sat
  const daysBackToFourthSunday = christmasDow === 0 ? 7 : christmasDow;

  const fourthSunday = new Date(christmasDay.getTime() - daysBackToFourthSunday * MS_PER_DAY);
  const thirdSunday = new Date(fourthSunday.getTime() - 7 * MS_PER_DAY);
  const secondSunday = new Date(fourthSunday.getTime() - 14 * MS_PER_DAY);
  const firstSunday = new Date(fourthSunday.getTime() - 21 * MS_PER_DAY);
  const christmasEve = toUtcMidnight(year, 11, 24);

  return {
    year,
    sundays: [firstSunday, secondSunday, thirdSunday, fourthSunday],
    christmasEve,
    christmasDay,
  };
}

/**
 * Determines where a given date falls relative to the Christian Advent season.
 */
export function getAdventSeasonStatus(referenceDate: Date = new Date()): AdventSeasonStatus {
  const today = normalizeToUtcDate(referenceDate);
  const year = today.getUTCFullYear();
  const schedule = getAdventScheduleForYear(year);
  const [firstSunday, secondSunday, thirdSunday, fourthSunday] = schedule.sundays;

  if (today.getTime() < firstSunday.getTime()) {
    const daysUntilAdvent = Math.ceil((firstSunday.getTime() - today.getTime()) / MS_PER_DAY);
    return {
      state: 'before-advent',
      daysUntilAdvent,
      nextAdventStart: firstSunday,
      year,
    };
  }

  if (today.getTime() < schedule.christmasDay.getTime()) {
    let currentWeek: 1 | 2 | 3 | 4 = 1;
    if (today.getTime() >= fourthSunday.getTime()) {
      currentWeek = 4;
    } else if (today.getTime() >= thirdSunday.getTime()) {
      currentWeek = 3;
    } else if (today.getTime() >= secondSunday.getTime()) {
      currentWeek = 2;
    }

    const daysUntilChristmas = Math.ceil((schedule.christmasDay.getTime() - today.getTime()) / MS_PER_DAY);
    return {
      state: 'in-advent',
      currentWeek,
      daysUntilChristmas,
      schedule,
    };
  }

  // December 25–31: Christmas season
  if (today.getUTCMonth() === 11 && today.getUTCDate() >= 25) {
    return {
      state: 'christmas',
      schedule,
    };
  }

  const nextSchedule = getAdventScheduleForYear(year + 1);
  const daysUntilAdvent = Math.ceil((nextSchedule.sundays[0].getTime() - today.getTime()) / MS_PER_DAY);
  return {
    state: 'before-advent',
    daysUntilAdvent,
    nextAdventStart: nextSchedule.sundays[0],
    year: year + 1,
  };
}

export function formatLiturgicalDate(date: Date, locale: 'es' | 'en'): string {
  return new Intl.DateTimeFormat(locale === 'es' ? 'es-ES' : 'en-US', {
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  }).format(date);
}

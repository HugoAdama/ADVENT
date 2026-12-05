export type Locale = 'es' | 'en';

export type CandleColor = 'purple' | 'rose' | 'white';

export type WreathStageId = 'week-1' | 'week-2' | 'week-3' | 'week-4' | 'christmas';

export interface LocalizedText {
  es: string;
  en: string;
}

export interface AdventStage {
  id: WreathStageId;
  order: 1 | 2 | 3 | 4 | 5;
  slug: LocalizedText;
  candleColor: CandleColor;
  imagePath: string;
  imageAlt: LocalizedText;
  litCount: number;
  label: LocalizedText;
  virtue: LocalizedText;
  latinTitle: string;
  subtitle: LocalizedText;
  summary: LocalizedText;
  meaning: LocalizedText;
  scriptureRef: LocalizedText;
  scriptureQuote: LocalizedText;
  prayer: LocalizedText;
  practice: LocalizedText;
  reflectionQuestions: {
    es: string[];
    en: string[];
  };
}

export interface LiturgicalSymbol {
  id: string;
  category: 'color' | 'symbol';
  accentToken: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
}

export interface OAntiphon {
  day: number;
  dateLabel: LocalizedText;
  latinTitle: string;
  title: LocalizedText;
  scriptureRef: LocalizedText;
  antiphonText: LocalizedText;
  meditation: LocalizedText;
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export interface ProcessPhase {
  stepNumber: string;
  period: LocalizedText;
  title: LocalizedText;
  focus: LocalizedText;
  description: LocalizedText;
  practices: {
    es: string[];
    en: string[];
  };
}

export interface AdventYearSchedule {
  year: number;
  sundays: [Date, Date, Date, Date];
  christmasEve: Date;
  christmasDay: Date;
}

export type AdventSeasonStatus =
  | { state: 'before-advent'; daysUntilAdvent: number; nextAdventStart: Date; year: number }
  | { state: 'in-advent'; currentWeek: 1 | 2 | 3 | 4; daysUntilChristmas: number; schedule: AdventYearSchedule }
  | { state: 'christmas'; schedule: AdventYearSchedule };

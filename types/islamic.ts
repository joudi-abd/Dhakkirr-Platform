export interface SurahMeta {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: "Meccan" | "Medinan";
}

export interface Ayah {
  number: number;
  text: string;
  numberInSurah: number;
  juz: number;
  page: number;
  audio?: string;
  audioSecondary?: string[];
}

export interface Surah extends SurahMeta {
  ayahs: Ayah[];
}

export interface QuranSearchMatch {
  number: number;
  text: string;
  numberInSurah: number;
  surah: SurahMeta;
}

export interface Reciter {
  identifier: string;
  name: string;
}

export interface Dua {
  id: string | number;
  title: string;
  arabic: string;
  translation?: string;
  transliteration?: string;
  reference?: string;
  category?: string;
}

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface PrayerTimings {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
  [key: string]: string;
}

export interface PrayerResponse {
  timings: PrayerTimings;
  date: {
    readable: string;
    hijri: {
      date: string;
      day: string;
      month: { ar: string; en: string };
      year: string;
      weekday: { ar: string; en: string };
    };
    gregorian: {
      date: string;
      weekday: { en: string };
    };
  };
  meta: {
    latitude: number;
    longitude: number;
    timezone: string;
    method: { name: string };
  };
}

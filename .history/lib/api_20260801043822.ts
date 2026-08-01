import type {
  Dua,
  PrayerResponse,
  QuranSearchMatch,
  Surah,
  SurahMeta,
} from "@/types/islamic";

const QURAN_API = "https://api.alquran.cloud/v1";
const ALADHAN_API = "https://api.aladhan.com/v1";
const DUA_API = "https://ummahapi.com/api";

let quranSearchCache: Surah[] | null = null;

function normalizeArabic(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, "")
    .replace(/ـ/g, "")
    .replace(/[إأآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .trim()
    .toLowerCase();
}

async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal, headers: { Accept: "application/json" } });
  if (!response.ok) throw new Error(`تعذر الاتصال بالخدمة (${response.status})`);
  return (await response.json()) as T;
}

export async function getSurahs(signal?: AbortSignal): Promise<SurahMeta[]> {
  const response = await getJson<{ data: SurahMeta[] }>(`${QURAN_API}/surah`, signal);
  return response.data;
}

export async function getSurah(
  surahNumber: number,
  edition = "quran-uthmani",
  signal?: AbortSignal,
): Promise<Surah> {
  const response = await getJson<{ data: Surah }>(
    `${QURAN_API}/surah/${surahNumber}/${edition}`,
    signal,
  );
  return response.data;
}

export async function searchQuran(
  query: string,
  signal?: AbortSignal,
): Promise<QuranSearchMatch[]> {
  const searchValue = normalizeArabic(query);

  if (!searchValue) {
    return [];
  }

  if (!quranSearchCache) {
    const response = await getJson<{
      data: {
        surahs: Surah[];
      };
    }>(`${QURAN_API}/quran/quran-uthmani`, signal);

    quranSearchCache = response.data.surahs;
  }

  return quranSearchCache.flatMap((surah) =>
    surah.ayahs
      .filter((ayah) =>
        normalizeArabic(ayah.text).includes(searchValue),
      )
      .map((ayah) => ({
        number: ayah.number,
        text: ayah.text,
        numberInSurah: ayah.numberInSurah,
        surah,
      })),
  );
}

function unwrapDuas(value: unknown): unknown[] {
  if (Array.isArray(value)) return value;
  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    for (const key of ["data", "duas", "items", "results"]) {
      if (Array.isArray(record[key])) return record[key] as unknown[];
      if (record[key] && typeof record[key] === "object") {
        const nested = unwrapDuas(record[key]);
        if (nested.length) return nested;
      }
    }
  }
  return [];
}

export async function getDuas(signal?: AbortSignal): Promise<Dua[]> {
  const payload = await getJson<unknown>(`${DUA_API}/duas`, signal);
  return unwrapDuas(payload)
    .map((entry, index) => {
      const item = (entry ?? {}) as Record<string, unknown>;
      const arabic = String(item.arabic ?? item.arabic_text ?? item.text ?? "").trim();
      if (!arabic) return null;
      return {
        id: String(item.id ?? item.dua_id ?? index + 1),
        title: String(item.title ?? item.name ?? item.category ?? `دعاء ${index + 1}`),
        arabic,
        translation: String(item.translation ?? item.meaning ?? ""),
        transliteration: String(item.transliteration ?? ""),
        reference: String(item.reference ?? item.source ?? ""),
        category: String(item.category ?? item.category_name ?? "عام"),
      } satisfies Dua;
    })
    .filter((dua): dua is Dua => Boolean(dua));
}

export async function getQiblaDirection(
  latitude: number,
  longitude: number,
  signal?: AbortSignal,
): Promise<number> {
  const payload = await getJson<{ data: { direction: number } }>(
    `${ALADHAN_API}/qibla/${latitude}/${longitude}`,
    signal,
  );
  return payload.data.direction;
}

export async function getPrayerTimes(
  latitude: number,
  longitude: number,
  signal?: AbortSignal,
): Promise<PrayerResponse> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    method: "2",
  });
  const payload = await getJson<{ data: PrayerResponse }>(
    `${ALADHAN_API}/timings?${params.toString()}`,
    signal,
  );
  return payload.data;
}

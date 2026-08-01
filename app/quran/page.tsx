"use client";

import { getSurahs, searchQuran } from "@/lib/api";
import type { QuranSearchMatch, SurahMeta } from "@/types/islamic";
import { BookOpen, MapPin, RotateCcw, Search } from "lucide-react";
import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";

function revelationLabel(type: SurahMeta["revelationType"]) {
  return type === "Meccan" ? "مكية" : "مدنية";
}

function arabicNumber(value: number) {
  return value.toLocaleString("ar-EG");
}

export default function QuranPage() {
  const [surahs, setSurahs] = useState<SurahMeta[]>([]);
  const [query, setQuery] = useState("");
  const [matches, setMatches] = useState<QuranSearchMatch[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    getSurahs(controller.signal)
      .then(setSurahs)
      .catch((requestError: Error) => {
        if (requestError.name !== "AbortError") setError(requestError.message);
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, []);

  const filteredSurahs = useMemo(() => {
    const clean = query.trim();
    if (!clean || matches) return surahs;
    return surahs.filter((surah) =>
      `${surah.name} ${surah.englishName}`.toLowerCase().includes(clean.toLowerCase()),
    );
  }, [matches, query, surahs]);

  async function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const clean = query.trim();
    if (clean.length < 2) return;
    setSearching(true);
    setError(null);
    try {
      setMatches(await searchQuran(clean));
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "تعذر إتمام البحث.");
    } finally {
      setSearching(false);
    }
  }

  function resetSearch() {
    setQuery("");
    setMatches(null);
    setError(null);
  }

  return (
    <main id="main-content">
      <section className="page-hero quran-hero">
        <div className="container">
          <span className="eyebrow"><BookOpen size={17} /> كلام الله بين يديك</span>
          <h1>القرآن الكريم</h1>
          <p>تصفّح سور القرآن الكريم واقرأها بخط عثماني واضح، أو ابحث عن أي كلمة في المصحف كاملًا.</p>
          <form className="quran-search" onSubmit={submitSearch} role="search">
            <Search size={21} aria-hidden="true" />
            <input
              aria-label="ابحث عن كلمة في القرآن الكريم"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                if (matches) setMatches(null);
              }}
              placeholder="ابحث عن كلمة مثل: الرحمة، الصبر، الجنة..."
            />
            <button type="submit" disabled={searching || query.trim().length < 2}>
              {searching ? "جارٍ البحث..." : "ابحث في القرآن"}
            </button>
          </form>
        </div>
      </section>

      <section className="quran-directory">
        <div className="container">
          <div className="directory-heading">
            <div>
              <span>{matches ? "نتائج البحث" : "فهرس السور"}</span>
              <h2>{matches ? `وردت «${query}» في ${arabicNumber(matches.length)} موضعًا` : "سور القرآن الكريم"}</h2>
            </div>
            {matches ? (
              <button className="reset-button" type="button" onClick={resetSearch}>
                <RotateCcw size={17} /> عرض جميع السور
              </button>
            ) : (
              <span className="surah-count">١١٤ سورة</span>
            )}
          </div>

          {error ? <div className="error-state">{error}</div> : null}
          {loading ? <div className="loading-state">جارٍ تحميل فهرس السور...</div> : null}

          {!loading && !matches ? (
            <div className="surah-grid">
              {filteredSurahs.map((surah) => (
                <Link className="surah-card" href={`/quran/${surah.number}`} key={surah.number}>
                  <span className="surah-card__number">{arabicNumber(surah.number)}</span>
                  <div className="surah-card__title">
                    <h3>{surah.name.replace("سُورَةُ ", "")}</h3>
                    <span>{surah.englishName}</span>
                  </div>
                  <div className="surah-card__meta">
                    <span><MapPin size={14} /> {revelationLabel(surah.revelationType)}</span>
                    <span>{arabicNumber(surah.numberOfAyahs)} آية</span>
                  </div>
                </Link>
              ))}
            </div>
          ) : null}

          {matches ? (
            matches.length ? (
              <div className="search-results">
                {matches.map((match) => (
                  <Link
                    className="search-result"
                    href={`/quran/${match.surah.number}#ayah-${match.numberInSurah}`}
                    key={`${match.surah.number}-${match.numberInSurah}`}
                  >
                    <div className="search-result__meta">
                      <strong>{match.surah.name}</strong>
                      <span>الآية {arabicNumber(match.numberInSurah)}</span>
                    </div>
                    <p>{match.text}</p>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="empty-state">لم نعثر على نتائج لهذه الكلمة. جرّب كتابة جذر الكلمة أو كلمة أقصر.</div>
            )
          ) : null}
        </div>
      </section>
    </main>
  );
}

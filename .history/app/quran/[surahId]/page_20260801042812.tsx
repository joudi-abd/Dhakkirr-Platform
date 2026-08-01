"use client";

import { getSurah } from "@/lib/api";
import type { Reciter, Surah } from "@/types/islamic";
import { ArrowRight, BookOpen, LoaderCircle, Pause, Play, SkipBack, SkipForward, Volume2 } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

const reciters: Reciter[] = [
  { identifier: "ar.alafasy", name: "مشاري راشد العفاسي" },
  { identifier: "ar.abdulbasitmurattal", name: "عبد الباسط عبد الصمد" },
  { identifier: "ar.husary", name: "محمود خليل الحصري" },
  { identifier: "ar.minshawi", name: "محمد صديق المنشاوي" },
  { identifier: "ar.abdurrahmaansudais", name: "عبد الرحمن السديس" },
];

function arabicNumber(value: number) {
  return value.toLocaleString("ar-EG");
}

export default function SurahPage() {
  const params = useParams<{ surahId: string }>();
  const surahNumber = Number(params.surahId);
  const validSurahNumber = Number.isInteger(surahNumber) && surahNumber >= 1 && surahNumber <= 114;
  const audioRef = useRef<HTMLAudioElement>(null);
  const [surah, setSurah] = useState<Surah | null>(null);
  const [audioSurah, setAudioSurah] = useState<Surah | null>(null);
  const [reciter, setReciter] = useState(reciters[0].identifier);
  const [currentAyah, setCurrentAyah] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(true);
  const [audioLoading, setAudioLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!validSurahNumber) return;
    const controller = new AbortController();
    getSurah(surahNumber, "quran-uthmani", controller.signal)
      .then(setSurah)
      .catch((requestError: Error) => {
        if (requestError.name !== "AbortError") setError(requestError.message);
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, [surahNumber, validSurahNumber]);

  useEffect(() => {
    if (!validSurahNumber) return;
    const controller = new AbortController();
    getSurah(surahNumber, reciter, controller.signal)
      .then(setAudioSurah)
      .catch(() => setAudioSurah(null))
      .finally(() => setAudioLoading(false));
    return () => controller.abort();
  }, [reciter, surahNumber, validSurahNumber]);

  const currentAudio = audioSurah?.ayahs[currentAyah]?.audio ?? "";
  const currentReciter = useMemo(
    () => reciters.find((item) => item.identifier === reciter)?.name ?? "",
    [reciter],
  );

  function togglePlayback() {
    const player = audioRef.current;
    if (!player || !currentAudio) return;
    if (playing) {
      player.pause();
      setPlaying(false);
    } else {
      player.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  }

  function moveAyah(step: number) {
    const total = audioSurah?.ayahs.length ?? 0;
    if (!total) return;
    setCurrentAyah((value) => Math.min(Math.max(value + step, 0), total - 1));
  }

  function handleEnded() {
    const total = audioSurah?.ayahs.length ?? 0;
    if (currentAyah < total - 1) setCurrentAyah((value) => value + 1);
    else setPlaying(false);
  }

  function handleCanPlay() {
    if (!playing) return;

    audioRef.current
      ?.play()
      .catch(() => setPlaying(false));
  }

  return (
    <main id="main-content" className="surah-page">
      <section className="surah-topbar">
        <div className="container">
          <Link href="/quran"><ArrowRight size={18} /> فهرس السور</Link>
          {surah ? <span>الجزء {arabicNumber(surah.ayahs[0]?.juz ?? 1)}</span> : null}
        </div>
      </section>

      {!validSurahNumber ? <div className="container error-state reading-state">رقم السورة غير صحيح.</div> : null}
      {validSurahNumber && loading ? <div className="container reading-state"><LoaderCircle className="spin" /> جارٍ تحضير السورة...</div> : null}
      {validSurahNumber && error ? <div className="container error-state reading-state">{error}</div> : null}

      {surah ? (
        <>
          <section className="surah-heading">
            <div className="container surah-heading__inner">
              <div>
                <h1>{surah.name}</h1>
                <p>{surah.englishName} — {surah.englishNameTranslation}</p>
                <span>{surah.revelationType === "Meccan" ? "مكية" : "مدنية"} • {arabicNumber(surah.numberOfAyahs)} آية</span>
              </div>
              <BookOpen size={54} strokeWidth={1.15} aria-hidden="true" />
            </div>
          </section>

          <section className="audio-player" aria-label="مشغل تلاوة السورة">
            <div className="container audio-player__inner">
              <div className="audio-player__info">
                <span className="audio-player__icon"><Volume2 size={23} /></span>
                <div><strong>استمع إلى السورة</strong><small>{currentReciter}</small></div>
              </div>
              <label className="reciter-select">
                <span>القارئ</span>
                <select value={reciter} onChange={(event) => { setAudioLoading(true); setPlaying(false); setCurrentAyah(0); setReciter(event.target.value); }}>
                  {reciters.map((item) => <option value={item.identifier} key={item.identifier}>{item.name}</option>)}
                </select>
              </label>
              <div className="audio-controls">
                <button type="button" onClick={() => moveAyah(-1)} disabled={currentAyah === 0} aria-label="الآية السابقة"><SkipForward size={19} /></button>
                <button className="audio-controls__play" type="button" onClick={togglePlayback} disabled={audioLoading || !currentAudio} aria-label={playing ? "إيقاف مؤقت" : "تشغيل"}>
                  {audioLoading ? <LoaderCircle className="spin" size={22} /> : playing ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" />}
                </button>
                <button type="button" onClick={() => moveAyah(1)} disabled={currentAyah >= (audioSurah?.ayahs.length ?? 1) - 1} aria-label="الآية التالية"><SkipBack size={19} /></button>
                <span>الآية {arabicNumber(currentAyah + 1)} من {arabicNumber(audioSurah?.ayahs.length ?? surah.numberOfAyahs)}</span>
              </div>
              <audio
                ref={audioRef}
                src={currentAudio}
                preload="auto"
                autoPlay={playing}
                onCanPlay={handleCanPlay}
                onEnded={handleEnded}
                onPlay={() => setPlaying(true)}
              /> 
           </div>
          </section>

          <article className="container mushaf" aria-label={`نص ${surah.name}`}>
            <header className="mushaf__header">
              <span>۞</span><h2>{surah.name}</h2><span>۞</span>
            </header>
            {surah.number !== 1 && surah.number !== 9 ? <div className="basmala">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</div> : null}
            <div className="mushaf__text">
              {surah.ayahs.map((ayah, index) => {
                if(surah.number !== 1 && surah.number !== 9 && ayah.numberInSurah === 1) {
                  ayah.text = ayah.text.replace("بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ", "");
                }
                return (
                  <span className={currentAyah === index && playing ? "ayah ayah--active" : "ayah"} id={`ayah-${ayah.numberInSurah}`} key={ayah.number}>
                    {ayah.text} <b>﴿{arabicNumber(ayah.numberInSurah)}﴾</b>{" "}
                  </span>
                );
              })}
            </div>
            <footer className="mushaf__footer">صدق الله العظيم</footer>
          </article>
        </>
      ) : null}
    </main>
  );
}

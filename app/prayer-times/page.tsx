"use client";

import { useGeolocation } from "@/hooks/useGeolocation";
import { getPrayerTimes } from "@/lib/api";
import type { PrayerResponse } from "@/types/islamic";
import { Clock3, CloudSun, LocateFixed, MapPin, Moon, RefreshCw, Sunrise, Sun, Sunset } from "lucide-react";
import { useEffect, useState } from "react";

const prayerConfig = [
  { key: "Fajr", label: "الفجر", icon: Moon },
  { key: "Sunrise", label: "الشروق", icon: Sunrise },
  { key: "Dhuhr", label: "الظهر", icon: Sun },
  { key: "Asr", label: "العصر", icon: CloudSun },
  { key: "Maghrib", label: "المغرب", icon: Sunset },
  { key: "Isha", label: "العشاء", icon: Moon },
] as const;

function cleanTime(value: string) {
  return value.split(" ")[0];
}

function toArabicTime(value: string) {
  const [hour, minute] = cleanTime(value).split(":").map(Number);
  const period = hour >= 12 ? "م" : "ص";
  const displayHour = hour % 12 || 12;
  return `${displayHour.toLocaleString("ar-EG")}:${minute.toLocaleString("ar-EG", { minimumIntegerDigits: 2 })} ${period}`;
}

function findNextPrayer(data: PrayerResponse | null, now: Date) {
  if (!data) return null;
  const prayerOnly = prayerConfig.filter((item) => item.key !== "Sunrise");
  for (const item of prayerOnly) {
    const [hour, minute] = cleanTime(data.timings[item.key]).split(":").map(Number);
    const date = new Date(now);
    date.setHours(hour, minute, 0, 0);
    if (date > now) return { ...item, date };
  }
  const [hour, minute] = cleanTime(data.timings.Fajr).split(":").map(Number);
  const date = new Date(now);
  date.setDate(date.getDate() + 1);
  date.setHours(hour, minute, 0, 0);
  return { ...prayerConfig[0], date };
}

export default function PrayerTimesPage() {
  const { coordinates, loading: locationLoading, error: locationError, requestLocation } = useGeolocation();
  const [data, setData] = useState<PrayerResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!coordinates) return;
    const controller = new AbortController();
    getPrayerTimes(coordinates.latitude, coordinates.longitude, controller.signal)
      .then((value) => { setData(value); setError(null); })
      .catch((requestError: Error) => setError(requestError.message));
    return () => controller.abort();
  }, [coordinates]);

  const nextPrayer = findNextPrayer(data, now);
  const loading = Boolean(coordinates && !data && !error);

  const countdown = nextPrayer
    ? (() => {
        const minutes = Math.max(0, Math.floor((nextPrayer.date.getTime() - now.getTime()) / 60000));
        const hours = Math.floor(minutes / 60);
        return `${hours.toLocaleString("ar-EG")} س ${
          (minutes % 60).toLocaleString("ar-EG")
        } د`;
      })()
    : "--";

  return (
    <main id="main-content">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow"><Clock3 size={17} /> إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا</span>
          <h1>مواقيت الصلاة</h1>
          <p>مواقيت اليوم محسوبة من موقعك الجغرافي وفق طريقة رابطة العالم الإسلامي.</p>
        </div>
      </section>

      <section className="prayer-section">
        <div className="container">
          <div className="prayer-toolbar">
            <div><MapPin size={21} /><span><strong>موقعك الحالي</strong><small>{coordinates ? `${coordinates.latitude.toFixed(3)}، ${coordinates.longitude.toFixed(3)}` : "فعّل الموقع لعرض المواقيت"}</small></span></div>
            <button className="button location-button" type="button" onClick={requestLocation} disabled={locationLoading}>{locationLoading ? <RefreshCw className="spin" size={18} /> : <LocateFixed size={18} />}{coordinates ? "تحديث الموقع" : "تحديد موقعي"}</button>
          </div>
          {locationError || error ? <div className="inline-error prayer-error">{locationError || error}</div> : null}

          {!data && !loading ? (
            <div className="prayer-onboarding"><Clock3 size={46} strokeWidth={1.3} /><h2>اعرض مواقيت الصلاة في مدينتك</h2><p>اضغط «تحديد موقعي» واسمح للمتصفح بالوصول إلى موقعك مرة واحدة.</p><button className="button button--gold" type="button" onClick={requestLocation}><LocateFixed size={19} /> تحديد موقعي الآن</button></div>
          ) : null}
          {loading ? <div className="loading-state">جارٍ حساب المواقيت لموقعك...</div> : null}

          {data ? (
            <>
              <div className="prayer-summary">
                <div><span>{data.date.hijri.weekday.ar}</span><strong>{data.date.hijri.day} {data.date.hijri.month.ar} {data.date.hijri.year} هـ</strong><small>{data.date.readable}</small></div>
                <div className="next-prayer"><span>الصلاة القادمة</span><strong>{nextPrayer?.label}</strong><small>متبقي {countdown}</small></div>
              </div>
              <div className="prayer-grid">
                {prayerConfig.map(({ key, label, icon: Icon }) => {
                  const active = nextPrayer?.key === key;
                  return <article className={active ? "prayer-card is-next" : "prayer-card"} key={key}><span className="prayer-card__icon"><Icon size={25} strokeWidth={1.5} /></span><h2>{label}</h2><time>{toArabicTime(data.timings[key])}</time>{active ? <em>القادمة</em> : null}</article>;
                })}
              </div>
              <div className="calculation-note"><Clock3 size={19} /><span>طريقة الحساب: {data.meta.method.name} • المنطقة الزمنية: {data.meta.timezone}. قد تختلف بضع دقائق عن تقويم مسجدك المحلي.</span></div>
            </>
          ) : null}
        </div>
      </section>
    </main>
  );
}

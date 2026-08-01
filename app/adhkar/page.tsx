"use client";

import { adhkarCategories, type AdhkarCategoryId } from "@/data/adhkar";
import {
  AlarmClock,
  Check,
  CircleDot,
  HandHeart,
  MoonStar,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Sunrise,
  Sunset,
} from "lucide-react";
import { CSSProperties, useEffect, useMemo, useState } from "react";

const categoryIcons = {
  morning: Sunrise,
  evening: Sunset,
  wakeup: AlarmClock,
  sleep: MoonStar,
  "after-prayer": HandHeart,
} satisfies Record<AdhkarCategoryId, typeof Sunrise>;

function todayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
}

export default function AdhkarPage() {
  const [selectedId, setSelectedId] = useState<AdhkarCategoryId>("morning");
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const saved = window.localStorage.getItem(`dhakkir-adhkar-${todayKey()}`);
      if (saved) {
        try { setCounts(JSON.parse(saved) as Record<string, number>); } catch { /* Keep an empty daily state. */ }
      }
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(`dhakkir-adhkar-${todayKey()}`, JSON.stringify(counts));
  }, [counts, hydrated]);

  const category = useMemo(
    () => adhkarCategories.find((item) => item.id === selectedId) ?? adhkarCategories[0],
    [selectedId],
  );

  const completedItems = category.items.filter((item) => (counts[item.id] ?? 0) >= item.target).length;
  const totalRepetitions = category.items.reduce((sum, item) => sum + item.target, 0);
  const completedRepetitions = category.items.reduce(
    (sum, item) => sum + Math.min(counts[item.id] ?? 0, item.target),
    0,
  );
  const categoryProgress = totalRepetitions
    ? Math.round((completedRepetitions / totalRepetitions) * 100)
    : 0;
  const CategoryIcon = categoryIcons[category.id];
  const progressStyle = {
    "--adhkar-progress": `${categoryProgress * 3.6}deg`,
  } as CSSProperties;

  function increment(id: string, target: number) {
    setCounts((current) => ({ ...current, [id]: Math.min((current[id] ?? 0) + 1, target) }));
    if ("vibrate" in navigator) navigator.vibrate(16);
  }

  function resetItem(id: string) {
    setCounts((current) => ({ ...current, [id]: 0 }));
  }

  function resetCategory() {
    setCounts((current) => {
      const next = { ...current };
      category.items.forEach((item) => { next[item.id] = 0; });
      return next;
    });
  }

  function categoryCompleted(categoryId: AdhkarCategoryId) {
    const current = adhkarCategories.find((item) => item.id === categoryId);
    return current?.items.filter((item) => (counts[item.id] ?? 0) >= item.target).length ?? 0;
  }

  return (
    <main id="main-content">
      <section className="page-hero adhkar-hero">
        <div className="container">
          <span className="eyebrow"><Sparkles size={17} /> حصنك اليومي من الذِّكر</span>
          <h1>الأذكار اليومية</h1>
          <p>أوراد الصباح والمساء والنوم والاستيقاظ وما بعد الصلاة، بعدّاد مستقل يحفظ تقدّمك لهذا اليوم.</p>
        </div>
      </section>

      <section className="adhkar-section">
        <div className="container">
          <div className="adhkar-categories" role="tablist" aria-label="مجموعات الأذكار">
            {adhkarCategories.map((item) => {
              const Icon = categoryIcons[item.id];
              const done = categoryCompleted(item.id);
              return (
                <button
                  className={selectedId === item.id ? "adhkar-category is-active" : "adhkar-category"}
                  type="button"
                  role="tab"
                  aria-selected={selectedId === item.id}
                  onClick={() => setSelectedId(item.id)}
                  key={item.id}
                >
                  <span className="adhkar-category__icon"><Icon size={24} strokeWidth={1.55} /></span>
                  <span><strong>{item.title}</strong><small>{done.toLocaleString("ar-EG")} من {item.items.length.toLocaleString("ar-EG")}</small></span>
                  {done === item.items.length ? <Check className="adhkar-category__check" size={17} /> : null}
                </button>
              );
            })}
          </div>

          <section className="adhkar-overview" aria-labelledby="active-adhkar-title">
            <div className="adhkar-overview__copy">
              <span className="adhkar-overview__icon"><CategoryIcon size={30} strokeWidth={1.45} /></span>
              <div><small>{category.timeLabel}</small><h2 id="active-adhkar-title">{category.title}</h2><p>{category.subtitle}</p></div>
            </div>
            <div className="adhkar-overview__actions">
              <button type="button" onClick={resetCategory}><RotateCcw size={17} /> إعادة الورد</button>
              <div className="adhkar-progress-ring" style={progressStyle}><span><strong>{categoryProgress.toLocaleString("ar-EG")}%</strong><small>{completedItems.toLocaleString("ar-EG")} مكتملة</small></span></div>
            </div>
          </section>

          <div className="dhikr-list">
            {category.items.map((item, index) => {
              const count = counts[item.id] ?? 0;
              const completed = count >= item.target;
              const itemProgress = Math.min((count / item.target) * 100, 100);
              const ringStyle = { "--item-progress": `${itemProgress * 3.6}deg` } as CSSProperties;
              return (
                <article className={completed ? "dhikr-card is-complete" : "dhikr-card"} key={item.id}>
                  <header className="dhikr-card__header">
                    <span>الذِّكر {String(index + 1).padStart(2, "0")}</span>
                    <span className="dhikr-card__target"><CircleDot size={15} /> يكرر {item.target.toLocaleString("ar-EG")} {item.target === 1 ? "مرة" : "مرات"}</span>
                  </header>
                  <p className="dhikr-card__text">{item.text}</p>
                  <span className="dhikr-card__reference">{item.reference}</span>
                  <footer className="dhikr-card__footer">
                    <button className="dhikr-reset" type="button" onClick={() => resetItem(item.id)} disabled={!count} aria-label="تصفير عداد هذا الذكر"><RefreshCw size={17} /></button>
                    <div className="dhikr-card__bar"><span style={{ width: `${itemProgress}%` }} /></div>
                    <button
                      className="dhikr-counter"
                      type="button"
                      onClick={() => increment(item.id, item.target)}
                      disabled={completed}
                      style={ringStyle}
                      aria-label={`تكرار الذكر، العدد الحالي ${count} من ${item.target}`}
                    >
                      <span>{completed ? <Check size={22} /> : <strong>{count.toLocaleString("ar-EG")}</strong>}<small>{completed ? "تم" : `من ${item.target.toLocaleString("ar-EG")}`}</small></span>
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

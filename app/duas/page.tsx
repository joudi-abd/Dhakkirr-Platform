"use client";

import { fallbackDuas } from "@/data/fallbackDuas";
import { getDuas } from "@/lib/api";
import type { Dua } from "@/types/islamic";
import { BookHeart, Bookmark, Check, Copy, Search, Sparkles } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

export default function DuasPage() {
  const [duas, setDuas] = useState<Dua[]>(fallbackDuas);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [showFavorites, setShowFavorites] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [copied, setCopied] = useState<string | null>(null);
  const [usingFallback, setUsingFallback] = useState(false);

  useEffect(() => {
    const favoritesTimer = window.setTimeout(() => {
      try { setFavorites(JSON.parse(localStorage.getItem("dhakkir-dua-favorites") ?? "[]")); } catch { /* defaults */ }
    }, 0);
    const controller = new AbortController();
    getDuas(controller.signal)
      .then((items) => {
        if (items.length) setDuas(items);
        else setUsingFallback(true);
      })
      .catch(() => setUsingFallback(true))
      .finally(() => setLoading(false));
    return () => { window.clearTimeout(favoritesTimer); controller.abort(); };
  }, []);

  const visibleDuas = useMemo(() => {
    const clean = query.trim().toLowerCase();
    return duas.filter((dua) => {
      const favoriteMatch = !showFavorites || favorites.includes(String(dua.id));
      const searchMatch = !clean || `${dua.title} ${dua.arabic} ${dua.category ?? ""}`.toLowerCase().includes(clean);
      return favoriteMatch && searchMatch;
    });
  }, [duas, favorites, query, showFavorites]);

  function toggleFavorite(id: string) {
    const next = favorites.includes(id) ? favorites.filter((item) => item !== id) : [...favorites, id];
    setFavorites(next);
    localStorage.setItem("dhakkir-dua-favorites", JSON.stringify(next));
  }

  async function copyDua(dua: Dua) {
    try {
      await navigator.clipboard.writeText(`${dua.arabic}${dua.reference ? `\n${dua.reference}` : ""}`);
      setCopied(String(dua.id));
      window.setTimeout(() => setCopied(null), 1800);
    } catch { setCopied(null); }
  }

  return (
    <main id="main-content">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow"><BookHeart size={17} /> ادعوني أستجب لكم</span>
          <h1>الأدعية المأثورة</h1>
          <p>أدعية مختارة من القرآن الكريم والسنة النبوية، لتكون قريبة منك في يومك وليلتك.</p>
        </div>
      </section>

      <section className="duas-section">
        <div className="container">
          <div className="duas-toolbar">
            <label className="filter-search"><Search size={19} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ابحث في الأدعية..." aria-label="ابحث في الأدعية" /></label>
            <button className={showFavorites ? "favorite-filter is-active" : "favorite-filter"} type="button" onClick={() => setShowFavorites((value) => !value)}><Bookmark size={18} fill={showFavorites ? "currentColor" : "none"} /> المفضلة <span>{favorites.length.toLocaleString("ar-EG")}</span></button>
          </div>
          <div className="data-note"><Sparkles size={15} /><span>{loading ? "جارٍ تحديث مجموعة الأدعية..." : usingFallback ? "نعرض المجموعة الأساسية المحفوظة لتعذر الاتصال مؤقتًا." : "تم تحديث الأدعية من المجموعة الموثقة."}</span></div>

          {visibleDuas.length ? (
            <div className="duas-grid">
              {visibleDuas.map((dua, index) => {
                const id = String(dua.id);
                const isFavorite = favorites.includes(id);
                return (
                  <article className="dua-card" key={id}>
                    <header><span>{dua.category || "دعاء مأثور"}</span><em>{(index + 1).toLocaleString("ar-EG")}</em></header>
                    <h2>{dua.title}</h2>
                    <p className="dua-card__arabic">{dua.arabic}</p>
                    {dua.translation ? <p className="dua-card__translation">{dua.translation}</p> : null}
                    <footer><span>{dua.reference || "من الأدعية المأثورة"}</span><div><button type="button" onClick={() => copyDua(dua)} aria-label="نسخ الدعاء">{copied === id ? <Check size={18} /> : <Copy size={18} />}</button><button className={isFavorite ? "is-favorite" : ""} type="button" onClick={() => toggleFavorite(id)} aria-label={isFavorite ? "إزالة من المفضلة" : "حفظ في المفضلة"}><Bookmark size={18} fill={isFavorite ? "currentColor" : "none"} /></button></div></footer>
                  </article>
                );
              })}
            </div>
          ) : <div className="empty-state">لا توجد أدعية مطابقة. غيّر عبارة البحث أو اعرض جميع الأدعية.</div>}
        </div>
      </section>
    </main>
  );
}

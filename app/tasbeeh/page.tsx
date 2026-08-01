"use client";

import { Check, CircleDot, RotateCcw, Sparkles, Target } from "lucide-react";
import { CSSProperties, useEffect, useMemo, useState } from "react";

const adhkar = [
  { label: "سُبْحَانَ اللَّهِ", value: "subhanallah" },
  { label: "الْحَمْدُ لِلَّهِ", value: "alhamdulillah" },
  { label: "اللَّهُ أَكْبَرُ", value: "allahuakbar" },
  { label: "لَا إِلَهَ إِلَّا اللَّهُ", value: "tahlil" },
  { label: "أَسْتَغْفِرُ اللَّهَ", value: "istighfar" },
];

export default function TasbeehPage() {
  const [selected, setSelected] = useState(adhkar[0].value);
  const [count, setCount] = useState(0);
  const [target, setTarget] = useState(33);
  const [lifetime, setLifetime] = useState(0);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const saved = window.localStorage.getItem("dhakkir-tasbeeh");
      if (saved) {
        try {
          const state = JSON.parse(saved) as { selected?: string; count?: number; target?: number; lifetime?: number };
          if (state.selected) setSelected(state.selected);
          if (typeof state.count === "number") setCount(state.count);
          if (typeof state.target === "number") setTarget(state.target);
          if (typeof state.lifetime === "number") setLifetime(state.lifetime);
        } catch { /* Keep safe defaults when stored data is invalid. */ }
      }
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem("dhakkir-tasbeeh", JSON.stringify({ selected, count, target, lifetime }));
  }, [count, hydrated, lifetime, selected, target]);

  const currentDhikr = useMemo(() => adhkar.find((item) => item.value === selected) ?? adhkar[0], [selected]);
  const progress = target ? Math.min((count / target) * 100, 100) : 0;
  const completed = count >= target;

  function increment() {
    setCount((value) => value + 1);
    setLifetime((value) => value + 1);
    if ("vibrate" in navigator) navigator.vibrate(18);
  }

  function reset() {
    setCount(0);
    if ("vibrate" in navigator) navigator.vibrate([20, 30, 20]);
  }

  const ringStyle = { "--progress": `${progress * 3.6}deg` } as CSSProperties;

  return (
    <main id="main-content">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow"><CircleDot size={17} /> ذكرٌ يطمئن به القلب</span>
          <h1>المسبحة الإلكترونية</h1>
          <p>اختر ذِكرك، حدّد هدفك، وابدأ التسبيح. يُحفظ عدّادك تلقائيًا على جهازك.</p>
        </div>
      </section>

      <section className="tasbeeh-section">
        <div className="container tasbeeh-layout">
          <aside className="tasbeeh-panel">
            <div className="panel-heading"><Sparkles size={19} /><div><strong>اختر الذِّكر</strong><span>ما ترغب في المواظبة عليه</span></div></div>
            <div className="dhikr-options" role="radiogroup" aria-label="اختر الذكر">
              {adhkar.map((item) => (
                <button className={selected === item.value ? "is-selected" : ""} type="button" role="radio" aria-checked={selected === item.value} onClick={() => { setSelected(item.value); setCount(0); }} key={item.value}>
                  <span>{item.label}</span>{selected === item.value ? <Check size={18} /> : null}
                </button>
              ))}
            </div>
            <label className="target-select"><span><Target size={17} /> الهدف</span><select value={target} onChange={(event) => { setTarget(Number(event.target.value)); setCount(0); }}><option value={33}>٣٣ مرة</option><option value={100}>١٠٠ مرة</option><option value={1000}>١٠٠٠ مرة</option></select></label>
            <div className="lifetime-stat"><small>إجمالي تسبيحاتك على هذا الجهاز</small><strong>{lifetime.toLocaleString("ar-EG")}</strong></div>
          </aside>

          <div className="counter-card">
            <div className="counter-card__top"><span>{currentDhikr.label}</span><button type="button" onClick={reset} aria-label="تصفير العداد"><RotateCcw size={18} /> تصفير</button></div>
            <button className="tasbeeh-ring" type="button" onClick={increment} style={ringStyle} aria-label={`إضافة تسبيحة، العدد الحالي ${count}`}>
              <span className="tasbeeh-ring__inner"><small>{completed ? "أحسنت، أكملت الهدف" : "اضغط للتسبيح"}</small><strong>{count.toLocaleString("ar-EG")}</strong><em>من {target.toLocaleString("ar-EG")}</em></span>
            </button>
            <div className="counter-card__progress"><span style={{ width: `${progress}%` }} /><div><span>تقدّم الورد</span><strong>{Math.round(progress).toLocaleString("ar-EG")}%</strong></div></div>
            <p>«وَالذَّاكِرِينَ اللَّهَ كَثِيرًا وَالذَّاكِرَاتِ أَعَدَّ اللَّهُ لَهُم مَّغْفِرَةً وَأَجْرًا عَظِيمًا»</p>
          </div>
        </div>
      </section>
    </main>
  );
}

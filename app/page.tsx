import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Clock3,
  Compass,
  Headphones,
  HeartHandshake,
  ListChecks,
  RotateCcw,
  Sparkles,
} from "lucide-react";

const services = [
  {
    title: "القرآن الكريم",
    description: "مصحف كامل بخط واضح، بحث شامل، وتلاوات بأصوات قرّاء مختارين.",
    href: "/quran",
    icon: BookOpen,
    label: "١١٤ سورة",
  },
  {
    title: "مواقيت الصلاة",
    description: "أوقات الصلوات اليومية محسوبة بدقة بناءً على موقعك الحالي.",
    href: "/prayer-times",
    icon: Clock3,
    label: "حسب موقعك",
  },
  {
    title: "اتجاه القبلة",
    description: "بوصلة تفاعلية تحدد اتجاه الكعبة المشرفة من أي مكان.",
    href: "/qibla",
    icon: Compass,
    label: "تحديد مباشر",
  },
  {
    title: "المسبحة الإلكترونية",
    description: "مساحة هادئة للذكر مع عدّاد وأهداف يومية محفوظة على جهازك.",
    href: "/tasbeeh",
    icon: RotateCcw,
    label: "ذِكر يومي",
  },
  {
    title: "الأدعية المأثورة",
    description: "مجموعة منتقاة من أدعية القرآن والسنة مع مصادرها.",
    href: "/duas",
    icon: HeartHandshake,
    label: "أدعية وأذكار",
  },
  {
    title: "الأذكار اليومية",
    description: "أوراد الصباح والمساء والنوم وما بعد الصلاة مع عدّاد لكل ذِكر.",
    href: "/adhkar",
    icon: ListChecks,
    label: "وردك اليومي",
  },
];

export default function Home() {
  return (
    <main id="main-content">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__pattern" aria-hidden="true" />
        <div className="container hero__grid">
          <div className="hero__content">
            <span className="eyebrow">
              <Sparkles size={16} aria-hidden="true" /> نورٌ يرافق يومك
            </span>
            <h1 id="hero-title" className="hero__verse">
              وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا
            </h1>
            <p className="hero__description">
              اقرأ، استمع، وداوم على الذِّكر في مساحةٍ واحدة صُمّمت لتكون رفيقك
              الإيماني كل يوم.
            </p>
            <div className="hero__actions">
              <Link className="button button--gold" href="/quran">
                ابدأ التلاوة <ArrowLeft size={20} aria-hidden="true" />
              </Link>
              <Link className="audio-link" href="/quran/1">
                <span className="audio-link__icon">
                  <Headphones size={20} aria-hidden="true" />
                </span>
                استمع الآن
              </Link>
            </div>
          </div>

          <div className="mihrab" aria-hidden="true">
            <span className="mihrab__arch mihrab__arch--one" />
            <span className="mihrab__arch mihrab__arch--two" />
            <span className="mihrab__arch mihrab__arch--three" />
            <span className="mihrab__glow" />
            <BookOpen className="mihrab__book" strokeWidth={1.2} />
            <span className="mihrab__star mihrab__star--one">✦</span>
            <span className="mihrab__star mihrab__star--two">✧</span>
            <span className="mihrab__star mihrab__star--three">✦</span>
          </div>
        </div>
      </section>

      <section className="quick-links" aria-label="خدمات سريعة">
        <div className="container quick-links__grid">
          {services.slice(0, 3).map(({ title, href, icon: Icon, label }) => (
            <Link className="quick-card" href={href} key={title}>
              <span className="quick-card__icon">
                <Icon size={30} strokeWidth={1.55} aria-hidden="true" />
              </span>
              <span>
                <strong>{title}</strong>
                <small>{label}</small>
              </span>
              <ArrowLeft className="quick-card__arrow" size={18} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section className="section services" aria-labelledby="services-title">
        <div className="container">
          <header className="section-heading section-heading--center">
            <span className="section-heading__ornament">✦</span>
            <p>كل ما تحتاجه في مكان واحد</p>
            <h2 id="services-title">خدمات تُعينك على زادك اليومي</h2>
            <span>
              أدوات بسيطة وموثوقة تساعدك على قراءة القرآن والمواظبة على العبادات.
            </span>
          </header>
          <div className="services__grid">
            {services.map(({ title, description, href, icon: Icon }) => (
              <Link className="service-card" href={href} key={title}>
                <span className="service-card__icon">
                  <Icon size={27} strokeWidth={1.55} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="service-card__link">
                  افتح الخدمة <ArrowLeft size={17} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="daily-moment">
        <div className="container daily-moment__card">
          <div className="daily-moment__copy">
            <span className="eyebrow eyebrow--dark">لحظة تدبُّر</span>
            <blockquote>
              «أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ»
            </blockquote>
            <p>الرعد — الآية ٢٨</p>
            <Link className="button button--outline" href="/duas">
              ابدأ وردك اليومي <ArrowLeft size={19} aria-hidden="true" />
            </Link>
          </div>
          <div className="daily-moment__seal" aria-hidden="true">
            <span>ذَكِّر</span>
            <small>فَإِنَّ الذِّكْرَى تَنْفَعُ الْمُؤْمِنِينَ</small>
          </div>
        </div>
      </section>
    </main>
  );
}

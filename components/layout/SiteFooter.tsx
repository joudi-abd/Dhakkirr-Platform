import Link from "next/link";
import { BookOpen, Heart } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div>
          <Link className="wordmark wordmark--footer" href="/">
            ذَكِّر<span aria-hidden="true">◆</span>
          </Link>
          <p>رفيقٌ رقمي يعينك على قراءة القرآن والذِّكر والصلاة بقلب حاضر.</p>
        </div>
        <div>
          <h2>الخدمات</h2>
          <Link href="/quran">القرآن الكريم</Link>
          <Link href="/tasbeeh">المسبحة الإلكترونية</Link>
          <Link href="/adhkar">الأذكار اليومية</Link>
          <Link href="/duas">الأدعية المأثورة</Link>
        </div>
        <div>
          <h2>صلاتك</h2>
          <Link href="/prayer-times">مواقيت الصلاة</Link>
          <Link href="/qibla">اتجاه القبلة</Link>
        </div>
        <div className="site-footer__verse">
          <BookOpen size={26} strokeWidth={1.4} aria-hidden="true" />
          <span>وَذَكِّرْ فَإِنَّ الذِّكْرَى تَنْفَعُ الْمُؤْمِنِينَ</span>
          <small>الذاريات — ٥٥</small>
        </div>
      </div>
      <div className="container site-footer__bottom">
        <span>© {new Date().getFullYear()} ذَكِّر</span>
        <span className="made-with">
          صُمّم بعناية <Heart size={14} fill="currentColor" aria-hidden="true" />
        </span>
      </div>
    </footer>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookHeart, BookOpen, Clock3, Compass, Hand, HeartHandshake, Menu, X } from "lucide-react";
import { useState } from "react";

const navigation = [
  { href: "/", label: "الرئيسية", icon: null },
  { href: "/quran", label: "القرآن الكريم", icon: BookOpen },
  { href: "/tasbeeh", label: "المسبحة", icon: Hand },
  { href: "/adhkar", label: "الأذكار", icon: BookHeart },
  { href: "/duas", label: "الأدعية", icon: HeartHandshake },
  { href: "/qibla", label: "القبلة", icon: Compass },
  { href: "/prayer-times", label: "مواقيت الصلاة", icon: Clock3 },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link className="wordmark" href="/" aria-label="ذَكِّر — الصفحة الرئيسية">
          ذَكِّر<span aria-hidden="true">◆</span>
        </Link>
        <nav className={`site-nav ${open ? "site-nav--open" : ""}`} aria-label="التنقل الرئيسي">
          {navigation.map(({ href, label, icon: Icon }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link className={active ? "is-active" : ""} href={href} key={href} onClick={() => setOpen(false)}>
                {Icon ? <Icon size={18} aria-hidden="true" /> : null}
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="site-header__actions">
          <Link className="prayer-chip" href="/prayer-times">
            <Clock3 size={18} aria-hidden="true" />
            <span>مواقيت اليوم</span>
          </Link>
          <button
            className="menu-button"
            type="button"
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}

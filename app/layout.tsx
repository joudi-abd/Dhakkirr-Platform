import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import "./globals.scss";

export const metadata: Metadata = {
  title: {
    default: "ذَكِّر | رفيقك الإيماني",
    template: "%s | ذَكِّر",
  },
  description:
    "اقرأ القرآن الكريم، استمع إلى التلاوات، وداوم على الذكر مع مواقيت الصلاة واتجاه القبلة.",
  other: { "codex-preview": "development" },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b3d32",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <a className="skip-link" href="#main-content">
          تخطَّ إلى المحتوى
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}

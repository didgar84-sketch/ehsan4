import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";

const vazir = Vazirmatn({
  subsets: ["arabic"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: "احسان دیدگر | آموزش تشریفات پذیرایی",
  description:
    "سایت معرفی شخصی و شغلی احسان دیدگر — مدیر تشریفات و مدرس تشریفات پذیرایی. آموزش سازمانی، استانداردسازی پذیرایی و اجرای حرفه‌ای.",
  keywords: [
    "آموزش تشریفات",
    "تشریفات پذیرایی",
    "آموزش پذیرایی سازمانی",
    "میز جلسه",
    "آداب معاشرت حرفه‌ای",
    "Ehsan Didgar",
  ],
  openGraph: {
    title: "احسان دیدگر | آموزش تشریفات پذیرایی",
    description:
      "آموزش لوکس و استاندارد تشریفات پذیرایی برای سازمان‌ها، رویدادها و مهمانی‌های سطح بالا.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "احسان دیدگر" }],
    locale: "fa_IR",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={vazir.className}>
      <body>{children}</body>
    </html>
  );
}

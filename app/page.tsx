import Sections from "@/components/Sections";

export default function Page() {
  // JSON-LD برای سئو (شخص/خدمت)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "احسان دیدگر",
    "jobTitle": "مدیر تشریفات و مدرس تشریفات پذیرایی",
    "knowsAbout": [
      "تشریفات پذیرایی",
      "آموزش تشریفات سازمانی",
      "آداب معاشرت حرفه‌ای",
      "چیدمان میز جلسه",
      "پذیرایی VIP"
    ],
    "url": "https://example.com",
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main>
        <Sections />
      </main>
    </>
  );
}

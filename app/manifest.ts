import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "احسان دیدگر | آموزش تشریفات",
    short_name: "تشریفات دیدگر",
    description: "آموزش تشریفات پذیرایی و استانداردسازی پذیرایی در سازمان‌ها و رویدادها.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#7dd3fc",
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}

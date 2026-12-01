import type { MetadataRoute } from "next";
import { locales } from "@/i18n/dictionaries";

const BASE = "https://privyl.vercel.app";
const PAGES = ["", "/docs", "/playground", "/benchmark", "/privacy", "/terms", "/security"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((page) =>
    locales.map((lang) => ({
      url: `${BASE}/${lang}${page}`,
      alternates: { languages: { en: `${BASE}/en${page}`, "pt-BR": `${BASE}/pt${page}` } },
    })),
  );
}

import type { MetadataRoute } from "next";
import { LANGUAGE_ALTERNATES, LOCALE_PATH, LOCALES } from "@/i18n/config";
import { absolute } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(Object.entries(LANGUAGE_ALTERNATES).map(([k, v]) => [k, absolute(v)]));
  return [
    ...LOCALES.map((l) => ({ url: absolute(LOCALE_PATH[l]), alternates: { languages }, changeFrequency: "monthly" as const, priority: 1 })),
    { url: absolute("/analisar"), changeFrequency: "monthly", priority: 0.9 },
  ];
}

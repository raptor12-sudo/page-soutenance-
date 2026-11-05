import type { MetadataRoute } from "next";
import { htmlLang, locales, routes, siteUrl } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const keys = (Object.keys(routes) as (keyof typeof routes)[]).filter((k) => k !== "investisseurs");
  return keys.flatMap((k) =>
    locales.map((l) => ({
      url: `${siteUrl}/${l}${routes[k]}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: k === "accueil" ? 1 : 0.7,
      alternates: { languages: Object.fromEntries(locales.map((x) => [htmlLang[x], `${siteUrl}/${x}${routes[k]}`])) },
    })),
  );
}

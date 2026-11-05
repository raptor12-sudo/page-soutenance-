import type { Metadata } from "next";
import { htmlLang, locales, routes, siteUrl, type Locale, type RouteKey } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";

export function pageMetadata(locale: Locale, key: RouteKey, description?: string): Metadata {
  const t = getDict(locale);
  const title = key === "accueil" ? t.meta.title : `${t.meta.pages[key as Exclude<RouteKey, "accueil">]} · SaytuMbay`;
  const desc = description ?? t.meta.description;
  const path = `/${locale}${routes[key]}`;
  return {
    title,
    description: desc,
    alternates: {
      canonical: path,
      languages: {
        ...Object.fromEntries(locales.map((l) => [htmlLang[l], `/${l}${routes[key]}`])),
        "x-default": `/fr${routes[key]}`,
      },
    },
    openGraph: {
      title,
      description: desc,
      url: `${siteUrl}${path}`,
      siteName: "SaytuMbay",
      locale: htmlLang[locale].replace("-", "_"),
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description: desc, site: "@SaytuMbay" },
    ...(key === "investisseurs" ? { robots: { index: false, follow: true } } : {}),
  };
}

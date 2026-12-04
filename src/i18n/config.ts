export const locales = ["fr", "en", "wo"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

/** BCP-47 tags used for <html lang> and hreflang. */
export const htmlLang: Record<Locale, string> = { fr: "fr-SN", en: "en", wo: "wo" };

/** Routes of the site. `equipe` is rendered as « À propos ». `investisseurs` is live but hidden from the menu (design decision). */
export const routes = {
  accueil: "",
  solution: "/solution",
  terrain: "/terrain",
  projets: "/projets",
  equipe: "/a-propos",
  investisseurs: "/investisseurs",
  contact: "/contact",
  mentions: "/mentions-legales",
} as const;
export type RouteKey = keyof typeof routes;

export const navKeys = ["accueil", "solution", "terrain", "projets", "equipe"] as const satisfies readonly RouteKey[];

export const href = (locale: Locale, key: RouteKey) => `/${locale}${routes[key]}`;

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://saytumbay.com").replace(/\/$/, "");

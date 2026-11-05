import "@fontsource/sora/400.css";
import "@fontsource/sora/600.css";
import "@fontsource/sora/700.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "../globals.css";

import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MotionProvider } from "@/components/motion";
import { htmlLang, isLocale, locales, siteUrl } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";
import { contact, socials } from "@/lib/content";

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export const viewport: Viewport = { themeColor: "#0F5A44", width: "device-width", initialScale: 1 };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = getDict(isLocale(locale) ? locale : "fr");
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t.meta.title, template: "%s" },
    description: t.meta.description,
    applicationName: "SaytuMbay",
    icons: { icon: "/assets/logo/saytumbay-icone-app.png", apple: "/assets/logo/saytumbay-icone-app.png" },
    manifest: "/manifest.webmanifest",
  };
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);

  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "SaytuMbay",
    url: siteUrl,
    logo: `${siteUrl}/assets/logo/saytumbay-icone-app.png`,
    slogan: t.sig,
    email: contact.email,
    telephone: contact.phone,
    address: { "@type": "PostalAddress", addressLocality: "Dakar", addressCountry: "SN" },
    founder: ["Tidiane Sow", "Ibrahima", "Abdou Aziz Kandji"].map((name) => ({ "@type": "Person", name })),
    sameAs: socials.map((s) => s.href),
  };

  return (
    <html lang={htmlLang[locale]}>
      <body>
        <a
          href="#contenu"
          className="sr-only z-50 rounded-full bg-nuit px-4 py-2 text-sable focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {t.ui.skip}
        </a>
        <MotionProvider>
          <Header locale={locale} t={t} />
          <main id="contenu">{children}</main>
          <Footer locale={locale} t={t} />
        </MotionProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      </body>
    </html>
  );
}

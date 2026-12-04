import { ContactSection } from "@/components/home/ContactSection";
import { Hero } from "@/components/home/Hero";
import { AgriSensService, ForWho, How, Meaning, Problem, StepsMarquee } from "@/components/home/Sections";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";

type P = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: P) {
  return pageMetadata((await params).locale, "accueil");
}

export default async function Home({ params }: P) {
  const { locale } = await params;
  const t = getDict(locale);
  return (
    <>
      <Hero locale={locale} t={t} />
      <StepsMarquee t={t} />
      <Meaning t={t} />
      <Problem t={t} />
      <How locale={locale} t={t} />
      <AgriSensService locale={locale} t={t} />
      <ForWho t={t} />
      <ContactSection locale={locale} t={t} />
    </>
  );
}

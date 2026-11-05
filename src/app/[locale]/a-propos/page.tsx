import { Band } from "@/components/Band";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { PageHero } from "@/components/ui";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";
import { team } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

type P = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  return pageMetadata(locale, "equipe", getDict(locale).eqX);
}

export default async function About({ params }: P) {
  const { locale } = await params;
  const t = getDict(locale);
  return (
    <>
      <section className="wrap flex flex-col gap-12 py-[clamp(64px,8vw,110px)]">
        <div className="flex flex-col gap-5">
          <PageHero kicker={t.eqK} title={t.eqT} />
          <Reveal as="p" delay={0.25} className="m-0 max-w-[640px] text-lg leading-[1.6] text-pretty">
            {t.eqX}
          </Reveal>
        </div>
        <Stagger className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-10">
          {team.map((name) => (
            <StaggerItem key={name} className="flex flex-col gap-1 border-t-2 border-nuit pt-5">
              <h2 className="m-0 text-2xl font-bold">{name}</h2>
              <span className="font-mono text-[13px] font-medium text-foret">{t.role}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </section>
      <Band locale={locale} t={t} />
    </>
  );
}

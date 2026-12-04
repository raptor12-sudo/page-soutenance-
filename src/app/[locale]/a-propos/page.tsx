import { Band } from "@/components/Band";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { PageHero, SectionHead } from "@/components/ui";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";
import { publication, team } from "@/lib/content";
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
          {team.map((m) => (
            <StaggerItem key={m.name} className="flex flex-col gap-1 border-t-2 border-nuit pt-5">
              <h2 className="m-0 text-2xl font-bold">{m.name}</h2>
              <span className="font-mono text-[13px] font-medium text-foret">
                {m.role} · {t.role}
              </span>
              {m.eng && <span className="text-[15px] text-ardoise">{t.engT}</span>}
            </StaggerItem>
          ))}
        </Stagger>

        <div className="flex flex-col gap-6 pt-4">
          <SectionHead kicker={t.resK} title={t.resT} titleClass="text-[clamp(26px,2.8vw,38px)] leading-[1.1]" />
          <Reveal delay={0.15}>
            <a
              href={publication.url}
              target="_blank"
              rel="noopener"
              className="group grid gap-4 rounded-[4px] border border-nuit/15 bg-white p-[clamp(20px,3vw,32px)] text-nuit no-underline transition-shadow duration-500 hover:shadow-[0_24px_50px_-30px_rgba(11,46,36,.45)] sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center"
            >
              <span className="font-mono text-[13px] font-medium text-signal">{publication.halId}</span>
              <span className="flex flex-col gap-1.5">
                <span className="text-lg leading-[1.3] font-bold text-balance">« {publication.title} »</span>
                <span className="font-mono text-[13px] text-ardoise">{publication.venue}</span>
              </span>
              <span className="font-mono text-[13px] tracking-[0.06em] whitespace-nowrap text-foret group-hover:text-signal">{t.resLink} →</span>
            </a>
          </Reveal>
        </div>
      </section>
      <Band locale={locale} t={t} />
    </>
  );
}

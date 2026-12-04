import { Band } from "@/components/Band";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { Photo } from "@/components/Photo";
import { Scrub } from "@/components/scrub";
import { PageHero, SectionHead } from "@/components/ui";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";
import { photos } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

type P = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  return pageMetadata(locale, "terrain", getDict(locale).terX);
}

export default async function Terrain({ params }: P) {
  const { locale } = await params;
  const t = getDict(locale);
  return (
    <>
      <section className="wrap flex flex-col gap-5 pt-[clamp(64px,8vw,110px)] pb-10">
        <PageHero kicker={t.terK} title={t.terT} />
        <Reveal delay={0.25} className="flex flex-wrap items-center gap-3">
          <span className="rounded-[14px] bg-signal px-3 py-1.5 font-mono text-xs font-medium tracking-[0.1em] text-nuit">{t.terS}</span>
          <p className="m-0 max-w-[640px] text-[17px] leading-[1.6] text-pretty">{t.terX}</p>
        </Reveal>
      </section>

      <section className="wrap grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-4 pb-[clamp(56px,7vw,100px)]">
        {photos.terrain.map((p, i) => (
          <Scrub key={p.src} y={[[40, -40], [90, -90], [20, -20]][i] as [number, number]} className="relative aspect-[4/5]">
            <Photo photo={p} alt={t.terPh[i]} sizes="(max-width: 768px) 100vw, 33vw" />
          </Scrub>
        ))}
      </section>

      <section className="bg-white">
        <div className="wrap flex flex-col gap-8 py-[clamp(56px,7vw,100px)]">
          <SectionHead kicker={t.newsK} title={t.newsT} titleClass="text-[clamp(28px,3.2vw,42px)] leading-[1.1]" />
          <Stagger className="flex flex-col border-t border-nuit/15">
            {t.news.map((a) => (
              <StaggerItem as="article" key={a.t} className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-x-8 gap-y-3 border-b border-nuit/15 py-7">
                <span className="font-mono text-sm font-medium text-signal">{a.d}</span>
                <div className="flex flex-col gap-2 sm:col-span-2">
                  <h3 className="m-0 text-[22px] leading-[1.25] font-bold">{a.t}</h3>
                  <p className="m-0 text-base leading-[1.55] text-pretty text-ardoise">{a.x}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <Band locale={locale} t={t} />
    </>
  );
}

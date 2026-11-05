import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { Photo } from "@/components/Photo";
import { ButtonLink } from "@/components/ui";
import { href, type Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";
import { photos } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

type P = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  return pageMetadata(locale, "investisseurs", getDict(locale).invX);
}

/** Page conservée mais retirée du menu (demande de l'équipe) : accessible par lien direct, non indexée. */
export default async function Investors({ params }: P) {
  const { locale } = await params;
  const t = getDict(locale);
  return (
    <section className="relative overflow-hidden bg-nuit text-sable">
      <div aria-hidden className="absolute -bottom-[40vw] -left-[20vw] size-[70vw] rounded-full border-[3px] border-normal" />
      <div aria-hidden className="pulse-dot absolute right-[6vw] bottom-12 size-12 rounded-full bg-signal" />
      <div className="wrap relative flex flex-col gap-12 py-[clamp(64px,8vw,120px)]">
        <div className="flex flex-col gap-5">
          <Reveal className="kicker text-signal">{t.invK}</Reveal>
          <Reveal as="h1" kind="title" delay={0.15} className="m-0 max-w-[900px] text-[clamp(36px,5vw,68px)] leading-[1.05] font-bold text-balance">
            {t.invT}
          </Reveal>
          <Reveal as="p" delay={0.25} className="m-0 max-w-[640px] text-lg leading-[1.6] text-pretty text-sable/85">
            {t.invX}
          </Reveal>
        </div>
        <Stagger className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-0.5 bg-sable/15">
          {t.invF.map((f) => (
            <StaggerItem key={f.k} className="flex flex-col gap-2.5 bg-nuit px-6 py-7">
              <span className="font-mono text-xs font-medium tracking-[0.12em] text-sable/70">{f.k}</span>
              <span className="text-[26px] leading-[1.2] font-bold">{f.v}</span>
            </StaggerItem>
          ))}
        </Stagger>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-3">
          {photos.invest.map((p, i) => (
            <div key={p.src} className="relative aspect-[16/10]">
              <Photo photo={p} alt={i ? "Récolte" : "Terrain agricole"} />
            </div>
          ))}
        </div>
        <ButtonLink href={`${href(locale, "contact")}?type=4`} className="self-start">
          {t.invC} →
        </ButtonLink>
      </div>
    </section>
  );
}

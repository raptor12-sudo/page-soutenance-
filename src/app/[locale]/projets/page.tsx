import { Band } from "@/components/Band";
import { Reveal } from "@/components/motion";
import { Scrub } from "@/components/scrub";
import { Photo } from "@/components/Photo";
import { ButtonLink, SectionHead } from "@/components/ui";
import { href, type Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";

type P = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  return pageMetadata(locale, "projets", getDict(locale).prX);
}

export default async function Projets({ params }: P) {
  const { locale } = await params;
  const t = getDict(locale);
  return (
    <>
      <section className="wrap flex flex-col gap-5 pt-[clamp(64px,8vw,110px)] pb-8">
        <SectionHead kicker={t.prK} title={t.prT} as="h1" titleClass="text-[clamp(40px,5.4vw,76px)] leading-[1.02] tracking-[-0.03em]" />
        <Reveal as="p" delay={0.25} className="m-0 max-w-[640px] text-lg leading-[1.6] text-pretty text-encre">
          {t.prX}
        </Reveal>
      </section>

      <section className="wrap flex flex-col pb-[clamp(56px,7vw,100px)]">
        {t.prL.map((p) => (
          <article
            key={p.n}
            className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] items-center gap-[clamp(24px,4vw,56px)] border-t border-nuit/15 py-[clamp(28px,4vw,48px)]"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-lin">
              <Scrub y={[-40, 40]} scale={[1.14, 1.14]} className="absolute inset-0">
                <Photo photo={{ src: p.img }} alt={p.t} sizes="(max-width: 900px) 100vw, 600px" />
              </Scrub>
            </div>
            <div className="flex min-w-0 flex-col gap-[14px]">
              <Reveal className="flex flex-wrap items-center gap-[14px]">
                <span className="font-mono text-sm font-medium text-signal">{p.n}</span>
                <span className="rounded-[14px] border border-foret px-2.5 py-1.5 font-mono text-xs font-medium tracking-[0.06em] text-foret uppercase">{p.s}</span>
              </Reveal>
              <Reveal as="h2" kind="title" delay={0.1} className="m-0 text-[clamp(26px,2.8vw,38px)] leading-[1.1] font-bold tracking-[-0.02em] text-balance">
                {p.t}
              </Reveal>
              <Reveal as="p" delay={0.2} className="m-0 max-w-[520px] text-[17px] leading-[1.6] text-pretty text-encre">
                {p.x}
              </Reveal>
            </div>
          </article>
        ))}
        <ButtonLink href={href(locale, "contact")} variant="foret" className="mt-6 self-start">
          {t.prCta}
        </ButtonLink>
      </section>
      <Band locale={locale} t={t} />
    </>
  );
}

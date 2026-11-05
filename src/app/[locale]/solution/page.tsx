import { Band } from "@/components/Band";
import { ForWhoCards } from "@/components/home/Sections";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { ButtonLink } from "@/components/ui";
import { href, type Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";

type P = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  return pageMetadata(locale, "solution", getDict(locale).solX);
}

export default async function Solution({ params }: P) {
  const { locale } = await params;
  const t = getDict(locale);
  return (
    <>
      <section className="relative overflow-hidden bg-foret text-sable">
        <div aria-hidden className="absolute -right-[10vw] -bottom-[30vw] size-[50vw] rounded-full border-[3px] border-sable opacity-60" />
        <div className="wrap relative flex flex-col gap-5 py-[clamp(64px,8vw,110px)]">
          <Reveal className="kicker">{t.solK}</Reveal>
          <Reveal as="h1" kind="title" delay={0.15} className="m-0 max-w-[900px] text-[clamp(36px,5vw,68px)] leading-[1.05] font-bold text-balance">
            {t.solT}
          </Reveal>
          <Reveal as="p" delay={0.25} className="m-0 max-w-[640px] text-[19px] leading-[1.6] text-pretty">
            {t.solX}
          </Reveal>
        </div>
      </section>

      <section className="wrap py-[clamp(56px,7vw,100px)]">
        <Stagger className="flex flex-col border-t border-nuit/15">
          {t.steps.map((s) => (
            <StaggerItem key={s.n} className="grid grid-cols-[56px_minmax(0,1fr)] gap-4 border-b border-nuit/15 py-[22px]">
              <span className="font-mono text-[15px] font-medium text-signal">{s.n}</span>
              <div className="flex flex-col gap-1.5">
                <h2 className="m-0 text-xl font-bold">{s.t}</h2>
                <p className="m-0 text-[15px] leading-[1.55] text-pretty text-ardoise">{s.d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="wrap pb-[clamp(56px,7vw,100px)]">
        <ForWhoCards t={t} />
      </section>

      <section className="wrap pb-[clamp(56px,7vw,100px)]">
        <ButtonLink href={href(locale, "contact")} variant="foret">
          {t.cta} →
        </ButtonLink>
      </section>
      <Band locale={locale} t={t} />
    </>
  );
}

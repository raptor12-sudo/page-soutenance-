import { Band } from "@/components/Band";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { Scrub } from "@/components/scrub";
import { ButtonLink, SectionHead } from "@/components/ui";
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

      <section className="wrap flex flex-col gap-8 py-[clamp(56px,7vw,100px)]">
        <Reveal className="kicker text-foret">{t.solStepsK}</Reveal>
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

      {/* AgriSens : la plateforme */}
      <section className="relative overflow-hidden bg-nuit text-sable">
        <Scrub rotate={[-6, 10]} y={[60, -60]} className="pointer-events-none absolute top-[10%] -right-[20vw] h-[26vw] w-[70vw]">
          <div aria-hidden className="h-full w-full -rotate-[16deg] rounded-full border-2 border-signal" />
        </Scrub>
        <div className="wrap relative grid gap-12 py-[clamp(64px,8vw,110px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="flex flex-col gap-5">
            <SectionHead kicker={t.agK} title={t.agT} kickerClass="text-signal" />
            <Reveal as="p" delay={0.2} className="m-0 max-w-[520px] text-[17px] leading-[1.6] text-pretty text-sable/85">
              {t.agX}
            </Reveal>
          </div>
          <Stagger className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-0.5 self-start bg-sable/15">
            {t.agL.map((a, i) => (
              <StaggerItem key={a.k} className="flex flex-col gap-3 bg-nuit p-6">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-medium text-signal">0{i + 1}</span>
                  <span className="font-mono text-xs font-medium tracking-[0.12em] text-sable/70">{a.k}</span>
                </div>
                <p className="m-0 text-base leading-[1.55] text-pretty">{a.v}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Cas d'usage : irrigation */}
      <section className="wrap grid gap-10 py-[clamp(56px,7vw,100px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start">
        <SectionHead kicker={t.irK} title={t.irT} />
        <Stagger className="m-0 flex flex-col border-t-2 border-nuit" step={0.08}>
          {t.irL.map((x) => (
            <StaggerItem key={x} className="flex items-center gap-4 border-b border-pierre py-4 text-lg font-semibold">
              <span aria-hidden className="size-2.5 shrink-0 rotate-45 bg-foret" />
              {x}
            </StaggerItem>
          ))}
        </Stagger>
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

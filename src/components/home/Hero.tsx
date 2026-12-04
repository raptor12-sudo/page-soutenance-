import { href, type Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/dictionaries";
import { photos } from "@/lib/content";
import { Reveal } from "../motion";
import { Photo } from "../Photo";
import { Scrub } from "../scrub";
import { ButtonLink, Dot } from "../ui";

export function Hero({ locale, t }: { locale: Locale; t: Dict }) {
  return (
    <section className="relative m-2 flex min-h-[min(88vh,860px)] flex-col overflow-hidden rounded-[24px] bg-foret text-sable sm:m-4 sm:rounded-[32px] md:flex-row md:items-center">
      {/* Disque-terre : photo en cercle + contour + pastille capteur (charte : « contour géant coupé par le bord ») */}
      <div className="pointer-events-none absolute top-auto -right-[34vw] -bottom-[38vw] aspect-square w-[108vw] md:top-1/2 md:-right-[22vw] md:bottom-auto md:w-[min(64vw,940px)] md:-translate-y-1/2">
        <Scrub offset={["start start", "end start"]} y={[0, 120]} scale={[1, 1.12]} rotate={[0, 10]} className="absolute inset-0">
        <div className="absolute -inset-[5%] rounded-full border-[5px] border-sable" />
        <div className="pointer-events-auto absolute inset-0">
          <Photo photo={photos.hero} alt="Agricultrice au champ" round priority sizes="(max-width: 768px) 100vw, 64vw" />
        </div>
        <span className="pulse-dot absolute top-[8%] left-[6%] aspect-square w-[9%] rounded-full bg-signal" />
        </Scrub>
      </div>
      {/* Orbite inclinée à 16° */}
      <Scrub
        offset={["start start", "end start"]}
        rotate={[0, 14]}
        y={[0, 90]}
        className="pointer-events-none absolute top-[18%] left-[46vw] hidden h-[22vw] w-[80vw] md:block"
      >
        <Reveal kind="up" delay={0.4} className="h-full w-full -rotate-[16deg] rounded-full border-2 border-signal">
          <span />
        </Reveal>
      </Scrub>

      <div className="wrap pointer-events-none relative pt-[clamp(56px,8vw,110px)] pb-[min(78vw,520px)] md:py-[clamp(64px,8vw,110px)]">
        <Scrub offset={["start start", "end start"]} y={[0, -90]} opacity={[1, 0.15]} className="pointer-events-auto flex max-w-[520px] flex-col gap-[26px] md:max-w-[min(520px,42vw)] md:min-w-[min(100%,320px)]">
          <Reveal className="flex items-center gap-3 kicker">
            <Dot />
            {t.heroK}
          </Reveal>
          <Reveal as="h1" kind="title" delay={0.15} className="m-0 text-[clamp(42px,6vw,92px)] leading-[0.98] font-bold tracking-[-0.03em] text-balance">
            {t.heroT}
          </Reveal>
          <Reveal as="p" delay={0.25} className="m-0 max-w-[520px] text-[clamp(17px,1.5vw,20px)] leading-[1.55] text-pretty">
            {t.heroS}
          </Reveal>
          <Reveal delay={0.35} className="mt-1.5 flex flex-wrap gap-3">
            <ButtonLink href={href(locale, "contact")}>{t.cta} →</ButtonLink>
            <ButtonLink href={href(locale, "solution")} variant="ghost-light" className="font-semibold">
              {t.heroC2}
            </ButtonLink>
          </Reveal>
        </Scrub>
      </div>
    </section>
  );
}

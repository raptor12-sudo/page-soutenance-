import { href, type Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/dictionaries";
import { Reveal } from "./motion";
import { ButtonLink } from "./ui";

/** Bandeau orange d'appel au pilote (absent des pages Contact et Investisseurs). */
export function Band({ locale, t }: { locale: Locale; t: Dict }) {
  return (
    <section className="relative overflow-hidden bg-signal">
      <div aria-hidden className="absolute -top-[14vw] -right-[8vw] size-[36vw] rounded-full border-[3px] border-nuit" />
      <div className="wrap relative flex flex-wrap items-end justify-between gap-7 py-[clamp(56px,7vw,96px)]">
        <div className="flex max-w-[680px] flex-col gap-[14px]">
          <Reveal as="h2" kind="title" className="m-0 text-[clamp(30px,4vw,54px)] leading-[1.05] font-bold text-balance text-nuit">
            {t.bandT}
          </Reveal>
          <Reveal as="p" delay={0.1} className="m-0 text-lg leading-[1.55] text-pretty text-nuit">
            {t.bandX}
          </Reveal>
        </div>
        <Reveal delay={0.2}>
          <ButtonLink href={href(locale, "contact")} variant="nuit">
            {t.cta} →
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

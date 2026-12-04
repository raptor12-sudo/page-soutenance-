import Image from "next/image";
import Link from "next/link";
import { href, navKeys, type Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/dictionaries";
import { contact, footerCredits, socials, unsplashProfile } from "@/lib/content";
import { LangSwitch } from "./Header";
import { SocialIcon } from "./icons";
import { ButtonLink } from "./ui";

const colHead = "kicker text-foret border-b border-pierre pb-2.5";

export function Footer({ locale, t }: { locale: Locale; t: Dict }) {
  return (
    <footer className="relative overflow-hidden border-t border-nuit/15 bg-sable text-nuit">
      <div className="wrap flex flex-col gap-14 pt-[clamp(56px,7vw,96px)] pb-7">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] items-start gap-x-8 gap-y-10">
          <div className="flex min-w-[min(100%,280px)] flex-col gap-[18px] sm:col-span-2">
            <Image src="/assets/logo/saytumbay-empilee-vert.webp" alt="saytumbay" width={150} height={99} className="my-1.5 h-auto w-[150px]" />
            <p className="m-0 max-w-[360px] text-xl leading-[1.35] font-semibold text-pretty">{t.sig}</p>
            <ButtonLink href={href(locale, "contact")} variant="foret" size="md" className="self-start">
              {t.cta} →
            </ButtonLink>
          </div>

          <nav aria-label={t.fNav} className="flex flex-col gap-3">
            <div className={colHead}>{t.fNav}</div>
            {navKeys.map((k, i) => (
              <Link key={k} href={href(locale, k)} className="min-h-7 text-base text-nuit no-underline hover:text-signal">
                {t.nav[i]}
              </Link>
            ))}
          </nav>

          <address className="flex flex-col gap-3 font-mono text-sm not-italic">
            <div className={`${colHead} font-sans`}>Contact</div>
            <a href={`mailto:${contact.email}`} className="leading-[1.4] text-nuit no-underline hover:text-signal">
              {contact.email}
            </a>
            <a href={`tel:${contact.phone}`} className="leading-[1.4] text-nuit no-underline hover:text-signal">
              {contact.phoneLabel}
            </a>
            <a href={contact.mapUrl} target="_blank" rel="noopener" className="flex items-start gap-2 leading-[1.4] text-nuit no-underline hover:text-signal">
              <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="mt-0.5 shrink-0 text-signal"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" /></svg>
              <span><span className="sr-only">{t.fAddr} : </span>{contact.city}</span>
            </a>
            <span className="leading-[1.4] text-foret">{contact.site}</span>
          </address>

          <div className="flex flex-col gap-3">
            <div className={colHead}>{t.fSoc}</div>
            <div className="flex flex-wrap gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={s.label}
                  title={s.label}
                  className="flex size-11 items-center justify-center rounded-full bg-foret text-sable no-underline hover:-translate-y-0.5 hover:bg-signal hover:text-nuit"
                >
                  <SocialIcon name={s.label} />
                </a>
              ))}
            </div>
            <span className="font-mono text-sm font-medium text-signal">@saytumbay</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-pierre pt-5 font-mono text-xs leading-normal text-ardoise">
          <span>© {new Date().getFullYear()} SaytuMbay · Dakar, Sénégal</span>
          <span className="flex flex-wrap gap-x-5 gap-y-1">
            <Link href={href(locale, "mentions")} className="text-ardoise hover:text-signal">{t.fLegal}</Link>
            <Link href={`${href(locale, "mentions")}#donnees`} className="text-ardoise hover:text-signal">{t.fPrivacy}</Link>
          </span>
          <span className="basis-full">
            {t.fPhotos} :{" "}
            {footerCredits.map((c, i) => (
              <span key={c.handle}>
                <a href={unsplashProfile(c.handle)} target="_blank" rel="noopener" className="text-ardoise">
                  {c.name}
                </a>
                {i < footerCredits.length - 1 ? ", " : ""}
              </span>
            ))}{" "}
            · via Unsplash
          </span>
          <LangSwitch locale={locale} variant="foot" />
        </div>
      </div>
    </footer>
  );
}

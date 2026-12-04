import { Suspense } from "react";
import type { Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/dictionaries";
import { contact } from "@/lib/content";
import { ContactForm } from "../ContactForm";
import { Reveal } from "../motion";
import { Scrub } from "../scrub";
import { SectionHead } from "../ui";

/** Formulaire « Devenir partenaire » en bas de l'accueil (même formulaire que la page Contact). */
export function ContactSection({ locale, t }: { locale: Locale; t: Dict }) {
  return (
    <section id="formulaire" className="relative scroll-mt-24 overflow-hidden bg-foret text-sable">
      <Scrub scale={[0.7, 1.25]} y={[80, -40]} className="pointer-events-none absolute -bottom-[22vw] -left-[14vw] size-[36vw] rounded-full border-[3px] border-sable opacity-40" />
      <div className="wrap relative grid grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))] items-start gap-14 py-[clamp(64px,8vw,110px)]">
        <div className="flex flex-col gap-5">
          <SectionHead kicker={t.ctK} title={t.ctT} kickerClass="text-signal" titleClass="text-[clamp(32px,4vw,56px)] leading-[1.05]" />
          <Reveal as="p" delay={0.2} className="m-0 max-w-[480px] text-lg leading-[1.6] text-pretty text-sable/90">
            {t.ctX}
          </Reveal>
          <Reveal delay={0.3} className="mt-2 flex flex-col gap-2 font-mono text-sm">
            <a href={`mailto:${contact.email}`} className="text-sable no-underline hover:text-signal">
              {contact.email}
            </a>
            <a href={`tel:${contact.phone}`} className="text-sable no-underline hover:text-signal">
              {contact.phoneLabel}
            </a>
          </Reveal>
        </div>
        <Reveal delay={0.2} className="text-nuit">
          <Suspense>
            <ContactForm locale={locale} t={t} />
          </Suspense>
        </Reveal>
      </div>
    </section>
  );
}

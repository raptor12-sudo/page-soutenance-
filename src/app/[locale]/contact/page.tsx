import Image from "next/image";
import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { Photo } from "@/components/Photo";
import { PageHero, SectionHead } from "@/components/ui";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";
import { photos } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

type P = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  return pageMetadata(locale, "contact", getDict(locale).ctX);
}

const card = "flex aspect-[3/2] overflow-hidden flex-col items-center justify-center gap-2 border border-nuit/12 bg-white p-6 text-center transition-transform duration-500 hover:-translate-y-1";

export default async function Contact({ params }: P) {
  const { locale } = await params;
  const t = getDict(locale);
  return (
    <>
      <section className="wrap grid grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))] items-start gap-14 py-[clamp(64px,8vw,110px)]">
        <div className="relative flex flex-col gap-5">
          <PageHero kicker={t.ctK} title={t.ctT} />
          <Reveal as="p" delay={0.25} className="m-0 max-w-[480px] text-lg leading-[1.6] text-pretty">
            {t.ctX}
          </Reveal>
          <Reveal delay={0.35} className="mt-3 flex items-center gap-[14px]" >
            <span className="size-16 rounded-full border-2 border-foret" />
            <span className="h-0.5 w-20 bg-foret" />
            <span className="pulse-dot size-5 rounded-full bg-signal" />
          </Reveal>
          <div className="relative mt-3 aspect-[4/3] max-w-[520px]">
            <Photo photo={photos.contact} alt="Partenaires sur le terrain" />
          </div>
        </div>
        <Reveal delay={0.2}>
          <Suspense>
            <ContactForm locale={locale} t={t} />
          </Suspense>
        </Reveal>
      </section>

      <section className="bg-white">
        <div className="wrap flex flex-col gap-8 py-[clamp(56px,7vw,100px)]">
          <SectionHead kicker={t.partK} title={t.partT} titleClass="text-[clamp(28px,3.2vw,42px)] leading-[1.1]" />
          <Stagger className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-4">
            <StaggerItem className={card}>
              <Image src="/assets/partenaires/africonnect.webp" alt="Africonnect+" width={800} height={600} sizes="300px" className="h-auto max-h-full w-auto max-w-full object-contain" />
            </StaggerItem>
            <StaggerItem className={card}>
              <span className="text-xl leading-[1.2] font-bold text-nuit">Tau Ndaw Yi</span>
              <span className="font-mono text-[13px] text-ardoise">{t.incub}</span>
            </StaggerItem>
            <StaggerItem className={card}>
              <span className="text-xl leading-[1.2] font-bold text-nuit">UCAD</span>
            </StaggerItem>
          </Stagger>
        </div>
      </section>
    </>
  );
}

import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/ui";
import type { Locale } from "@/i18n/config";
import { getLegal } from "@/i18n/legal";
import { pageMetadata } from "@/lib/seo";

type P = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  return pageMetadata(locale, "mentions", getLegal(locale).intro);
}

export default async function Mentions({ params }: P) {
  const { locale } = await params;
  const L = getLegal(locale);
  return (
    <section className="wrap grid grid-cols-1 gap-12 py-[clamp(64px,8vw,110px)] lg:grid-cols-[280px_minmax(0,1fr)]">
      <div className="lg:col-span-2 flex flex-col gap-5">
        <PageHero kicker={L.kicker} title={L.title} />
        <Reveal as="p" delay={0.2} className="m-0 max-w-[720px] text-base leading-[1.6] text-pretty text-encre">
          {L.intro}
        </Reveal>
        <span className="font-mono text-xs text-ardoise">{L.updated}</span>
      </div>

      <nav aria-label={L.title} className="hidden lg:block">
        <ol className="sticky top-28 m-0 flex list-none flex-col gap-1 border-l-2 border-pierre p-0">
          {L.sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="-ml-0.5 block border-l-2 border-transparent py-1.5 pl-4 text-sm text-nuit no-underline hover:border-signal hover:text-signal">
                {s.h}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="flex max-w-[760px] flex-col">
        {L.sections.map((s) => (
          <article key={s.id} id={s.id} className="scroll-mt-28 border-t border-nuit/15 py-8 first:border-t-2 first:border-nuit">
            <h2 className="m-0 mb-4 text-[22px] leading-[1.25] font-bold">{s.h}</h2>
            <div className="flex flex-col gap-3 text-base leading-[1.65] text-encre">
              {s.p.map((b, i) =>
                Array.isArray(b) ? (
                  <ul key={i} className="m-0 flex list-none flex-col gap-2 p-0">
                    {b.map((li) => (
                      <li key={li} className="flex gap-3">
                        <span aria-hidden className="mt-[9px] size-2 shrink-0 rotate-45 bg-foret" />
                        <span>{li}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p key={i} className="m-0 text-pretty">{b}</p>
                ),
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { href, locales, navKeys, routes, type Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/dictionaries";
import { smoothScroll } from "./motion";
import { ScrollProgress } from "./scrub";

/** Remplace le segment de langue dans le chemin courant. */
const swapLocale = (path: string, to: Locale) => {
  const parts = path.split("/");
  parts[1] = to;
  return parts.join("/") || `/${to}`;
};

export function LangSwitch({ locale, variant = "pill" }: { locale: Locale; variant?: "pill" | "foot" }) {
  const path = usePathname() || `/${locale}`;
  if (variant === "foot")
    return (
      <div className="flex items-center gap-2">
        {locales.map((l) => (
          <Link
            key={l}
            href={swapLocale(path, l)}
            hrefLang={l}
            aria-current={l === locale ? "true" : undefined}
            className={`inline-flex min-h-8 items-center px-2 font-mono text-xs font-medium no-underline ${l === locale ? "text-signal" : "text-ardoise hover:text-nuit"}`}
          >
            {l.toUpperCase()}
          </Link>
        ))}
      </div>
    );
  return (
    <div className="flex flex-none overflow-hidden rounded-[20px] border border-nuit/25">
      {locales.map((l) => (
        <Link
          key={l}
          href={swapLocale(path, l)}
          hrefLang={l}
          aria-current={l === locale ? "true" : undefined}
          className={`inline-flex min-h-8 items-center px-2.5 font-mono text-xs font-medium no-underline ${
            l === locale ? "bg-nuit text-sable" : "text-nuit hover:bg-nuit/5"
          }`}
        >
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}

export function Header({ locale, t }: { locale: Locale; t: Dict }) {
  const path = usePathname() || "";
  // Le menu est « ouvert pour un chemin donné » : il se ferme tout seul quand on change de page.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  const setOpen = (v: boolean | ((o: boolean) => boolean)) => setOpenOn((typeof v === "function" ? v(open) : v) ? path : null);
  const [scrolled, setScrolled] = useState(false);
  const current = path.replace(`/${locale}`, "") || "";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) smoothScroll.lenis?.stop();
    else smoothScroll.lenis?.start();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const items = navKeys.map((k, i) => ({ key: k, label: t.nav[i], to: href(locale, k), active: current === routes[k] }));

  return (
    <header
      className={`sticky top-0 z-40 border-b border-nuit/10 bg-sable/90 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? "shadow-[0_8px_30px_-18px_rgba(11,46,36,.35)]" : ""
      }`}
    >
      <div className="wrap flex items-center gap-4 py-3">
        <Link href={href(locale, "accueil")} className="flex flex-none" aria-label="saytumbay — accueil">
          <Image src="/assets/logo/saytumbay-horizontale-vert.webp" alt="saytumbay" width={124} height={24} priority className="h-auto w-[124px]" />
        </Link>

        <nav aria-label="Navigation principale" className="no-scrollbar ml-auto hidden min-w-0 items-center overflow-x-auto lg:flex">
          {items.map((n) => (
            <Link
              key={n.key}
              href={n.to}
              aria-current={n.active ? "page" : undefined}
              className={`relative inline-flex min-h-10 flex-none items-center px-[9px] text-sm font-semibold whitespace-nowrap text-nuit no-underline hover:text-signal`}
            >
              {n.label}
              {n.active && <motion.span layoutId="nav-line" className="absolute inset-x-[9px] bottom-0 h-0.5 bg-signal" />}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3 lg:ml-0">
          <div className="hidden sm:block">
            <LangSwitch locale={locale} />
          </div>
          <Link
            href={href(locale, "contact")}
            className="btn hidden min-h-11 flex-none items-center rounded-[22px] bg-signal px-[18px] text-sm font-bold whitespace-nowrap text-nuit no-underline hover:bg-nuit hover:text-sable sm:inline-flex"
          >
            {t.cta}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? t.ui.close : t.ui.menu}
            className="relative flex size-11 items-center justify-center rounded-full border border-nuit/25 bg-transparent lg:hidden"
          >
            <span className={`absolute h-0.5 w-5 bg-nuit transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[5px]"}`} />
            <span className={`absolute h-0.5 w-5 bg-nuit transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[5px]"}`} />
          </button>
        </div>
      </div>

      <ScrollProgress />
      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 69px)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
            className="overflow-hidden border-t border-nuit/10 bg-sable lg:hidden"
          >
            <div className="wrap flex h-full flex-col gap-8 py-8">
              <nav aria-label="Navigation mobile" className="flex flex-col">
                {items.map((n, i) => (
                  <motion.div key={n.key} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 + i * 0.05 }}>
                    <Link
                      href={n.to}
                      aria-current={n.active ? "page" : undefined}
                      className="flex items-center justify-between border-b border-pierre py-4 text-[28px] font-bold tracking-[-0.02em] text-nuit no-underline"
                    >
                      {n.label}
                      {n.active ? <span className="size-2.5 rounded-full bg-signal" /> : <span className="font-mono text-sm text-ardoise">0{i + 1}</span>}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
                <LangSwitch locale={locale} />
                <Link href={href(locale, "contact")} className="btn inline-flex min-h-14 items-center rounded-[28px] bg-signal px-7 font-bold text-nuit no-underline">
                  {t.cta} →
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

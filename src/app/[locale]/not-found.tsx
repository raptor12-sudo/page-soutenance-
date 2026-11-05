import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[60vh] flex-col justify-center gap-6 py-24">
      <span className="font-mono text-sm text-signal">404</span>
      <h1 className="m-0 text-[clamp(36px,5vw,68px)] leading-[1.05] font-bold">Page introuvable.</h1>
      <Link href="/fr" className="self-start border-b border-signal font-mono text-sm tracking-[0.1em] text-nuit no-underline">
        ← ACCUEIL
      </Link>
    </section>
  );
}

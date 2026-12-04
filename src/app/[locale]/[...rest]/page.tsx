import { notFound } from "next/navigation";

/** Toute URL inconnue sous /fr, /en, /wo affiche la page 404 de la charte. */
export default function CatchAll() {
  notFound();
}

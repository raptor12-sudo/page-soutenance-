/** Contenus non traduits : photos, crédits, équipe, partenaires, réseaux. */

export type Credit = { name: string; handle: string };
export type Photo = { src: string; credit?: Credit };

const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;

export const photos = {
  hero: { src: unsplash("1509099381441-ea3c0cf98b94"), credit: { name: "Annie Spratt", handle: "anniespratt" } },
  recolte: { src: "/assets/photos/oignons-frais.webp" },
  pourQui: [
    { src: unsplash("1761839257144-297ce252742e", 1200), credit: { name: "Land O'Lakes, Inc.", handle: "landolakesinc" } },
    { src: unsplash("1761634373241-5abcfcaa0c39", 1200), credit: { name: "alexandr Kornienko", handle: "alenkadr" } },
    { src: unsplash("1741874299706-2b8e16839aaa", 1200), credit: { name: "Richard Nyoni", handle: "richard_nyoni" } },
    { src: unsplash("1509100194014-d49809396daa", 1200), credit: { name: "Annie Spratt", handle: "anniespratt" } },
  ],
  terrain: [
    { src: "/assets/photos/irrigation-solaire.webp" },
    { src: "/assets/photos/stock-oignons.webp" },
    { src: "/assets/photos/oignon-pourri-2.webp" },
  ],
  invest: [
    { src: unsplash("1768775517205-7f4bc1b3f771", 1200), credit: { name: "BLOG REGION", handle: "blog_region" } },
    { src: unsplash("1530507629858-e4977d30e9e0", 1200), credit: { name: "Nandhu Kumar", handle: "nandhukumarndd" } },
  ],
  contact: { src: unsplash("1778079198867-3f784be738b6", 1200), credit: { name: "Hendrik Morkel", handle: "hendrikmorkel" } },
} satisfies Record<string, Photo | Photo[]>;

/** Liste des crédits affichés dans le pied de page (ordre de la maquette). */
export const footerCredits: Credit[] = [
  { name: "Annie Spratt", handle: "anniespratt" },
  { name: "Nandhu Kumar", handle: "nandhukumarndd" },
  { name: "BLOG REGION", handle: "blog_region" },
  { name: "Hendrik Morkel", handle: "hendrikmorkel" },
  { name: "Richard Nyoni", handle: "richard_nyoni" },
  { name: "alexandr Kornienko", handle: "alenkadr" },
  { name: "Land O'Lakes, Inc.", handle: "landolakesinc" },
];

export const unsplashProfile = (handle: string) =>
  `https://unsplash.com/@${handle}?utm_source=saytumbay&utm_medium=referral`;

export const team = [
  { name: "Tidiane Sow", role: "CEO", eng: true },
  { name: "Ibrahima Fall", role: "CTO", eng: true },
  { name: "Abdou Aziz Kandji", role: "CPO", eng: false },
];

/** Publication scientifique (notice HAL). */
export const publication = {
  title: "SaytuMbay : Une Plateforme IoT-IA pour l'Agriculture de Précision au Sénégal",
  venue: "COC'2026 · Université Iba Der Thiam de Thiès",
  halId: "hal-05571878v1",
  url: "https://hal.science/hal-05571878v1",
};

export const contact = {
  email: "contact@saytumbay.com",
  phone: "+221770889408",
  phoneLabel: "+221 77 088 94 08",
  city: "Dakar, Sénégal",
  mapUrl: "https://www.google.com/maps/place/Dakar,+S%C3%A9n%C3%A9gal",
  site: "saytumbay.com",
};

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/saytumbay/" },
  { label: "Instagram", href: "https://www.instagram.com/saytumbay.officiel/" },
  { label: "X", href: "https://x.com/SaytuMbay" },
  { label: "TikTok", href: "https://www.tiktok.com/@saytumbay" },
] as const;

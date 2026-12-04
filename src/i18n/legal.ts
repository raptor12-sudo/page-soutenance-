import type { Locale } from "./config";

type Section = { id: string; h: string; p: (string | string[])[] };
export type Legal = { kicker: string; title: string; intro: string; updated: string; sections: Section[] };

const fr: Legal = {
  kicker: "INFORMATIONS LÉGALES",
  title: "Mentions légales et confidentialité.",
  intro:
    "Conformément à la loi n° 2008-08 du 25 janvier 2008 sur les transactions électroniques et à la loi n° 2008-12 du 25 janvier 2008 sur la protection des données à caractère personnel (République du Sénégal).",
  updated: "Dernière mise à jour : décembre 2026",
  sections: [
    {
      id: "editeur",
      h: "1. Éditeur du site",
      p: [
        "Le site saytumbay.com est édité par SaytuMbay, startup sénégalaise de solutions IoT pour l'agriculture.",
        ["Siège : Dakar, Sénégal", "Téléphone : +221 77 088 94 08", "E-mail : contact@saytumbay.com"],
        "Directeur de la publication : Tidiane Sow, CEO et cofondateur.",
      ],
    },
    {
      id: "hebergeur",
      h: "2. Hébergement",
      p: ["Le site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis — vercel.com."],
    },
    {
      id: "propriete",
      h: "3. Propriété intellectuelle",
      p: [
        "Le nom SaytuMbay, le logo, la charte graphique, les textes et les visuels propres à SaytuMbay sont protégés. Toute reproduction ou adaptation, totale ou partielle, sans autorisation écrite préalable est interdite.",
        "Certaines photographies proviennent d'Unsplash et sont utilisées selon la licence Unsplash ; leurs auteurs sont cités sur les images et en pied de page. Polices : Sora et IBM Plex Mono (SIL Open Font License).",
      ],
    },
    {
      id: "donnees",
      h: "4. Données personnelles",
      p: [
        "Le formulaire de contact recueille votre nom, votre organisation (facultatif), votre e-mail ou numéro WhatsApp, votre profil et votre message.",
        [
          "Finalité : répondre à votre demande et, le cas échéant, échanger sur un projet ou un partenariat.",
          "Base : votre consentement, donné en envoyant le formulaire.",
          "Destinataires : la seule équipe SaytuMbay. Aucune donnée n'est vendue ni cédée.",
          "Sous-traitants techniques : Vercel (hébergement) et Resend (acheminement des e-mails), situés aux États-Unis.",
          "Durée de conservation : le temps nécessaire au traitement de votre demande, puis au plus 3 ans après le dernier échange.",
        ],
        "Vous disposez d'un droit d'accès, de rectification, d'opposition et de suppression de vos données. Pour l'exercer, écrivez à contact@saytumbay.com. Vous pouvez aussi saisir la Commission de Protection des Données Personnelles (CDP) — www.cdp.sn.",
      ],
    },
    {
      id: "cookies",
      h: "5. Cookies",
      p: ["Ce site n'utilise ni cookie publicitaire ni outil de mesure d'audience. Seuls les éléments techniques nécessaires à son fonctionnement sont utilisés."],
    },
    {
      id: "responsabilite",
      h: "6. Responsabilité",
      p: [
        "Les informations publiées sont fournies à titre indicatif. Les projets présentés sont en cours de développement : les statuts affichés (prototype, pilote, exploration) ne constituent pas une offre commerciale. SaytuMbay ne saurait être tenue responsable du contenu des sites externes vers lesquels pointent des liens.",
      ],
    },
    {
      id: "droit",
      h: "7. Droit applicable",
      p: ["Les présentes mentions sont régies par le droit sénégalais. Tout litige relève de la compétence des juridictions de Dakar."],
    },
  ],
};

const en: Legal = {
  kicker: "LEGAL INFORMATION",
  title: "Legal notice and privacy.",
  intro:
    "In accordance with Law No. 2008-08 of 25 January 2008 on electronic transactions and Law No. 2008-12 of 25 January 2008 on the protection of personal data (Republic of Senegal). The French version prevails.",
  updated: "Last updated: December 2026",
  sections: [
    {
      id: "editeur",
      h: "1. Publisher",
      p: [
        "saytumbay.com is published by SaytuMbay, a Senegalese startup building IoT solutions for agriculture.",
        ["Head office: Dakar, Senegal", "Phone: +221 77 088 94 08", "Email: contact@saytumbay.com"],
        "Publication director: Tidiane Sow, CEO and co-founder.",
      ],
    },
    { id: "hebergeur", h: "2. Hosting", p: ["The site is hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA — vercel.com."] },
    {
      id: "propriete",
      h: "3. Intellectual property",
      p: [
        "The SaytuMbay name, logo, visual identity, texts and original visuals are protected. Any reproduction or adaptation without prior written consent is prohibited.",
        "Some photographs come from Unsplash under the Unsplash licence; their authors are credited on the images and in the footer. Fonts: Sora and IBM Plex Mono (SIL Open Font License).",
      ],
    },
    {
      id: "donnees",
      h: "4. Personal data",
      p: [
        "The contact form collects your name, organisation (optional), email or WhatsApp number, profile and message.",
        [
          "Purpose: to answer your request and, where relevant, discuss a project or partnership.",
          "Legal basis: your consent, given by submitting the form.",
          "Recipients: the SaytuMbay team only. No data is sold or transferred.",
          "Technical processors: Vercel (hosting) and Resend (email delivery), located in the United States.",
          "Retention: as long as needed to handle your request, then at most 3 years after the last exchange.",
        ],
        "You have the right to access, correct, object to and delete your data. Write to contact@saytumbay.com. You may also contact Senegal's Personal Data Protection Commission (CDP) — www.cdp.sn.",
      ],
    },
    { id: "cookies", h: "5. Cookies", p: ["This site uses no advertising cookies and no audience-measurement tools. Only technical elements required for it to work are used."] },
    {
      id: "responsabilite",
      h: "6. Liability",
      p: [
        "Information is provided for guidance only. The projects shown are under development: the statuses displayed (prototype, pilot, exploring) are not a commercial offer. SaytuMbay is not responsible for the content of external sites linked from this site.",
      ],
    },
    { id: "droit", h: "7. Governing law", p: ["This notice is governed by Senegalese law. Any dispute falls under the jurisdiction of the courts of Dakar."] },
  ],
};

export const getLegal = (l: Locale): Legal => (l === "en" ? en : fr);

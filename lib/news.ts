import type { Locale } from "./i18n";
import { siteImages } from "./content";

export type NewsArticle = {
  slug: string;
  title: string;
  excerpt: string;
  body: string[];
  image: string;
  date?: string;
};

const fr: NewsArticle[] = [
  {
    slug: "forum-congres-afwasa-yaounde",
    title: "Forum & Congrès AFWASA — Yaoundé",
    excerpt:
      "Grâce aux données de plus de 250 projets en Afrique, EDE engage une action pour améliorer les politiques publiques d'assainissement.",
    body: [
      "Grâce à l'exploitation des données de plus de 250 projets réalisés en Afrique ces 25 dernières années, le Cabinet EDE s'engage dans une action forte dans l'objectif de contribuer à l'amélioration des politiques publiques d'assainissement.",
      "Vous êtes invité à participer au lancement de cette initiative afin de définir ensemble ses principales étapes.",
    ],
    image: siteImages.conference,
    date: "2026",
  },
  {
    slug: "celebration-des-25-ans-du-cabinet-ede",
    title: "Célébration des 25 ans du Cabinet EDE International",
    excerpt:
      "Au Congrès AfWASA 2026, EDE célèbre 25 ans d'engagement pour l'assainissement durable en Afrique.",
    body: [
      "À l'occasion du Congrès International AfWASA 2026, EDE International célèbre ses 25 ans d'engagement au service de l'assainissement durable en Afrique.",
      "Cette célébration sera marquée par un cocktail autour du thème : « Exploiter les données africaines pour accélérer l'accès aux services d'assainissement ».",
    ],
    image: siteImages.teamAfrica,
    date: "2026",
  },
  {
    slug: "renouvellement-des-certifications-iso-9001-2015-et-iso-14001-2015",
    title: "Renouvellement des certifications ISO 9001 :2015 et ISO 14001 :2015",
    excerpt:
      "Réaffirmation de l'engagement qualité, environnement et amélioration continue.",
    body: [
      "Le Cabinet EDE International renouvelle ses certifications ISO 9001 :2015 et ISO 14001 :2015, réaffirmant son engagement en faveur de la qualité, de l'environnement et de l'amélioration continue.",
      "EDE International — 25 ans : un parcours au service de l'eau, de l'assainissement et de l'environnement en Afrique.",
    ],
    image: siteImages.certification,
    date: "2025",
  },
  {
    slug: "journee-mondiale-des-toilettes-2023",
    title: "Journée mondiale des toilettes 2023",
    excerpt: "EDE rappelle l'importance de l'accès à l'assainissement pour tous en Afrique.",
    body: [
      "À l'occasion de la Journée mondiale des toilettes, le Cabinet EDE souligne le rôle central de l'assainissement inclusif dans la réalisation des ODD.",
    ],
    image: siteImages.sanitation,
    date: "2023",
  },
  {
    slug: "participation-au-forum-mondial-de-leau-le-24-mai-2024",
    title: "Participation au Forum mondial de l'eau — 24 mai 2024",
    excerpt: "EDE présente son expertise en gouvernance et financement des services WASH.",
    body: [
      "Le Cabinet EDE International participe au Forum mondial de l'eau pour partager les enseignements de ses projets en Afrique subsaharienne.",
    ],
    image: siteImages.hero,
    date: "2024",
  },
];

const en: NewsArticle[] = [
  {
    slug: "forum-congres-afwasa-yaounde",
    title: "AFWASA Forum & Congress — Yaoundé",
    excerpt:
      "Drawing on 250+ projects across Africa, EDE strengthens public sanitation policies.",
    body: [
      "By leveraging data from more than 250 projects completed across Africa over the past 25 years, EDE is launching a strong initiative to improve public sanitation policies.",
      "You are invited to take part in launching this initiative and defining its key milestones together.",
    ],
    image: siteImages.conference,
    date: "2026",
  },
  {
    slug: "celebration-des-25-ans-du-cabinet-ede",
    title: "Celebrating 25 years of EDE International",
    excerpt:
      "At AfWASA Congress 2026, EDE celebrates 25 years of commitment to sustainable sanitation in Africa.",
    body: [
      "On the occasion of the 2026 AfWASA International Congress, EDE International celebrates 25 years of commitment to sustainable sanitation in Africa.",
      "The celebration will feature a cocktail around the theme: harnessing African data to accelerate access to sanitation services.",
    ],
    image: siteImages.teamAfrica,
    date: "2026",
  },
  {
    slug: "renouvellement-des-certifications-iso-9001-2015-et-iso-14001-2015",
    title: "Renewal of ISO 9001:2015 and ISO 14001:2015 certifications",
    excerpt: "Reaffirming our commitment to quality, environment and continuous improvement.",
    body: [
      "EDE International renews its ISO 9001:2015 and ISO 14001:2015 certifications, reaffirming its commitment to quality, the environment and continuous improvement.",
      "EDE International — 25 years serving water, sanitation and the environment across Africa.",
    ],
    image: siteImages.certification,
    date: "2025",
  },
  {
    slug: "journee-mondiale-des-toilettes-2023",
    title: "World Toilet Day 2023",
    excerpt: "EDE highlights the importance of sanitation access for all in Africa.",
    body: [
      "On World Toilet Day, EDE underscores the central role of inclusive sanitation in achieving the SDGs.",
    ],
    image: siteImages.sanitation,
    date: "2023",
  },
  {
    slug: "participation-au-forum-mondial-de-leau-le-24-mai-2024",
    title: "World Water Forum participation — 24 May 2024",
    excerpt: "EDE shares expertise on WASH governance and service financing.",
    body: [
      "EDE International takes part in the World Water Forum to share lessons from its projects in sub-Saharan Africa.",
    ],
    image: siteImages.hero,
    date: "2024",
  },
];

export function getNewsArticles(locale: Locale): NewsArticle[] {
  return locale === "en" ? en : fr;
}

export function getNewsArticle(locale: Locale, slug: string): NewsArticle | undefined {
  return getNewsArticles(locale).find((a) => a.slug === slug);
}

export function getNewsSlugs(locale: Locale): string[] {
  return getNewsArticles(locale).map((a) => a.slug);
}

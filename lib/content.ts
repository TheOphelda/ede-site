import type { Locale } from "./i18n";

export type NavItem = { href: string; label: string };

export type DiscoverCard = {
  title: string;
  subtitle: string;
  image: string;
  body: string;
  bullets: string[];
};

export type HeroSlide = {
  image: string;
  highlight: string;
  title: string;
  caption: string;
  accent: "blue" | "teal" | "red" | "green";
};

type SiteContent = {
  meta: { title: string; description: string };
  nav: NavItem[];
  cta: { contact: string; careers: string };
  sigle: { env: string; dechet: string; eau: string };
  home: {
    hero: {
      eyebrow: string;
      title: string;
      subtitle: string;
      ctaPrimary: string;
      ctaSecondary: string;
    };
    heroSlides: HeroSlide[];
    stats: { value: string; label: string }[];
    pillars: {
      title: string;
      desc: string;
      accent: "blue" | "teal" | "red" | "green";
      image: string;
    }[];
    about: { title: string; body: string[] };
    subsidiaries: string;
    discover: { title: string; subtitle: string; cards: DiscoverCard[] };
    map: {
      title: string;
      subtitle: string;
      hint: string;
      cta: string;
      hoverCountry: string;
      projectsLabel: string;
      noProjects: string;
      legendHq: string;
      legendActive: string;
    };
    news: { title: string; items: { title: string; excerpt: string; image: string }[] };
    ctaBand: { title: string; text: string; button: string };
  };
  footer: {
    tagline: string;
    quickLinks: string;
    follow: string;
    contact: string;
    address: string[];
    hours: string;
  };
};

/** Visuels stock (Pexels) — eau, assainissement, Afrique, ingénierie */
const images = {
  hero: "/images/stock/hero.jpg",
  sanitation: "/images/stock/sanitation.jpg",
  waterCommunity: "/images/stock/water-community.jpg",
  environment: "/images/stock/environment.jpg",
  engineering: "/images/stock/engineering.jpg",
  partners: "/images/stock/partners.jpg",
  clients: "/images/stock/clients.jpg",
  conference: "/images/stock/conference.jpg",
  certification: "/images/stock/certification.jpg",
  teamAfrica: "/images/stock/team-africa.jpg",
  treatmentPlant: "/images/stock/treatment-plant.jpg",
  africaLandscape: "/images/stock/africa-landscape.jpg",
  /** Anciennes images Drupal (secours si présentes sur le miroir) */
  legacy: {
    hero: "/system/files/styles/super_large_1920_1080_/private/2024-07/Assainissement.jpg?itok=bAIJx9sl",
    environnement:
      "/system/files/styles/super_large_1920_1080_/private/2024-07/Environnement.JPG?itok=z9_VYnkh",
    eau: "/system/files/styles/super_large_1920_1080_/private/2024-07/Eau.JPG?itok=rs5vn-Ke",
    expertise: "/system/files/styles/super_large_1920_1080_/private/2024-07/Socio-economie.png?itok=-8VFy-cv",
    news1: "/system/files/styles/super_large_1920_1080_/private/2026-02/afwasa-yaounde.png?itok=KLBHaia6",
    news2: "/system/files/styles/super_large_1920_1080_/private/2026-01/iso-certifications.png?itok=zn5Xbm7E",
    coeurMetier:
      "/system/files/styles/medium_large_560x400_/private/2023-04/coeur-de-metier.png?itok=fiy4OFb8",
    partenaires:
      "/system/files/styles/medium_large_560x400_/private/2023-04/partenaire-financier.png?itok=5uQ_evpn",
    clients: "/system/files/styles/medium_large_560x400_/private/2023-04/clients.png?itok=t8X52J6A",
  },
};

const discoverFr: DiscoverCard[] = [
  {
    title: "Notre cœur de métier",
    subtitle: "Une chaîne de valeur structurée",
    image: images.engineering,
    body: "Nous couvrons l'intégralité du cycle projet : diagnostic et études de faisabilité, conception technique et APD, passation des marchés, contrôle et supervision des travaux, accompagnement institutionnel et renforcement de capacités.",
    bullets: [
      "Études techniques et faisabilité",
      "Maîtrise d'œuvre et contrôle travaux",
      "Assistance à maîtrise d'ouvrage",
      "Évaluation environnementale et sociale",
      "Renforcement de capacités",
    ],
  },
  {
    title: "Nos partenaires",
    subtitle: "Ces institutions nous font confiance",
    image: images.partners,
    body: "Nous travaillons aux côtés des grandes institutions de financement du développement, des agences de coopération bilatérale et des organisations multilatérales.",
    bullets: [
      "Banque Mondiale",
      "Banque Africaine de Développement",
      "Union Européenne",
      "AFD – Agence Française de Développement",
      "BID, BOAD, KfW, JICA, USAID",
    ],
  },
  {
    title: "Nos clients",
    subtitle: "Ces organisations ont choisi EDE",
    image: images.clients,
    body: "Ministères, sociétés nationales d'eau et d'assainissement, collectivités locales, ONG et opérateurs privés partagent l'exigence d'une expertise rigoureuse.",
    bullets: [
      "Ministères de l'Eau et de l'Assainissement",
      "Sociétés nationales (SONES, ONAS, SDE…)",
      "Collectivités et agences municipales",
      "ONG internationales et locales",
      "Opérateurs privés du secteur",
    ],
  },
];

const discoverEn: DiscoverCard[] = [
  {
    title: "Our core business",
    subtitle: "A structured value chain",
    image: images.engineering,
    body: "We cover the full project cycle: diagnostics and feasibility studies, technical design, procurement, works supervision, institutional support and capacity building.",
    bullets: [
      "Technical and feasibility studies",
      "Design and works supervision",
      "Owner's engineering",
      "Environmental and social assessment",
      "Capacity building",
    ],
  },
  {
    title: "Our partners",
    subtitle: "Institutions that trust us",
    image: images.partners,
    body: "We work alongside major development finance institutions, bilateral cooperation agencies and multilateral organisations.",
    bullets: [
      "World Bank",
      "African Development Bank",
      "European Union",
      "AFD – French Development Agency",
      "IsDB, BOAD, KfW, JICA, USAID",
    ],
  },
  {
    title: "Our clients",
    subtitle: "Organisations that choose EDE",
    image: images.clients,
    body: "Ministries, national water and sanitation utilities, local authorities, NGOs and private operators rely on our long-term commitment.",
    bullets: [
      "Water and sanitation ministries",
      "National utilities (SONES, ONAS, SDE…)",
      "Municipal agencies",
      "International and local NGOs",
      "Private sector operators",
    ],
  },
];

const fr: SiteContent = {
  meta: {
    title: "Cabinet EDE International — Ingénierie WASH en Afrique",
    description:
      "Cabinet panafricain d'ingénierie conseil en eau, assainissement, environnement et socio-économie. 25 ans, 25 pays, 300+ projets.",
  },
  nav: [
    { href: "", label: "Accueil" },
    { href: "/qui-sommes-nous", label: "Qui sommes-nous" },
    { href: "/decouvrir-ede", label: "Découvrir EDE" },
    { href: "/expertises", label: "Expertises" },
    { href: "/projets", label: "Projets phares" },
    { href: "/actualites", label: "Actualités" },
    { href: "/contact", label: "Contact" },
  ],
  cta: { contact: "Nous contacter", careers: "Rejoindre EDE" },
  sigle: { env: "Environnement", dechet: "Déchet", eau: "Eau" },
  home: {
    hero: {
      eyebrow: "Cabinet panafricain · Depuis 2001",
      title: "L'eau, l'assainissement et l'environnement au service de l'Afrique",
      subtitle:
        "En Afrique subsaharienne, EDE conçoit et déploie des stratégies et solutions techniques alignées sur les Objectifs de Développement Durable.",
      ctaPrimary: "Découvrir EDE",
      ctaSecondary: "Carte des projets",
    },
    heroSlides: [
      {
        highlight: "EDE c'est",
        title: "L'Assainissement",
        caption: "Pour des solutions d'assainissement durable",
        image: images.sanitation,
        accent: "red",
      },
      {
        highlight: "EDE c'est aussi",
        title: "L'Environnement",
        caption: "Pour l'application des normes",
        image: images.environment,
        accent: "teal",
      },
      {
        highlight: "EDE c'est aussi",
        title: "L'eau",
        caption: "Pour des services accessibles à tous",
        image: images.hero,
        accent: "blue",
      },
      {
        highlight: "EDE c'est aussi",
        title: "La Socio-Économie",
        caption: "Pour la promotion de l'hygiène",
        image: images.waterCommunity,
        accent: "green",
      },
    ],
    stats: [
      { value: "2001", label: "Année de création" },
      { value: "300+", label: "Projets réalisés" },
      { value: "50", label: "Collaborateurs" },
      { value: "25", label: "Pays" },
      { value: "9,8 M$", label: "CA 2024" },
      { value: "130", label: "Clients" },
    ],
    pillars: [
      {
        title: "Eau",
        desc: "Pour des services accessibles à tous — infrastructures et gouvernance locale.",
        accent: "blue",
        image: images.hero,
      },
      {
        title: "Assainissement",
        desc: "Pour des solutions durables — assainissement inclusif et gestion des boues.",
        accent: "red",
        image: images.sanitation,
      },
      {
        title: "Environnement",
        desc: "Pour l'application des normes — études d'impact et suivi écologique.",
        accent: "teal",
        image: images.environment,
      },
      {
        title: "Socio-économie",
        desc: "Pour la promotion de l'hygiène — IEC et viabilité des services.",
        accent: "green",
        image: images.waterCommunity,
      },
    ],
    about: {
      title: "EDE en bref",
      body: [
        "En Afrique subsaharienne, la majeure partie des populations urbaines et rurales gèrent elles-mêmes l'hygiène de leur milieu.",
        "Installé à Dakar depuis 2001, le cabinet EDE conçoit, exécute et met en place des stratégies répondant aux exigences des ODD.",
        "Les projets sont menés par une équipe pluridisciplinaire, en adéquation avec les engagements internationaux.",
        "Le cabinet dispose de filiales au Burkina Faso, au Niger et en Côte d'Ivoire.",
      ],
    },
    subsidiaries: "Filiales · Burkina Faso · Niger · Côte d'Ivoire",
    discover: {
      title: "À propos d'EDE",
      subtitle: "Métier, partenaires et clients",
      cards: discoverFr,
    },
    map: {
      title: "Carte des projets",
      subtitle: "Présents dans 25 pays d'Afrique subsaharienne",
      hint: "Survolez un pays mis en évidence pour afficher le nombre de projets réalisés.",
      cta: "Tous les projets phares",
      hoverCountry: "Pays survolé",
      projectsLabel: "projets réalisés",
      noProjects: "Hors zone d'intervention EDE",
      legendHq: "Siège (Dakar)",
      legendActive: "Pays d'intervention",
    },
    news: {
      title: "À la une",
      items: [
        {
          title: "Forum & Congrès AFWASA — Yaoundé",
          excerpt:
            "Grâce aux données de plus de 250 projets en Afrique, EDE engage une action pour améliorer les politiques publiques d'assainissement.",
          image: images.conference,
        },
        {
          title: "Célébration des 25 ans du Cabinet EDE",
          excerpt:
            "Au Congrès AfWASA 2026, EDE célèbre 25 ans d'engagement pour l'assainissement durable en Afrique.",
          image: images.teamAfrica,
        },
        {
          title: "Renouvellement ISO 9001 & 14001",
          excerpt:
            "Réaffirmation de l'engagement qualité, environnement et amélioration continue.",
          image: images.certification,
        },
      ],
    },
    ctaBand: {
      title: "Un projet, une ambition territoriale ?",
      text: "Contactez nos équipes à Dakar ou dans nos filiales.",
      button: "Nous contacter",
    },
  },
  footer: {
    tagline: "Ingénierie conseil WASH — Afrique subsaharienne",
    quickLinks: "Navigation",
    follow: "Réseaux",
    contact: "Coordonnées",
    address: ["NG 40 Ngor Plage, Dakar", "BP 5941 Dakar-Fann, Sénégal"],
    hours: "Lun–Ven · 8h00 – 17h30",
  },
};

const en: SiteContent = {
  meta: {
    title: "EDE International — WASH Engineering Across Africa",
    description:
      "Pan-African consulting firm in water, sanitation, environment and socio-economics. 25 years, 25 countries, 300+ projects.",
  },
  nav: [
    { href: "", label: "Home" },
    { href: "/qui-sommes-nous", label: "About us" },
    { href: "/decouvrir-ede", label: "Discover EDE" },
    { href: "/expertises", label: "Expertise" },
    { href: "/projets", label: "Flagship projects" },
    { href: "/actualites", label: "News" },
    { href: "/contact", label: "Contact" },
  ],
  cta: { contact: "Contact us", careers: "Join EDE" },
  sigle: { env: "Environment", dechet: "Waste", eau: "Water" },
  home: {
    hero: {
      eyebrow: "Pan-African firm · Since 2001",
      title: "Water, sanitation and environment for Africa",
      subtitle:
        "In sub-Saharan Africa, EDE designs and implements strategies and technical solutions aligned with the Sustainable Development Goals.",
      ctaPrimary: "Discover EDE",
      ctaSecondary: "Project map",
    },
    heroSlides: [
      {
        highlight: "EDE is",
        title: "Sanitation",
        caption: "For sustainable sanitation solutions",
        image: images.sanitation,
        accent: "red",
      },
      {
        highlight: "EDE is also",
        title: "Environment",
        caption: "For standards compliance",
        image: images.environment,
        accent: "teal",
      },
      {
        highlight: "EDE is also",
        title: "Water",
        caption: "For accessible services for all",
        image: images.hero,
        accent: "blue",
      },
      {
        highlight: "EDE is also",
        title: "Socio-economics",
        caption: "For hygiene promotion",
        image: images.waterCommunity,
        accent: "green",
      },
    ],
    stats: [
      { value: "2001", label: "Year founded" },
      { value: "300+", label: "Completed projects" },
      { value: "50", label: "Staff" },
      { value: "25", label: "Countries" },
      { value: "$9.8M", label: "2024 turnover" },
      { value: "130", label: "Clients" },
    ],
    pillars: [
      {
        title: "Water",
        desc: "Accessible services for all — infrastructure and local governance.",
        accent: "blue",
        image: images.hero,
      },
      {
        title: "Sanitation",
        desc: "Sustainable solutions — inclusive sanitation and sludge management.",
        accent: "red",
        image: images.sanitation,
      },
      {
        title: "Environment",
        desc: "Standards and compliance — impact studies and ecological monitoring.",
        accent: "teal",
        image: images.environment,
      },
      {
        title: "Socio-economics",
        desc: "Hygiene promotion — IEC and service viability.",
        accent: "green",
        image: images.waterCommunity,
      },
    ],
    about: {
      title: "EDE at a glance",
      body: [
        "In sub-Saharan Africa, most urban and rural populations manage environmental hygiene themselves.",
        "Based in Dakar since 2001, EDE designs and implements strategies meeting SDG requirements.",
        "Projects are delivered by multidisciplinary teams aligned with international commitments.",
        "The firm has subsidiaries in Burkina Faso, Niger and Côte d'Ivoire.",
      ],
    },
    subsidiaries: "Subsidiaries · Burkina Faso · Niger · Côte d'Ivoire",
    discover: {
      title: "About EDE",
      subtitle: "Core business, partners and clients",
      cards: discoverEn,
    },
    map: {
      title: "Project map",
      subtitle: "Present in 25 sub-Saharan African countries",
      hint: "Hover a highlighted country to see the number of completed projects.",
      cta: "All flagship projects",
      hoverCountry: "Selected country",
      projectsLabel: "completed projects",
      noProjects: "Outside EDE intervention area",
      legendHq: "Head office (Dakar)",
      legendActive: "Countries of operation",
    },
    news: {
      title: "Highlights",
      items: [
        {
          title: "AFWASA Forum & Congress — Yaoundé",
          excerpt:
            "Drawing on 250+ projects across Africa, EDE strengthens public sanitation policies.",
          image: images.conference,
        },
        {
          title: "Celebrating 25 years of EDE International",
          excerpt: "AfWASA 2026 marks 25 years of commitment to sustainable sanitation in Africa.",
          image: images.teamAfrica,
        },
        {
          title: "ISO 9001 & 14001 renewal",
          excerpt: "Reaffirming quality, environment and continuous improvement.",
          image: images.certification,
        },
      ],
    },
    ctaBand: {
      title: "A project or territorial ambition?",
      text: "Contact our teams in Dakar and across our subsidiaries.",
      button: "Contact us",
    },
  },
  footer: {
    tagline: "WASH consulting engineering — Sub-Saharan Africa",
    quickLinks: "Navigation",
    follow: "Social",
    contact: "Contact",
    address: ["NG 40 Ngor Plage, Dakar", "P.O. Box 5941 Dakar-Fann, Senegal"],
    hours: "Mon–Fri · 8:00 AM – 5:30 PM",
  },
};

export function getContent(locale: Locale): SiteContent {
  return locale === "en" ? en : fr;
}

export const siteImages = images;

export const pillarAccentClass: Record<string, string> = {
  blue: "from-ede-blue to-ede-blue-dark",
  teal: "from-ede-teal to-emerald-800",
  red: "from-ede-red to-red-800",
  green: "from-emerald-600 to-ede-teal",
};

export type ProjectCard = { title: string; region: string; image: string; tag: string };

export function getProjects(locale: Locale): ProjectCard[] {
  if (locale === "en") {
    return [
      {
        title: "Inclusive CWIS sanitation",
        region: "Sub-Saharan Africa",
        image: images.sanitation,
        tag: "Sanitation",
      },
      {
        title: "Niamey treatment plant supervision",
        region: "Niger",
        image: images.treatmentPlant,
        tag: "Water",
      },
      {
        title: "Coastal environmental monitoring",
        region: "Senegal",
        image: images.environment,
        tag: "Environment",
      },
      {
        title: "Urban drainage master plan",
        region: "West Africa",
        image: images.engineering,
        tag: "Engineering",
      },
      {
        title: "IEC & community outreach",
        region: "UEMOA countries",
        image: images.waterCommunity,
        tag: "Socio-economics",
      },
      {
        title: "TA HUB — CWIS Africa",
        region: "Multi-country",
        image: images.africaLandscape,
        tag: "Programme",
      },
    ];
  }
  return [
    {
      title: "Assainissement inclusif CWIS",
      region: "Afrique subsaharienne",
      image: images.sanitation,
      tag: "Assainissement",
    },
    {
      title: "Surveillance station de traitement — Niamey",
      region: "Niger",
      image: images.treatmentPlant,
      tag: "Eau",
    },
    {
      title: "Suivi écologique et social",
      region: "Sénégal",
      image: images.environment,
      tag: "Environnement",
    },
    {
      title: "Plan directeur de drainage",
      region: "Afrique de l'Ouest",
      image: images.engineering,
      tag: "Ingénierie",
    },
    {
      title: "Prestations IEC — accès aux services",
      region: "Pays UEMOA",
      image: images.waterCommunity,
      tag: "Socio-économie",
    },
    {
      title: "TA HUB — Assainissement inclusif",
      region: "Multi-pays",
      image: images.africaLandscape,
      tag: "Programme",
    },
  ];
}

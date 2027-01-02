export type Lang = "fr" | "en";

export const STUDY_CHROME: Record<
  Lang,
  {
    back: string;
    overviewUp: string;
    featured: string;
    inMotion: string;
    inside: string;
    stack: string;
    next: string;
    caseStudy: string;
    metaSuffix: string;
    ogLocale: string;
    htmlLang: string;
  }
> = {
  fr: {
    back: "Vue d'ensemble",
    overviewUp: "Vue d'ensemble ↑",
    featured: "Projet principal",
    inMotion: "En mouvement",
    inside: "Ce qu'il y a dedans",
    stack: "Stack",
    next: "Projet suivant",
    caseStudy: "Étude de cas",
    metaSuffix: "étude de cas",
    ogLocale: "fr_FR",
    htmlLang: "fr",
  },
  en: {
    back: "Overview",
    overviewUp: "Overview ↑",
    featured: "Main project",
    inMotion: "In motion",
    inside: "What's inside",
    stack: "Stack",
    next: "Next project",
    caseStudy: "Case study",
    metaSuffix: "case study",
    ogLocale: "en_US",
    htmlLang: "en",
  },
};

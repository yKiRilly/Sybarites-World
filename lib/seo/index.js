
import { es } from "./es";
import { ru } from "./ru";
import { fr } from "./fr";
import { de } from "./de";

export const SITE_URL = "https://www.sybaritesworld.com";

export const SITE_NAME = "Sybarites World Cattery";

export const languages = ["es", "ru", "fr", "de"];

export const seoData = {
  es,
  ru,
  fr,
  de,
};

export const languageNames = {
  es: "Español",
  ru: "Русский",
  fr: "Français",
  de: "Deutsch",
};

export const locales = {
  es: "es_ES",
  ru: "ru_RU",
  fr: "fr_FR",
  de: "de_DE",
};

export const translations = {
  es: {
    home: "Inicio",
    visitWebsite: "Visitar nuestra web oficial",
    contact: "Contactar con nosotros",
    discover: "Descubre nuestros gatos",
    about: "Sobre nuestro criadero",
    related: "Descubre más",
    location: "Costa Brava, Cataluña, España",
  },

  ru: {
    home: "Главная",
    visitWebsite: "Перейти на официальный сайт",
    contact: "Связаться с нами",
    discover: "Познакомиться с нашими кошками",
    about: "О нашем питомнике",
    related: "Узнайте больше",
    location: "Коста-Брава, Каталония, Испания",
  },

  fr: {
    home: "Accueil",
    visitWebsite: "Visiter notre site officiel",
    contact: "Contactez-nous",
    discover: "Découvrez nos chats",
    about: "À propos de notre élevage",
    related: "En savoir plus",
    location: "Costa Brava, Catalogne, Espagne",
  },

  de: {
    home: "Startseite",
    visitWebsite: "Unsere offizielle Website besuchen",
    contact: "Kontaktieren Sie uns",
    discover: "Entdecken Sie unsere Katzen",
    about: "Über unsere Katzenzucht",
    related: "Mehr erfahren",
    location: "Costa Brava, Katalonien, Spanien",
  },
};

// Получение всех SEO-страниц
export function getAllSeoPages() {
  return languages.flatMap((lang) =>
    seoData[lang].map((page, index) => ({
      ...page,
      lang,
      index,
      path: `/${lang}/${page.slug}`,
      url: `${SITE_URL}/${lang}/${page.slug}`,
    }))
  );
}

// Получение конкретной SEO-страницы
export function getSeoPage(lang, slug) {
  if (!languages.includes(lang)) {
    return null;
  }

  const index = seoData[lang].findIndex(
    (page) => page.slug === slug
  );

  if (index === -1) {
    return null;
  }

  return {
    ...seoData[lang][index],
    lang,
    index,
    path: `/${lang}/${slug}`,
    url: `${SITE_URL}/${lang}/${slug}`,
  };
}

// Получение языковых версий страницы
export function getAlternateLanguages(lang, slug) {
  const page = getSeoPage(lang, slug);

  if (!page) {
    return {};
  }

  const alternates = {};

  languages.forEach((language) => {
    const translatedPage = seoData[language][page.index];

    if (translatedPage) {
      alternates[language] =
        `${SITE_URL}/${language}/${translatedPage.slug}`;
    }
  });

  if (alternates.es) {
    alternates["x-default"] = alternates.es;
  }

  return alternates;
}

// Получение похожих SEO-страниц
export function getRelatedPages(lang, slug) {
  if (!languages.includes(lang)) {
    return [];
  }

  return seoData[lang]
    .filter((page) => page.slug !== slug)
    .map((page) => ({
      ...page,
      lang,
      path: `/${lang}/${page.slug}`,
      url: `${SITE_URL}/${lang}/${page.slug}`,
    }));
}

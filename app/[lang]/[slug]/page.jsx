
import { notFound } from "next/navigation";

import HomePage from "../../page";

import {
  SITE_NAME,
  SITE_URL,
  locales,
  getAllSeoPages,
  getSeoPage,
  getAlternateLanguages,
} from "../../../lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSeoPages().map((page) => ({
    lang: page.lang,
    slug: page.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const page = getSeoPage(lang, slug);

  if (!page) {
    notFound();
  }

  return {
    title: page.title,
    description: page.description,

    alternates: {
      canonical: SITE_URL,
    },

    robots: {
      index: true,
      follow: true,
    },

    openGraph: {
      title: `${page.title} | ${SITE_NAME}`,
      description: page.description,
      url: page.url,
      siteName: SITE_NAME,
      locale: locales[lang],
      type: "website",
      images: [
        {
          url: `${SITE_URL}${page.image}`,
          alt: page.h1,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [`${SITE_URL}${page.image}`],
    },
  };
}

export default async function Page({ params }) {
  const { lang, slug } = await params;
  const page = getSeoPage(lang, slug);

  if (!page) {
    notFound();
  }

  return <HomePage />;
}

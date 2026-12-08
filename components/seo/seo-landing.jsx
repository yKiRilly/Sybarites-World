
import Link from "next/link";

import {
  SITE_NAME,
  languageNames,
  translations,
  getAlternateLanguages,
  getRelatedPages,
} from "../../lib/seo";

export default function SeoLanding({ page }) {
  const t = translations[page.lang];

  const alternates = getAlternateLanguages(
    page.lang,
    page.slug
  );

  const related = getRelatedPages(
    page.lang,
    page.slug
  );

  return (
    <main className="seo-landing" lang={page.lang}>

      {/* HEADER */}

      <header className="seo-header">

        <Link href="/" className="seo-logo">
          <span className="seo-crown">♛</span>
          <span>SYBARITES WORLD</span>
          <small>CATTERY</small>
        </Link>

        <nav className="seo-languages">
          {Object.entries(languageNames).map(
            ([lang, name]) => (
              <Link
                key={lang}
                href={alternates[lang]}
                hrefLang={lang}
                title={name}
                aria-current={
                  page.lang === lang ? "page" : undefined
                }
                className={
                  page.lang === lang ? "active" : ""
                }
              >
                {lang.toUpperCase()}
              </Link>
            )
          )}
        </nav>

      </header>

      {/* HERO */}

      <section className="seo-hero">

        <div className="seo-hero-image">
          <img
            src={page.image}
            alt={page.h1}
            fetchPriority="high"
          />
        </div>

        <div className="seo-hero-overlay" />

        <div className="seo-hero-content">

          <span className="seo-eyebrow">
            SYBARITES WORLD CATTERY
          </span>

          <h1>{page.h1}</h1>

          <p>{page.description}</p>

          <div className="seo-buttons">

            <Link href="/" className="seo-btn-primary">
              {t.visitWebsite}
            </Link>

            <Link
              href="/#contacto"
              className="seo-btn-secondary"
            >
              {t.contact}
            </Link>

          </div>

          <span className="seo-location">
            {t.location}
          </span>

        </div>

      </section>

      {/* CONTENT */}

      <section className="seo-content">

        <div className="seo-content-inner">

          <div className="seo-divider">✦</div>

          <h2>{t.about}</h2>

          {page.text.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}

          <Link
            href="/#reproductores"
            className="seo-btn-primary"
          >
            {t.discover}
          </Link>

        </div>

      </section>

      {/* GALLERY */}

      <section className="seo-gallery">

        {[
          "/images/cat-5.png",
          "/images/cat-6.png",
          "/images/cat-7.png",
          "/images/cat-8.png",
        ].map((image, index) => (
          <Link href="/" key={image}>

            <img
              src={image}
              alt={`${SITE_NAME} — ${index + 1}`}
              loading="lazy"
            />

          </Link>
        ))}

      </section>

      {/* RELATED SEO PAGES */}

      <section className="seo-related">

        <h2>{t.related}</h2>

        <div className="seo-related-grid">

          {related.map((item) => (
            <Link
              href={item.path}
              key={item.slug}
              className="seo-related-link"
            >
              {item.title}
              <span aria-hidden="true">→</span>
            </Link>
          ))}

        </div>

      </section>

      {/* FOOTER */}

      <footer className="seo-footer">

        <Link href="/" className="seo-logo">
          <span className="seo-crown">♛</span>
          <span>SYBARITES WORLD</span>
          <small>CATTERY</small>
        </Link>

        <p>{t.location}</p>

        <Link href="/" className="seo-btn-secondary">
          {t.visitWebsite}
        </Link>

        <p className="seo-copyright">
          © {new Date().getFullYear()} Sybarites World Cattery
        </p>

      </footer>

    </main>
  );
}

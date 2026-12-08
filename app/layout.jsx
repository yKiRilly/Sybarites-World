
import "./globals.css";
import "./responsive.css";

export const metadata = {
  metadataBase: new URL("https://www.sybaritesworld.com"),

  title: {
    default: "Criadero British Golden en España | Sybarites World Cattery",
    template: "%s | Sybarites World",
  },

  description:
    "Criadero familiar de gatos British Shorthair y British Longhair Golden en Costa Brava, Cataluña, España. Gatitos británicos, cría responsable, pruebas de ADN y pedigrí WCF.",

  applicationName: "Sybarites World Cattery",

  authors: [
    {
      name: "Sybarites World Cattery",
      url: "https://www.sybaritesworld.com",
    },
  ],

  creator: "Sybarites World Cattery",
  publisher: "Sybarites World Cattery",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "Sybarites World Cattery",
    title: "British Golden en España | Sybarites World Cattery",
    description:
      "Criadero de gatos British Shorthair y British Longhair Golden en Costa Brava, Cataluña, España.",
  },

  twitter: {
    card: "summary",
    title: "Sybarites World Cattery | British Golden España",
    description:
      "Criadero familiar de gatos británicos Golden en Cataluña, España.",
  },
};

export default function Layout({ children }) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant:ital,wght@0,400..700;1,400..700&family=Lato:ital,wght@0,300;0,400;0,700;1,300;1,400&display=swap"
        />

        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined&display=swap"
        />
      </head>

      <body className="bg-emerald-deep text-dark-on-surface font-body antialiased selection:bg-gold selection:text-emerald-deep min-h-screen">
        {children}
      </body>
    </html>
  );
}

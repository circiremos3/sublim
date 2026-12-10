import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Inter,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { siteConfig } from "@/config/siteConfig";
import { LanguageProvider } from "@/context/LanguageContext";
import { SERVICES } from "@/data/services";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#141619",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.companyName} | Peintre en Bâtiment, Façades, I.T.E. & Parquet à Annecy`,
    template: `%s | ${siteConfig.companyName} — Annecy & Haute-Savoie`,
  },
  description:
    "Entreprise de peinture intérieure, ravalement de façade, isolation thermique par l'extérieur (I.T.E.), pose de parquet et lasure boiseries à Argonay, Annecy et en Haute-Savoie depuis 2008. Devis gratuit.",
  keywords: [
    "peintre Annecy",
    "entreprise de peinture Haute-Savoie",
    "peinture intérieure Annecy",
    "peintre Argonay",
    "ravalement de façade Annecy",
    "isolation thermique extérieure Annecy",
    "ITE Haute-Savoie",
    "pose de parquet Annecy",
    "lasure boiseries chalet Haute-Savoie",
    "SUBLIM PEINTURE",
    "devis peinture gratuit Annecy",
    "peintre bâtiment Chambéry Aix-les-Bains Annemasse",
  ],
  authors: [{ name: siteConfig.legalName }],
  creator: siteConfig.companyName,
  publisher: siteConfig.legalName,
  category: "Construction & Rénovation",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteConfig.siteUrl,
    siteName: siteConfig.companyName,
    title: `${siteConfig.companyName} — Peinture, Façades, I.T.E. & Parquets à Annecy`,
    description:
      "Savoir-faire artisanal en Haute-Savoie depuis 2008 : peinture intérieure haute finition, ravalement de façade, isolation thermique extérieure (I.T.E.), pose de parquet et boiseries. Devis gratuit sur place.",
    images: [
      {
        url: "/images/scraped/facade-1.jpg",
        width: 1920,
        height: 1080,
        alt: "Résidence contemporaine réalisée par SUBLIM' PEINTURE à Annecy / Haute-Savoie",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.companyName} | Peinture, Façades, I.T.E. & Parquets — Annecy`,
    description:
      "Artisans peintres qualifiés à Argonay / Annecy depuis 2008. Peinture intérieure, façades, I.T.E., pose de parquet et lasure boiseries en Haute-Savoie.",
    images: ["/images/scraped/facade-1.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

function buildLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["HousePainter", "LocalBusiness"],
    "@id": `${siteConfig.siteUrl}/#organization`,
    name: siteConfig.companyName,
    legalName: siteConfig.legalName,
    description: siteConfig.subtitle,
    url: siteConfig.siteUrl,
    logo: `${siteConfig.siteUrl}/images/brand/logo-modern.svg`,
    image: `${siteConfig.siteUrl}/images/scraped/facade-1.jpg`,
    telephone: siteConfig.phoneDisplay,
    email: siteConfig.email,
    vatID: siteConfig.legal.vatNumber,
    foundingDate: String(siteConfig.foundedYear),
    founder: {
      "@type": "Person",
      name: siteConfig.founder,
    },
    priceRange: "€€",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${siteConfig.address.street}, ${siteConfig.address.zone}`,
      addressLocality: siteConfig.address.city,
      postalCode: siteConfig.address.postalCode,
      addressRegion: siteConfig.address.department,
      addressCountry: siteConfig.address.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.address.coordinates.lat,
      longitude: siteConfig.address.coordinates.lng,
    },
    areaServed: [
      ...siteConfig.serviceAreas.map((city) => ({
        "@type": "City",
        name: city,
      })),
      {
        "@type": "AdministrativeArea",
        name: "Haute-Savoie",
      },
      {
        "@type": "AdministrativeArea",
        name: "Savoie",
      },
    ],
    openingHoursSpecification: siteConfig.hours.schedule
      .filter((slot) => slot.opens && slot.closes)
      .map((slot) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: slot.schemaDays,
        opens: slot.opens,
        closes: slot.closes,
      })),
    sameAs: [siteConfig.social.instagram],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Prestations de peinture et rénovation",
      itemListElement: SERVICES.map((service, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.summary,
          areaServed: "Haute-Savoie, Savoie, Pays de Gex",
        },
      })),
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = buildLocalBusinessJsonLd();

  return (
    <html
      lang="fr"
      className={`${cormorant.variable} ${jakarta.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-plaster text-anthracite antialiased selection:bg-bronze/25 selection:text-anthracite">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}

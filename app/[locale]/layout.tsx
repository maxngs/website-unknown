// ============================================================
// app/[locale]/layout.tsx : layout racine du site (<html>, <body>).
//
// Il ne porte aucun habillage : bandeau, header et footer viennent de
// SiteChrome, posé par chaque page.
// ============================================================
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import localFont from "next/font/local";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import { routing } from "@/i18n/routing";
import { SITE_URL, v3Robots } from "@/lib/site/seo";
import { GoogleTagManagerHead } from "@/app/components/shared/GoogleTagManager";
import { MicrosoftClarity } from "@/app/components/shared/MicrosoftClarity";
import CookieBanner from "@/app/components/shared/CookieBanner";
import SectionTransitions from "@/app/components/site/SectionTransitions";

import "@/app/globals.css";

// Texte : Google Sans Flex (variable, graisses 400 à 700, taille optique).
const flex = localFont({
  src: "../../public/fonts/GoogleSansFlex-latin.woff2",
  weight: "400 700",
  style: "normal",
  display: "swap",
  variable: "--font-flex",
  fallback: ["system-ui", "sans-serif"],
});

// Surtitres et données : Google Sans Code.
const code = localFont({
  src: "../../public/fonts/GoogleSansCode-latin.woff2",
  weight: "400 600",
  style: "normal",
  display: "swap",
  variable: "--font-code",
  fallback: ["ui-monospace", "monospace"],
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

// Chaque page pose son title, sa description et son adresse canonique
// (lib/site/seo.ts). Ici : seulement ce qui est commun à toutes.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  robots: v3Robots,
  icons: { icon: "/favicon-hiry.png", apple: "/favicon-hiry.png" },
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);
  // Seul le bandeau cookies a besoin de traductions.
  const messages = await getMessages();

  return (
    <html lang={locale} className={`${flex.variable} ${code.variable}`}>
      <head>
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Le Mag Hiry, flux RSS"
          href="/mag/feed.xml"
        />
      </head>
      <body className="site min-h-screen">
        <GoogleTagManagerHead />
        <MicrosoftClarity />
        <NextIntlClientProvider messages={{ cookies: messages.cookies }}>
          {children}
          <CookieBanner />
        </NextIntlClientProvider>
        <SectionTransitions />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

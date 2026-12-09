import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import StructuredData from "@/components/StructuredData";
import "./globals.css";
import "./site.css";

// One variable font for the whole redesign. The width axis drives the
// condensed display headings (font-stretch), so no second display face is needed.
// The inner pages that still use the old fonts load them via lib/legacy-fonts.ts.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://nolapoolsolutions.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "NOLA Pool Solutions | Premium Pool Services in New Orleans",
    template: "%s | NOLA Pool Solutions"
  },
  description: "Pool maintenance, equipment repair, and renovation in New Orleans, Metairie, and the Northshore. Licensed and insured. Call (504) 450-3496 for a free quote.",
  authors: [{ name: "NOLA Pool Solutions" }],
  creator: "NOLA Pool Solutions",
  publisher: "NOLA Pool Solutions",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "NOLA Pool Solutions",
    title: "NOLA Pool Solutions | Premium Pool Services in New Orleans",
    description: "Expert pool maintenance, equipment repair, and renovation services in New Orleans. Licensed, insured, and community-trusted pool care.",
    images: [
      {
        url: `${siteUrl}/logo.png`,
        width: 1200,
        height: 630,
        alt: "NOLA Pool Solutions - Premium Pool Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NOLA Pool Solutions | Premium Pool Services in New Orleans",
    description: "Expert pool maintenance, equipment repair, and renovation services in New Orleans.",
    images: [`${siteUrl}/logo.png`],
  },
  alternates: {
    canonical: siteUrl,
  },
  verification: {
    // Add your verification codes here when available
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
    // bing: 'your-bing-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The font variable sits on <html> so the :root design tokens in site.css can read it.
    <html lang="en" className={archivo.variable}>
      <body className="antialiased">
        <StructuredData />
        <SiteHeader />
        <main id="main" className="flex-1 w-full">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
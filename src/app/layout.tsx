import type { Metadata } from "next";
import { Barlow, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LiveChatWidget } from "@/components/LiveChatWidget";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";
import { COMPANY_INFO, SITE_URL } from "@/data/company";
import { buildOrganizationJsonLd } from "@/data/seo";
import { GSC_VERIFICATION } from "@/lib/analytics";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `Forklift Rental (2T–23T) & Machinery Moving Selangor | ${COMPANY_INFO.displayName}`,
    template: `%s`,
  },
  description:
    "2T–23T forklift rental (6T, 8T, 10T, 15T, 18T, 23T), machinery shifting, low-bed trailers, lorry cranes & warehousing across Selangor and Klang Valley.",
  openGraph: {
    images: [
      {
        url: `${SITE_URL}/images/og-cover.jpg`,
        width: 1600,
        height: 1000,
        alt: `${COMPANY_INFO.displayName} — 2T–23T Forklift Rental & Machinery Moving Selangor`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [`${SITE_URL}/images/og-cover.jpg`],
  },
  ...(GSC_VERIFICATION
    ? {
        verification: {
          google: GSC_VERIFICATION,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = buildOrganizationJsonLd();

  return (
    <html lang="en-MY" className={`${barlow.variable} ${manrope.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-[17px] leading-[1.65] text-slate-800">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-[#DC251D] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <LiveChatWidget />
        <AnalyticsScripts />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}

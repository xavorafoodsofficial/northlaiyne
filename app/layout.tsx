import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: {
    default: site.productName,
    template: `%s · ${site.productName}`,
  },
  description: site.description,
  applicationName: site.productName,
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: site.productName,
    title: site.productName,
    description: site.description,
    url: site.siteUrl,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: site.productName,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: site.siteUrl,
  description: site.description,
  provider: {
    "@type": "Organization",
    name: site.legalName,
    email: site.privacyEmail,
    telephone: site.phone,
    url: site.siteUrl,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Islamabad",
      addressRegion: "ICT",
      addressCountry: "PK",
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a className="skip" href="#content">Skip to content</a>
        <Header />
        <main id="content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

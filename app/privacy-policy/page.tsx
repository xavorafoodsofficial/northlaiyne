import type { Metadata } from "next";
import { PrivacyPolicy } from "@/components/PrivacyPolicy";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.productName} collects and uses information. The TikTok app reads and manages our own campaigns, ad groups, and ads, and reads our advertiser account.`,
  alternates: { canonical: "/privacy/" },
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyAliasPage() {
  return (
    <section className="section">
      <PrivacyPolicy />
    </section>
  );
}

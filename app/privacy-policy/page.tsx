import type { Metadata } from "next";
import { PrivacyPolicy } from "@/components/PrivacyPolicy";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.productName} collects, uses, stores, and deletes information, including TikTok advertiser data.`,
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

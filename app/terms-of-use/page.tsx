import type { Metadata } from "next";
import { TermsOfUse } from "@/components/TermsOfUse";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of Use for the ${site.productName} website. The TikTok app is used only for our own advertiser account.`,
  alternates: { canonical: "/terms/" },
};

export default function TermsAliasPage() {
  return (
    <section className="section">
      <TermsOfUse />
    </section>
  );
}

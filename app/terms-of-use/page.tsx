import type { Metadata } from "next";
import { TermsOfUse } from "@/components/TermsOfUse";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of Use for the ${site.productName} website and TikTok advertising workspace.`,
  alternates: { canonical: "/terms/" },
};

export default function TermsAliasPage() {
  return (
    <section className="section">
      <TermsOfUse />
    </section>
  );
}

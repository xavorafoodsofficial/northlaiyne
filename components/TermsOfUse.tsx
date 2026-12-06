import Link from "next/link";
import { site } from "@/lib/site";

export function TermsOfUse() {
  return (
    <article className="wrap prose">
      <p className="eyebrow">Legal</p>
      <h1>Terms of Use</h1>
      <p className="updated">Last updated: {site.updated}</p>
      <p>
        These terms cover your use of the {site.productName} website, run by {site.legalName}. By using the
        site, you agree to them. If you do not agree, please do not use the site.
      </p>

      <h2>The service</h2>
      <p>
        {site.productName} uses its TikTok Business developer app only for the {site.productName} advertiser
        account. With the campaign and ads permissions, we read and manage our own campaigns, ad groups, and
        ads, and we read the advertiser account those ads belong to. We do not manage ads for any other business.
      </p>
      <p>
        TikTok delivers the ads. {site.productName} does not guarantee impressions, sales, or any return on ad spend.
      </p>

      <h2>Using the site</h2>
      <p>
        Do not misuse the site. That includes trying to access an account that is not yours, interfering with
        the service, scraping it in a way that disrupts it, or using it to break the law.
      </p>

      <h2>TikTok advertising</h2>
      <p>
        {site.productName} may use the TikTok API for Business to manage campaigns, ad groups, and ads on our
        own advertiser account. That use is also covered by TikTok’s terms. We do not use that access to
        advertise for anyone else. What we do with the advertising data is described in the{" "}
        <Link href="/privacy/#tiktok-advertising">Privacy Policy</Link>.
      </p>

      <h2>Our content</h2>
      <p>
        The {site.productName} name, logo, photographs, and text on this site belong to {site.legalName}. You
        may not copy them for your own product or advertising.
      </p>

      <h2>Availability</h2>
      <p>We do not promise that the site will be available at every moment.</p>

      <h2>Changes</h2>
      <p>
        We may update these terms. When we do, we will change the date at the top of this page. If you keep
        using the site after that, you accept the updated terms.
      </p>

      <h2>Law</h2>
      <p>These terms are governed by the laws of {site.jurisdiction}.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${site.privacyEmail}`}>{site.privacyEmail}</a>.
      </p>
      <ul>
        <li><a href={`mailto:${site.privacyEmail}`}>{site.privacyEmail}</a></li>
        <li>{site.phone}</li>
        {site.addressLines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </article>
  );
}

import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div>
          <h2>{site.productName}</h2>
          <p>
            A business workspace for TikTok advertiser accounts the customer already controls.
            Operated by {site.legalName}.
          </p>
        </div>
        <div>
          <h2>Policies</h2>
          <ul>
            <li><Link href="/privacy/">Privacy Policy</Link></li>
            <li><Link href="/terms/">Terms of Use</Link></li>
            <li><Link href="/privacy/#tiktok-data">TikTok data use</Link></li>
            <li><Link href="/privacy/#delete">Disconnect and delete data</Link></li>
          </ul>
        </div>
        <div>
          <h2>Contact</h2>
          <ul>
            <li><a href={`mailto:${site.privacyEmail}`}>{site.privacyEmail}</a></li>
            <li><a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a></li>
            <li>{site.addressLines.join(", ")}</li>
          </ul>
        </div>
      </div>
      <div className="wrap legal-note">
        <p>
          {site.productName} is an independent product of {site.legalName}. TikTok and TikTok for Business
          are trademarks of their owner. {site.productName} is not endorsed by TikTok.
        </p>
        <p>© {new Date().getFullYear()} {site.legalName}. Policies last updated {site.updated}.</p>
      </div>
    </footer>
  );
}

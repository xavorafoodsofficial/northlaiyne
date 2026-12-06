import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div>
          <h2>{site.productName}</h2>
          <p>A business workspace for advertising accounts the customer already controls.</p>
        </div>
        <div>
          <h2>Policies</h2>
          <ul>
            <li><Link href="/privacy/">Privacy Policy</Link></li>
            <li><Link href="/terms/">Terms of Use</Link></li>
          </ul>
        </div>
        <div>
          <h2>Contact</h2>
          <ul>
            <li><a href={site.siteUrl}>{site.domain}</a></li>
            <li><a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap legal-note">
        <p>© {new Date().getFullYear()} {site.productName}. Policies last updated {site.updated}.</p>
      </div>
    </footer>
  );
}

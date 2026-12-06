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
          <ul className="contact-list">
            <li>
              <a className="icon-link" href={site.siteUrl}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  <path d="M3 12h18M12 3c2.4 2.6 3.6 5.7 3.6 9s-1.2 6.4-3.6 9c-2.4-2.6-3.6-5.7-3.6-9s1.2-6.4 3.6-9z" fill="none" stroke="currentColor" strokeWidth="1.8" />
                </svg>
                <span>{site.domain}</span>
              </a>
            </li>
            <li>
              <a className="icon-link" href={`mailto:${site.supportEmail}`}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="5.5" width="18" height="13" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  <path d="M4 7l8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.8" />
                </svg>
                <span>{site.supportEmail}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap legal-note">
        <p>© {new Date().getFullYear()} {site.productName}</p>
      </div>
    </footer>
  );
}

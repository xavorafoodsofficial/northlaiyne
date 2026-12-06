import type { Metadata } from "next";
import Link from "next/link";
import { DataUses } from "@/components/DataUses";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Home",
  description: site.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Business developer application</p>
            <h1>A workspace for TikTok advertising the customer already runs.</h1>
            <p className="lede">
              {site.productName} lets a business connect TikTok advertiser accounts it is allowed to manage,
              then plan, publish, and measure campaigns from one place. Access is granted on TikTok’s own
              authorization screen and can be turned off at any time.
            </p>
            <div className="btn-row">
              <Link className="btn btn-primary" href="/landing/">See the product</Link>
              <Link className="btn btn-ghost" href="/privacy/#tiktok-data">How TikTok data is used</Link>
            </div>
          </div>
          <aside className="glance" aria-label="Company details">
            <h2>At a glance</h2>
            <dl>
              <dt>Product</dt>
              <dd>{site.productName}</dd>
              <dt>Operator</dt>
              <dd>{site.legalName}</dd>
              <dt>Website</dt>
              <dd><a href={site.siteUrl}>{site.domain}</a></dd>
              <dt>Privacy</dt>
              <dd><Link href="/privacy/">Privacy Policy</Link></dd>
              <dt>Terms</dt>
              <dd><Link href="/terms/">Terms of Use</Link></dd>
              <dt>Privacy contact</dt>
              <dd><a href={`mailto:${site.privacyEmail}`}>{site.privacyEmail}</a></dd>
              <dt>Support</dt>
              <dd><a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a></dd>
            </dl>
          </aside>
        </div>
      </section>

      <section className="section" aria-labelledby="workspace-heading">
        <div className="wrap">
          <div className="section-head">
            <h2 id="workspace-heading">Inside the workspace</h2>
            <p>
              A look at how {site.productName} presents campaigns, performance, and the step where a customer connects an ad account.
            </p>
          </div>
          <figure className="mockup-lead">
            <img
              src="/mockups/laptop.jpg"
              alt="Laptop on a desk showing the northlaiyne campaigns screen, with spend, impressions, conversions, and a performance chart."
            />
          </figure>
          <div className="mockup-grid">
            <figure>
              <img
                src="/mockups/campaigns.jpg"
                alt="northlaiyne campaigns page listing campaign names, daily budgets, and active or paused status."
              />
              <figcaption>Campaigns, budgets, and status</figcaption>
            </figure>
            <div className="mockup-stack">
              <figure>
                <img
                  src="/mockups/reporting.jpg"
                  alt="northlaiyne reporting screen with spend, clicks, conversions, and a performance chart."
                />
                <figcaption>Reporting for the connected account</figcaption>
              </figure>
              <figure>
                <img
                  src="/mockups/connect.jpg"
                  alt="Desktop monitor showing the northlaiyne screen for connecting an ad account."
                />
                <figcaption>Connecting an ad account</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>What the application does</h2>
            <p>
              {site.productName} is a tool for advertisers and the agencies that work for them.
              It is not a consumer social network, and it does not browse a personal TikTok feed.
            </p>
          </div>
          <div className="split">
            <article className="card">
              <h3>For the business that connects an account</h3>
              <ul className="plain-list">
                <li>Choose which TikTok ad account {site.productName} may use.</li>
                <li>Create, update, pause, and review campaigns, ad groups, and ads.</li>
                <li>Build or select audiences, including a customer list only when the business uploads one.</li>
                <li>Read performance reports for the connected account.</li>
                <li>Set up pixels and send events the business chooses to send.</li>
                <li>Review balance and billing when someone on the account opens those tools.</li>
              </ul>
            </article>
            <article className="card">
              <h3>What a person sees when they connect TikTok</h3>
              <ol className="plain-list">
                <li>They sign in to {site.productName} with their work account.</li>
                <li>They choose Connect TikTok and leave our site for TikTok’s authorization page.</li>
                <li>TikTok shows the permissions being requested. The person can refuse.</li>
                <li>If they agree, TikTok sends {site.productName} a token for the accounts they can manage.</li>
                <li>They pick the ad account to use. An admin can disconnect it later.</li>
              </ol>
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="tiktok-permissions">
        <div className="wrap">
          <div className="section-head">
            <h2>TikTok data the application accesses, and why</h2>
            <p>
              Each category below is used to provide a feature the customer asked for.
              The same list is part of the <Link href="/privacy/#tiktok-data">Privacy Policy</Link>.
              If a category is not in the approved app, it is not requested.
            </p>
          </div>
          <DataUses />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <article className="card">
            <h2>What we do not do</h2>
            <ul className="plain-list">
              <li>We do not ask for or store a TikTok password.</li>
              <li>We do not sell TikTok data or share it with data brokers.</li>
              <li>We do not use TikTok data to advertise {site.productName}.</li>
              <li>We do not use TikTok data to train general-purpose AI models.</li>
              <li>We do not act on an ad account the customer has not authorized.</li>
              <li>We do not move Business Center funds unless the customer confirms that transfer.</li>
            </ul>
          </article>
          <article className="card" id="contact">
            <h2>Company and contact</h2>
            <p>
              {site.legalName} operates {site.productName}. Questions about privacy, a connected
              TikTok account, or deletion go to the privacy address. Product help goes to support.
            </p>
            <address>
              {site.addressLines.map((line) => (
                <span key={line}>{line}<br /></span>
              ))}
              <a href={`mailto:${site.privacyEmail}`}>{site.privacyEmail}</a><br />
              <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>
            </address>
            <p>
              To disconnect TikTok or ask for deletion, follow the steps in the{" "}
              <Link href="/privacy/#delete">Privacy Policy</Link>.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}

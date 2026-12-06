import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Home",
  description:
    "northlaiyne is a workspace for planning, publishing, and measuring advertising on accounts a business already controls.",
  alternates: { canonical: "/" },
};

const capabilities = [
  {
    title: "Accounts you already manage",
    text: "See the advertising accounts you are allowed to use, and keep each client’s work in its own space.",
  },
  {
    title: "Campaigns you confirm",
    text: "Draft campaigns, ad groups, and ads in the workspace. Nothing is published until someone on the account confirms it.",
  },
  {
    title: "Reporting in the same place",
    text: "Read spend and results for the accounts you connected, next to the plan that produced them.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Advertising workspace</p>
            <h1>Plan, publish, and measure the campaigns you already run.</h1>
            <p className="lede">
              {site.productName} lets a business connect advertising accounts it is allowed to manage,
              then plan, publish, and measure campaigns from one place. Access is granted on the
              platform’s own authorization screen and can be turned off at any time.
            </p>
            <div className="btn-row">
              <Link className="btn btn-primary" href="/landing/">See the product</Link>
              <Link className="btn btn-ghost" href="/privacy/">Privacy Policy</Link>
            </div>
          </div>
          <figure className="hero-shot">
            <img
              src="/mockups/laptop.jpg"
              alt="Laptop on a desk showing the northlaiyne campaigns screen, with spend, impressions, and a performance chart."
            />
          </figure>
        </div>
      </section>

      <section className="section" aria-labelledby="workspace-heading">
        <div className="wrap">
          <div className="section-head">
            <h2 id="workspace-heading">Inside the workspace</h2>
            <p>Campaigns, performance, and the step where a customer connects an account.</p>
          </div>
          <div className="feature-grid">
            <figure className="mockup-lead">
              <img
                src="/mockups/campaigns.jpg"
                alt="northlaiyne campaigns page listing campaign names, daily budgets, and active or paused status."
              />
              <figcaption>Campaigns, budgets, and status</figcaption>
            </figure>
            <figure className="mockup-lead">
              <img
                src="/mockups/reporting.jpg"
                alt="northlaiyne reporting screen with spend, clicks, conversions, and a performance chart."
              />
              <figcaption>Reporting for the connected account</figcaption>
            </figure>
            <figure className="mockup-lead">
              <img
                src="/mockups/connect.jpg"
                alt="Desktop monitor showing the northlaiyne screen for connecting an ad account."
              />
              <figcaption>Connecting an ad account</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>What the application does</h2>
            <p>
              {site.productName} is a tool for advertisers and the agencies that work for them.
              It is a business workspace, not a consumer social network.
            </p>
          </div>
          <div className="feature-grid">
            {capabilities.map((item) => (
              <article className="card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <article className="card">
            <h2>How a connection works</h2>
            <ol className="plain-list">
              <li>Someone signs in to {site.productName} with their work account.</li>
              <li>They choose to connect an advertising account and leave for that platform’s authorization page.</li>
              <li>The platform lists the permissions. They can refuse.</li>
              <li>If they agree, they return and pick the account to use.</li>
              <li>An admin can disconnect it later from the workspace.</li>
            </ol>
          </article>
          <article className="card">
            <h2>What we do not do</h2>
            <ul className="plain-list">
              <li>We do not ask for or store a platform password.</li>
              <li>We do not sell account data or share it with data brokers.</li>
              <li>We do not use connected-account data to advertise {site.productName}.</li>
              <li>We do not use that data to train general-purpose AI models.</li>
              <li>We do not act on an account the customer has not authorized.</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="support-strip">
            <p>
              <strong>Website</strong>
              <a href={site.siteUrl}>{site.domain}</a>
            </p>
            <p>
              <strong>Support</strong>
              <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Home",
  description: site.description,
  alternates: { canonical: "/" },
};

const capabilities = [
  {
    title: "Our campaigns",
    text: "We read and manage our own campaigns, ad groups, and ads.",
  },
  {
    title: "Our advertiser account",
    text: "The app is used only for the Northlaiyne advertiser account.",
  },
  {
    title: "Results for those ads",
    text: "We read how the campaigns we run are performing.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Advertising workspace</p>
            <h1>Plan, publish, and measure the campaigns we run.</h1>
            <p className="lede">
              {site.productName} reads and manages its own TikTok campaigns, ad groups, and ads, and reads
              the {site.productName} advertiser account. We do not manage ads for any other business.
            </p>
            <div className="btn-row">
              <Link className="btn btn-primary" href="/privacy/">Privacy Policy</Link>
            </div>
          </div>
          <figure className="hero-shot">
            <img
              src="/mockups/laptop.jpg"
              alt="Laptop on a desk showing the Northlaiyne campaigns screen, with spend, impressions, and a performance chart."
            />
          </figure>
        </div>
      </section>

      <section className="section" aria-labelledby="workspace-heading">
        <div className="wrap">
          <div className="section-head">
            <h2 id="workspace-heading">Inside the workspace</h2>
            <p>Campaigns, budgets, and results for our own ads.</p>
          </div>
          <div className="feature-grid pair">
            <figure className="mockup-lead">
              <img
                src="/mockups/campaigns.jpg"
                alt="Northlaiyne campaigns page listing campaign names, daily budgets, and active or paused status."
              />
              <figcaption>Campaigns, budgets, and status</figcaption>
            </figure>
            <figure className="mockup-lead">
              <img
                src="/mockups/reporting.jpg"
                alt="Northlaiyne reporting screen with spend, clicks, conversions, and a performance chart."
              />
              <figcaption>Results for our campaigns</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>What the application does</h2>
            <p>
              {site.productName} is used only for the {site.productName} advertiser account.
              It is not a tool for managing ads for other businesses.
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
        <div className="wrap">
          <article className="card">
            <h2>What we do not do</h2>
            <ul className="plain-list">
              <li>We do not manage ads for any other business.</li>
              <li>We do not sell TikTok advertising data.</li>
              <li>We do not use information from this website to build TikTok audiences.</li>
              <li>We do not ask for or store a TikTok password.</li>
            </ul>
          </article>
        </div>
      </section>
    </>
  );
}

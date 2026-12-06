import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Product",
  description: `Plan, publish, and measure TikTok campaigns from ${site.productName}.`,
  alternates: { canonical: "/landing/" },
};

const features = [
  {
    title: "One workspace for the accounts you manage",
    text: "See the TikTok ad accounts you are allowed to use, and keep each client’s work in its own space.",
  },
  {
    title: "Campaigns you approve before they go live",
    text: `Draft campaigns, ad groups, and ads in ${site.productName}. Nothing is published to TikTok until you confirm it.`,
  },
  {
    title: "Audiences you already have the right to use",
    text: "Create and read custom audiences on the connected account. A customer list is sent only when you upload it.",
  },
  {
    title: "Reporting in the same place as the plan",
    text: "Read spend and results for the accounts you connected, without exporting a spreadsheet first.",
  },
  {
    title: "Pixels and events you choose to send",
    text: "Create or read pixels, and send offline or app events only when you decide to send them.",
  },
  {
    title: "Disconnect without calling support",
    text: "An admin can remove a TikTok connection in the product. You can also remove the app inside TikTok for Business.",
  },
];

export default function LandingPage() {
  return (
    <>
      <section className="landing-hero">
        <div className="wrap landing-layout">
          <div>
            <p className="eyebrow">For advertisers and agencies</p>
            <h1>Run the TikTok campaigns you are already responsible for.</h1>
            <p className="lede">
              {site.productName} is the workspace your team uses to plan, publish, and measure advertising
              on TikTok ad accounts you control. TikTok remains the system of record for delivery and billing of ad spend.
            </p>
            <div className="btn-row">
              <a className="btn btn-primary" href={`mailto:${site.supportEmail}?subject=northlaiyne%20access`}>
                Request access
              </a>
              <Link className="btn btn-ghost" href="/#tiktok-permissions">Review data use</Link>
            </div>
            <p className="kicker" style={{ marginTop: "1rem" }}>
              No TikTok password is collected. Authorization happens on TikTok.
            </p>
          </div>
          <div className="panel" aria-hidden="true">
            <div className="panel-top"><span><i className="dot" /> Connected ad account</span><span>Workspace</span></div>
            <div className="metric-row">
              <div className="metric"><span>Campaigns</span><strong>Draft</strong></div>
              <div className="metric"><span>Audiences</span><strong>Yours</strong></div>
              <div className="metric"><span>Reporting</span><strong>Live</strong></div>
            </div>
            <div className="feed">
              <div><span>Prospecting — paused until you publish</span><em>Ready</em></div>
              <div><span>Retargeting audience — on the ad account</span><em>Read</em></div>
              <div><span>Weekly spend — from TikTok reporting</span><em>Shown</em></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>How a connection works</h2>
            <p>Three steps. You can stop at any of them.</p>
          </div>
          <ol className="steps">
            <li>
              <span className="num">01</span>
              <h3>You start the connection</h3>
              <p>From your {site.productName} workspace, choose Connect TikTok. We send you to TikTok. We never see your password.</p>
            </li>
            <li>
              <span className="num">02</span>
              <h3>You approve the access</h3>
              <p>TikTok lists the permissions. If you decline, nothing is connected. If you agree, you return and pick an ad account.</p>
            </li>
            <li>
              <span className="num">03</span>
              <h3>You direct every change</h3>
              <p>Creating an ad, sending an audience, or reading a report happens because someone in your organization asked for it.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>What teams use it for</h2>
          </div>
          <div className="feature-grid">
            {features.map((feature) => (
              <article className="card" key={feature.title}>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
          <div className="band">
            <article>
              <p className="kicker">Ad spend</p>
              <h3>Billed by TikTok</h3>
              <p>Media charges stay on the TikTok ad account. {site.productName} does not mark up that spend.</p>
            </article>
            <article>
              <p className="kicker">Your content</p>
              <h3>Still yours</h3>
              <p>Brand files and instructions you upload stay in your workspace and are used to provide the service.</p>
            </article>
            <article>
              <p className="kicker">Policies</p>
              <h3>Published on this site</h3>
              <p>
                Read the <Link href="/privacy/">Privacy Policy</Link> and <Link href="/terms/">Terms of Use</Link> before you connect an account.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}

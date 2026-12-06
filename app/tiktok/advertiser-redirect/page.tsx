import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Advertiser redirect",
  robots: { index: false, follow: false },
};

export default function AdvertiserRedirectPage() {
  return (
    <section className="section">
      <div className="wrap prose">
        <h1>OK</h1>
      </div>
    </section>
  );
}
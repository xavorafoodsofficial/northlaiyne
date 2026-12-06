import Link from "next/link";

export default function NotFound() {
  return (
    <section className="hero">
      <div className="wrap">
        <p className="eyebrow">404</p>
        <h1>That page is not on this site.</h1>
        <p className="lede">The homepage, product page, privacy policy, and terms of use are linked below.</p>
        <div className="btn-row">
          <Link className="btn btn-primary" href="/">Home</Link>
          <Link className="btn btn-ghost" href="/privacy/">Privacy Policy</Link>
          <Link className="btn btn-ghost" href="/terms/">Terms of Use</Link>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { site } from "@/lib/site";

export function PrivacyPolicy() {
  return (
    <article className="wrap prose">
      <p className="eyebrow">Legal</p>
      <h1>Privacy Policy</h1>
      <p className="updated">Last updated: December 7, 2026</p>
      <p>
        {site.productName} runs this website. This policy explains what we collect and how we use it.
      </p>

      <h2>Information we collect</h2>
      <p>
        This website does not ask you to create an account, place an order, or share your location.
      </p>
      <p>If you email us, we keep your email address and your message so we can reply.</p>

      <h2>How we use it</h2>
      <p>We use this information to:</p>
      <ul>
        <li>reply when you write to us</li>
        <li>protect the site from misuse</li>
      </ul>

      <h2>Who we share it with</h2>
      <p>We do not sell your personal information.</p>
      <p>
        We share it only with the services that host and run this website. We may also share information
        when the law requires it.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep a message you send us so we can reply. If you ask us to delete it, we delete the email
        and message we hold, unless we have to keep a record for a legal reason.
      </p>

      <h2 id="tiktok-advertising">TikTok advertising</h2>
      <p>
        Our TikTok Business developer app is used only for the {site.productName} advertiser account.
        With the campaign and ads permissions, we read and manage our own campaigns, ad groups, and ads,
        and we read the advertiser account those ads belong to.
      </p>
      <p>
        That advertising data stays separate from any email you send us. We do not use it to build TikTok
        audiences. We do not sell TikTok advertising data, and we do not manage ads for any other business.
      </p>

      <h2>Cookies</h2>
      <p>We do not use advertising cookies.</p>

      <h2>Children</h2>
      <p>
        This site is not meant for children under 13, and we do not knowingly collect their personal
        information. If you believe a child has given us personal information, email us and we will delete it.
      </p>

      <h2>Changes</h2>
      <p>
        If we change this policy, we will update the date at the top of this page before the change applies.
        Our <Link href="/terms/">Terms of Use</Link> cover use of the site.
      </p>

      <h2>Contact</h2>
      <p>
        To ask a question about this policy, or to see or delete your account, email{" "}
        <a href="mailto:info@northlaiyne.com">info@northlaiyne.com</a>.
      </p>
    </article>
  );
}

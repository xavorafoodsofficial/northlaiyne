import Link from "next/link";
import { site } from "@/lib/site";

export function TermsOfUse() {
  return (
    <article className="wrap prose">
      <p className="eyebrow">Legal</p>
      <h1>Terms of Use</h1>
      <p className="updated">Last updated: {site.updated}</p>
      <p>
        These Terms of Use (“Terms”) are a contract between you and {site.legalName}
        (“{site.productName},” “we,” “us,” or “our”). They govern your access to the website at{" "}
        <a href={site.siteUrl}>{site.siteUrl}</a> and the {site.productName} application (together, the “Service”).
      </p>
      <p>
        The <Link href="/privacy/">Privacy Policy</Link> explains how we collect, use, store, share, and delete
        information, including TikTok data. By using the Service, you agree to these Terms and to the Privacy Policy.
        If you do not agree, do not use the Service.
      </p>

      <h2>1. The Service</h2>
      <p>
        {site.productName} uses its TikTok Business developer app only for the {site.productName} advertiser account.
        With the campaign and ads permissions, we read and manage our own campaigns, ad groups, and ads, and we read
        the advertiser account those ads belong to. We do not manage ads for any other business.
      </p>
      <p>
        TikTok delivers the ads. {site.productName} does not guarantee impressions, sales, or any return on ad spend.
      </p>

      <h2>2. Eligibility</h2>
      <p>
        You must be at least 18 years old and able to form a contract. If you use the Service for a company,
        you represent that you have authority to bind that company, and “you” includes that company.
        You are responsible for users you invite and for activity under your account.
      </p>

      <h2>3. Accounts</h2>
      <p>
        This website does not ask you to create an account. If you email us, use an address you can still reach.
      </p>

      <h2>4. TikTok advertising</h2>
      <p>
        {site.productName} may use the TikTok API for Business to manage campaigns, ad groups, and ads on our own
        advertiser account. That use is also covered by TikTok’s terms. We do not use that access to advertise for
        anyone else. What we do with the advertising data is described in the{" "}
        <Link href="/privacy/#tiktok-advertising">Privacy Policy</Link>.
        {site.productName} is not responsible for TikTok’s availability, decisions, or charges.
      </p>

      <h2>5. Customer content</h2>
      <p>
        You keep ownership of content, brand assets, data, and instructions you submit (“Customer Content”).
        You grant {site.productName} a worldwide license to host, reproduce, and process Customer Content only as needed
        to provide, secure, and support the Service, to comply with law, and to enforce these Terms.
        The license ends when the content is deleted, except for copies kept as the Privacy Policy describes.
      </p>
      <p>
        You are responsible for Customer Content. You represent that you have the rights to submit it and that it does not
        break the law or these Terms. Do not submit personal information you do not have a right to use.
      </p>

      <h2>6. Acceptable use</h2>
      <p>You will use the Service only for lawful business advertising and in line with these Terms. You agree not to:</p>
      <ul>
        <li>break the law, or infringe privacy, intellectual property, or other rights;</li>
        <li>upload malware, disrupt the Service, or access an account or ad account you are not allowed to use;</li>
        <li>scrape the Service to build a competing product;</li>
        <li>misrepresent your identity or your authority over a TikTok ad account;</li>
        <li>use the Service to exploit minors or to target people in a way TikTok’s policies forbid;</li>
        <li>run ads that violate TikTok advertising policies, including ads for prohibited products; or</li>
        <li>resell the Service except as we agree in writing.</li>
      </ul>
      <p>
        We may remove content or suspend access if we reasonably believe you have violated these Terms, created risk,
        or used a connected account without authority.
      </p>

      <h2>7. Our intellectual property</h2>
      <p>
        The Service, including its software and design, and the {site.productName} name, belong to {site.legalName} and its licensors.
        These Terms do not give you any right in our name except the limited right to use the Service while you follow these Terms.
        If you give us feedback, we may use it without obligation to you.
        TikTok names and marks belong to their owner. We do not grant you any right in them.
      </p>

      <h2>8. Third-party services</h2>
      <p>
        The Service interoperates with TikTok. TikTok is not under our control. Your use of TikTok is governed by TikTok’s terms.
        We are not responsible for TikTok’s content, availability, enforcement decisions, or charges.
      </p>

      <h2>9. Fees</h2>
      <p>
        Some features may be paid. The price and what is included are shown in the Service or in an order you accept before you are charged.
        Fees are exclusive of taxes unless we say otherwise. You can cancel by emailing {site.supportEmail} or by any cancellation
        method we provide in the Service. Unless we agree otherwise in writing, fees already paid are not refunded.
      </p>
      <p>
        Ad spend and other media charges are billed by TikTok, not by {site.productName}, unless we expressly say
        otherwise in an order.
      </p>

      <h2>10. Privacy</h2>
      <p>
        Our handling of personal information and TikTok data is described in the Privacy Policy at{" "}
        <Link href="/privacy/">{site.siteUrl}/privacy/</Link>. That page is the privacy policy for this application.
        If these Terms and the Privacy Policy conflict on a privacy question, the Privacy Policy controls.
      </p>

      <h2>11. Termination</h2>
      <p>
        You may stop using the Service at any time. To ask a question about your information, or to see or delete your account, email info@northlaiyne.com.
        We may suspend or end access if you materially breach these Terms, if the law requires it, or if we discontinue the Service.
        Sections that should survive by their nature, including intellectual property, disclaimers, limits of liability, indemnity, and governing law, survive.
        Closing your account does not cancel campaigns or charges that already exist in TikTok.
      </p>

      <h2>12. Disclaimers</h2>
      <p>
        THE SERVICE IS PROVIDED “AS IS” AND “AS AVAILABLE.” TO THE FULLEST EXTENT PERMITTED BY LAW, {site.productName.toUpperCase()} DISCLAIMS
        ALL WARRANTIES, WHETHER EXPRESS, IMPLIED, OR STATUTORY, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE,
        AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED, ERROR-FREE, OR SECURE, OR THAT ANY CAMPAIGN WILL PRODUCE A PARTICULAR RESULT.
      </p>
      <p>Some jurisdictions do not allow certain disclaimers. In those jurisdictions, the disclaimers apply only to the extent the law allows.</p>

      <h2>13. Limitation of liability</h2>
      <p>
        TO THE FULLEST EXTENT PERMITTED BY LAW, {site.legalName.toUpperCase()} AND ITS AFFILIATES, OFFICERS, DIRECTORS, EMPLOYEES, AND SUPPLIERS
        WILL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS, DATA, GOODWILL, OR ADVERTISING SPEND,
        ARISING OUT OF THESE TERMS OR THE SERVICE, EVEN IF ADVISED OF THE POSSIBILITY.
      </p>
      <p>
        TO THE FULLEST EXTENT PERMITTED BY LAW, OUR TOTAL LIABILITY FOR ALL CLAIMS RELATING TO THE SERVICE IN ANY 12-MONTH PERIOD
        IS LIMITED TO THE AMOUNT YOU PAID US FOR THE SERVICE IN THAT PERIOD, OR ONE HUNDRED U.S. DOLLARS IF YOU PAID NOTHING.
      </p>
      <p>These limits do not apply to liability that cannot be limited under the law that applies.</p>

      <h2>14. Indemnity</h2>
      <p>
        You will defend and indemnify {site.legalName} and its affiliates, officers, directors, employees, and agents against claims,
        damages, losses, and reasonable attorneys’ fees arising out of your Customer Content, your campaigns and ad accounts,
        your violation of these Terms, or your violation of law or of someone else’s rights.
      </p>

      <h2>15. Governing law</h2>
      <p>
        These Terms are governed by the laws of {site.jurisdiction}, excluding conflict-of-law rules.
        Courts located in {site.jurisdiction} have exclusive jurisdiction, and you consent to venue there.
        You must bring a claim within one year after it arises, unless a longer period is required by law.
      </p>

      <h2>16. Changes</h2>
      <p>
        We may update these Terms by posting the new version on this page and changing the date above.
        If a change is material, we will give notice in the Service or by email. If you keep using the Service after the update takes effect, you accept the updated Terms.
        If you do not agree, stop using the Service and disconnect TikTok.
      </p>

      <h2>17. Other terms</h2>
      <p>
        If a court holds a provision unenforceable, the rest stay in effect. Our failure to enforce a provision is not a waiver.
        These Terms and the Privacy Policy are the entire agreement about the Service, except a signed order that expressly overrides them.
        You may not assign these Terms without our consent. We may assign them in a merger, acquisition, or sale of assets.
        The same terms are available at <Link href="/terms/">{site.siteUrl}/terms/</Link> and at{" "}
        <Link href="/terms-of-use/">{site.siteUrl}/terms-of-use/</Link>.
      </p>

      <h2>18. Copyright complaints</h2>
      <p>
        If you believe material on the Service infringes your copyright, email {site.privacyEmail} with your signature,
        a description of the work, a description of the material and where to find it, your contact details,
        a statement that you have a good-faith belief the use is not authorized, and a statement under penalty of perjury
        that the notice is accurate and that you are authorized to act for the owner. We may close accounts of repeat infringers.
      </p>

      <h2>19. Contact</h2>
      <p>
        {site.legalName}<br />
        {site.addressLines.map((line) => (
          <span key={line}>{line}<br /></span>
        ))}
        <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a><br />
        <a href={site.siteUrl}>{site.siteUrl}</a>
      </p>
    </article>
  );
}

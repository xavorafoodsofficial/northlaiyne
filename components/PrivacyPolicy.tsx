import Link from "next/link";
import { site, tiktokDataUses } from "@/lib/site";

export function PrivacyPolicy() {
  return (
    <article className="wrap prose">
      <p className="eyebrow">Legal</p>
      <h1>Privacy Policy</h1>
      <p className="updated">Last updated: {site.updated}</p>
      <p>
        This Privacy Policy explains how {site.legalName} (“{site.productName},” “we,” “us,” or “our”)
        collects, uses, stores, shares, and deletes information when you use the website at{" "}
        <a href={site.siteUrl}>{site.siteUrl}</a> and the {site.productName} application (together, the “Service”).
      </p>
      <p>
        {site.productName} is a business workspace. It helps a company connect TikTok advertiser accounts
        that company is allowed to manage, and then plan, publish, and measure advertising on those accounts.
        The <Link href="/terms/">Terms of Use</Link> are a separate document. If you do not agree with this
        policy, do not use the Service.
      </p>
      <p>
        TikTok data is described on its own in <a href="#tiktok-data">section 4</a>. That section is the
        description to use when you want to know what the TikTok connection can access.
      </p>

      <h2>1. Who this policy covers</h2>
      <p>This policy applies to:</p>
      <ul>
        <li>visitors to this website;</li>
        <li>people who create or are invited to a {site.productName} account;</li>
        <li>people who connect a TikTok advertiser account or a TikTok login to the Service; and</li>
        <li>people who email {site.privacyEmail} or {site.supportEmail}.</li>
      </ul>
      <p>
        It does not apply to TikTok itself, or to other sites you choose to open. Those services have their own terms and privacy policies.
        When you authorize {site.productName} on a TikTok screen, that screen is operated by TikTok.
      </p>

      <h2>2. Information you give us</h2>
      <p>We collect information you provide when you:</p>
      <ul>
        <li>create an account or are added to an organization, such as your name, work email, organization name, and password for {site.productName};</li>
        <li>subscribe or pay, such as a billing contact and the fact of the payment (card numbers are handled by the payment processor, not stored by us as full card numbers);</li>
        <li>write to support or fill in a form;</li>
        <li>upload brand files, ad copy, audience descriptions, or customer lists (“Customer Content”); and</li>
        <li>connect a TikTok account and choose which ad accounts the Service may use.</li>
      </ul>

      <h2>3. Information collected automatically</h2>
      <p>When you use the website or the Service, we collect:</p>
      <ul>
        <li>log and device data, such as IP address, browser type, operating system, and timestamps;</li>
        <li>product usage, such as pages viewed and actions taken in the workspace; and</li>
        <li>a session cookie if you sign in, so the Service can keep you logged in.</li>
      </ul>
      <p>
        This marketing website does not use advertising cookies or third-party analytics cookies.
        Details are in <a href="#cookies">section 9</a>.
      </p>

      <h2 id="tiktok-data">4. TikTok data</h2>
      <p>
        This section describes how {site.productName} accesses, uses, stores, shares, and deletes information
        received from TikTok after you connect a TikTok account. “TikTok data” means that information.
        It includes data from the TikTok for Business Marketing API and, if you use TikTok Login, basic profile
        fields. Statements elsewhere in this policy about product improvement do not expand what we may do with TikTok data.
      </p>

      <h3>4.1 What we access</h3>
      <p>
        You authorize access on TikTok’s screen. We request only the permissions needed for the features
        your organization uses. Depending on those permissions and the actions you take, we access:
      </p>
      <ul>
        {tiktokDataUses.map((item) => (
          <li key={item.title}><strong>{item.title}.</strong> {item.detail}</li>
        ))}
      </ul>
      <p>
        We do not ask for your TikTok password. You can refuse the connection, and you can revoke it later
        (<a href="#delete">section 4.6</a>).
      </p>

      <h3>4.2 How we use TikTok data</h3>
      <p>We use TikTok data only to provide the features you or your organization request:</p>
      <ul>
        <li>showing the ad accounts you can connect and saving the one you select;</li>
        <li>creating, updating, pausing, or reading campaigns, ad groups, and ads you configure;</li>
        <li>creating, reading, or sharing audiences when you take that action;</li>
        <li>showing performance metrics you ask to see;</li>
        <li>creating or reading pixels and sending events you choose to send;</li>
        <li>showing a creative preview when you use that feature;</li>
        <li>showing billing details, or starting a fund transfer, only when you confirm it;</li>
        <li>keeping the connection working, including storing and refreshing the token TikTok issues;</li>
        <li>securing the Service, preventing abuse, and debugging a problem you report; and</li>
        <li>complying with law.</li>
      </ul>

      <h3>4.3 What we do not do with TikTok data</h3>
      <ul>
        <li>We do not sell TikTok data.</li>
        <li>We do not give TikTok data to data brokers or information resellers.</li>
        <li>We do not use TikTok data to advertise {site.productName}, or for our own retargeting.</li>
        <li>We do not use TikTok data to decide creditworthiness.</li>
        <li>We do not use TikTok data to develop or train general-purpose AI or machine-learning models.</li>
        <li>We do not let our staff read TikTok data except to provide support you asked for, to keep the Service secure, to comply with law, or in aggregated form that does not identify you or your ad account.</li>
      </ul>

      <h3>4.4 How we store and protect TikTok data</h3>
      <p>
        We store the access token TikTok issues, the ad-account identifiers you select, and the campaign
        and audience configuration you import or publish through the Service. The Service is hosted by {site.hostingProvider}.
        We protect TikTok data with encryption in transit (HTTPS), encryption at rest for stored tokens,
        access controls limited to systems and personnel who need the data to operate or support the Service,
        and separation between customer workspaces.
      </p>
      <p>
        No method of storage is perfectly secure. If we believe an incident affects TikTok data, we will notify
        affected customers as required by law and by TikTok’s developer policies.
      </p>

      <h3>4.5 Who we share TikTok data with</h3>
      <p>We share TikTok data only in these cases:</p>
      <ol>
        <li>
          <strong>Infrastructure providers</strong> that host or secure the Service and process the data only on our instructions.
          Hosting is provided by {site.hostingProvider}. We do not give TikTok data to advertising networks or data brokers.
        </li>
        <li>
          <strong>People in your organization</strong> who have been granted access to the same workspace.
        </li>
        <li>
          <strong>TikTok</strong>, when you direct the Service to read from or write to your ad account. That transfer is the action you requested.
        </li>
        <li>
          <strong>Law and safety</strong>, when we reasonably believe disclosure is required by law or is necessary to protect the rights, property, or safety of {site.productName}, our customers, or others, or to investigate fraud or a security issue.
        </li>
        <li>
          <strong>A business transfer</strong>, such as a merger or sale of assets, in which the recipient must honor this policy. We will notify you by email or in the Service if your TikTok data is part of that transfer.
        </li>
      </ol>

      <h3>4.6 How long we keep TikTok data</h3>
      <p>We keep TikTok data only while we need it to provide the Service, unless a longer period is required by law.</p>
      <ul>
        <li>
          <strong>Tokens.</strong> An administrator can disconnect TikTok in the workspace settings. Disconnecting deletes the stored token and stops new access. Campaigns already running in TikTok are not cancelled by disconnecting. You manage those in TikTok.
        </li>
        <li>
          <strong>Configuration already in the workspace</strong> remains until you delete it, because it is part of your workspace.
        </li>
        <li>
          <strong>After a verified deletion request or account closure,</strong> we delete TikTok data associated with that account from active systems within 30 days. Encrypted backups are overwritten on their normal cycle and are not used for any other purpose. We may keep records we must retain to comply with law, resolve a dispute, or enforce our agreements.
        </li>
      </ul>

      <h3 id="delete">4.7 How to revoke access and delete TikTok data</h3>
      <p>You can stop our access in either of these ways:</p>
      <ul>
        <li>In {site.productName}, an administrator disconnects the TikTok ad account in the workspace connection settings.</li>
        <li>In TikTok for Business or TikTok Business Center, remove {site.productName} from the authorized applications or partners for that advertiser account.</li>
      </ul>
      <p>
        To ask us to delete TikTok data we still hold, email <a href={`mailto:${site.privacyEmail}`}>{site.privacyEmail}</a> from
        the address on the account, or have an administrator do so. We may need to confirm that the requester controls the account.
        We do not use a deletion request as a reason to pull additional data from TikTok.
      </p>

      <h2>5. How we use other information</h2>
      <p>For information that is not TikTok data, we use it to:</p>
      <ul>
        <li>provide, operate, and secure the Service, including login, billing, and support;</li>
        <li>remember settings for your organization;</li>
        <li>send technical, security, and subscription messages;</li>
        <li>understand aggregate usage so we can fix the Service; and</li>
        <li>comply with law and enforce the Terms of Use.</li>
      </ul>
      <p>We do not sell personal information.</p>

      <h2>6. How we share other information</h2>
      <p>
        We share personal information that is not TikTok data with vendors who process it on our behalf,
        such as hosting, email delivery, payments, and security. They may use it only on our instructions.
        Sharing of TikTok data is limited to section 4.5.
      </p>
      <p>
        If you use {site.productName} under an employer or client organization, administrators of that organization
        can access the workspace, connected ad accounts, and settings. We may share your name, email, and account
        activity with that organization.
      </p>
      <p>
        We may disclose information if we reasonably believe the law requires it, to protect rights and safety,
        or as part of a merger or sale of assets. We may share aggregated or de-identified information that does not identify you.
      </p>

      <h2>7. Customer lists and sensitive information</h2>
      <p>
        Do not send us sensitive personal information (for example government identifiers, health information,
        biometrics, or information about race, religion, or sexual orientation) unless we ask for it and it is
        required for a feature you chose. If you upload a customer list for your own advertising, you are responsible
        for having the right to use that data and for complying with the law and with TikTok’s advertising policies.
        We transmit that list to the TikTok ad account you select only when you confirm the upload.
      </p>

      <h2>8. Retention of other information</h2>
      <p>
        We keep account and billing records for as long as the account is open and then for as long as needed
        to meet tax, accounting, and legal duties. Retention of TikTok data is governed by section 4.6, not by this section.
      </p>

      <h2 id="cookies">9. Cookies</h2>
      <p>
        The public website does not set advertising or analytics cookies. If you sign in to the application,
        we use a session cookie that is required to keep you signed in and to protect the account.
        You can block cookies in your browser. The signed-in product will not work without the session cookie.
      </p>

      <h2>10. Your choices and rights</h2>
      <p>You may:</p>
      <ul>
        <li>update account details in the Service;</li>
        <li>disconnect TikTok as described in section 4.7;</li>
        <li>email {site.privacyEmail} to request access, correction, or deletion;</li>
        <li>block non-essential cookies in your browser; and</li>
        <li>unsubscribe from marketing email using the link in those messages. We still send messages about security, billing, and the account.</li>
      </ul>
      <p>
        Depending on where you live, you may have rights to confirm, access, correct, delete, or receive a copy of personal information,
        and to appeal a decision on a request. To use a right, email {site.privacyEmail}. We will verify the request.
        You may use an authorized agent where the law allows it. We do not sell personal information.
      </p>

      <h2>11. Children</h2>
      <p>
        The Service is for businesses and is not directed to anyone under 18. We do not knowingly collect personal
        information from children under 18. If you believe we have, email {site.privacyEmail} and we will delete it.
      </p>

      <h2>12. International transfers</h2>
      <p>
        {site.legalName} stores information with {site.hostingProvider}. If you use the Service from another country,
        your information will be processed in the country where that provider hosts the Service, which may have different privacy laws from yours.
      </p>

      <h2>13. Changes</h2>
      <p>
        We will post changes on this page and update the date above. If we materially change how we handle personal
        information or TikTok data, we will also notify you in the Service or by email before the change takes effect where required.
        The current policy is always available at <Link href="/privacy/">{site.siteUrl}/privacy/</Link> and at{" "}
        <Link href="/privacy-policy/">{site.siteUrl}/privacy-policy/</Link>.
      </p>

      <h2>14. Contact</h2>
      <p>
        {site.legalName}<br />
        {site.addressLines.map((line) => (
          <span key={line}>{line}<br /></span>
        ))}
        Privacy: <a href={`mailto:${site.privacyEmail}`}>{site.privacyEmail}</a><br />
        Support: <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a><br />
        Website: <a href={site.siteUrl}>{site.siteUrl}</a>
      </p>
    </article>
  );
}

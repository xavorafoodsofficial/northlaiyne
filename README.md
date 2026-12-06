# Northlaiyne

Public website for a TikTok for Business developer application at [northlaiyne.com](https://northlaiyne.com). It is a static [Next.js](https://nextjs.org/) site, so it deploys on the free tiers of Vercel and Netlify.

The domain, product name, and contact emails are set. The legal name, address, jurisdiction, and hosting provider are still placeholders in `lib/site.ts`. TikTok review rejects a site that still says `[Legal entity name]`. Replace those, confirm the data list matches the permissions you actually request, and confirm the mailboxes `privacy@northlaiyne.com` and `support@northlaiyne.com` exist, then deploy.

This is a starting policy for a business advertising workspace. Have someone responsible for the company read it before you submit it. The statements have to stay true of the real app.

## Before you deploy

Edit `lib/site.ts`.

| Field | Replace with |
| --- | --- |
| `legalName` | The company name on the TikTok developer account |
| `domain` and `siteUrl` | Set to `https://northlaiyne.com` |
| `privacyEmail` | `privacy@northlaiyne.com` — mailbox must exist and be read |
| `supportEmail` | `support@northlaiyne.com` — mailbox must exist and be read |
| `addressLines` | A real business address |
| `jurisdiction` | The state or country whose law should govern the terms |
| `hostingProvider` | Where the **application** (not this marketing site) stores data |
| `productName` | Set to Northlaiyne |

Then open `tiktokDataUses` in the same file. Delete any row for data your app does not request. Add a row if you request something that is not listed. The homepage and the privacy policy both render this list, so reviewers see the same story in both places.

TikTok domain verification: when the developer portal gives you a file, save it under `public/` with the exact filename they specify, for example `public/tiktokabc123.txt`. The file contents are a single line:

```text
tiktok-developers-site-verification=abc123
```

## Pages

| URL | What it is |
| --- | --- |
| `/` | Homepage. Company details, what the app does, how authorization works, and the TikTok data list. Put this URL in the developer portal’s website field. |
| `/landing/` | Product landing page. |
| `/privacy/` | Privacy Policy, including a TikTok data section and deletion steps. |
| `/privacy-policy/` | Same privacy policy, for forms that expect this path. |
| `/terms/` | Terms of Use. |
| `/terms-of-use/` | Same terms, for forms that expect this path. |

Portal values:

- Website: `https://northlaiyne.com/`
- Privacy Policy: `https://northlaiyne.com/privacy/`
- Terms of Service: `https://northlaiyne.com/terms/`

Every page links to Privacy and Terms in the header and the footer. Pages are public, with no login and no `noindex`.

## Run it locally

```powershell
cd "$env:USERPROFILE\Desktop\Projects\northline-site"
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deploy on Vercel at no charge

Vercel’s Hobby plan is free for personal, non-commercial projects. A site that represents a business may not qualify for Hobby. If this site is for a company, use Netlify’s free plan below, or a paid Vercel plan. A site that gets suspended during review is worse than picking the host that fits.

1. Push this folder to a Git host (GitHub, GitLab, or Bitbucket). Do not commit secrets. This repo has none.
2. Sign in at [vercel.com](https://vercel.com) and choose **Add New… → Project**.
3. Import the repository. Framework preset: **Next.js**. Leave the build command as `npm run build`. Vercel detects `output: 'export'` and publishes the static site. No environment variables are required.
4. Deploy. You get a `*.vercel.app` URL first. Confirm `/`, `/landing/`, `/privacy/`, and `/terms/` load, and that the verification file loads at the site root if you added one.
5. In the project, open **Settings → Domains** and add both `northlaiyne.com` and `www.northlaiyne.com`.
6. At the registrar where the domain is managed, change **only the website records**. Leave email records alone (`MX`, and the `TXT` / `CNAME` records used for SPF and DKIM). If you change nameservers for the whole domain, mail on that domain can stop.

   For Vercel, set:

   | Host | Type | Value |
   | --- | --- | --- |
   | `@` | A | `76.76.21.21` |
   | `www` | CNAME | `cname.vercel-dns.com` |

   If the apex `A` record currently points at a home server or another host, replace that address with `76.76.21.21`. The home server will no longer receive web traffic for this domain.

7. Wait until Vercel shows the domain as valid and the certificate is issued. HTTPS has to work before you submit the URLs to TikTok.
8. In the TikTok for Business developer portal, paste the three URLs above. The redirect URI for the app must be `https://` on this same domain.

`vercel.json` adds basic security headers. It does not add redirects, because `/privacy-policy/` and `/terms-of-use/` are real pages.

## Deploy on Netlify at no charge

Netlify’s free plan can host this static site, including for a business, within Netlify’s bandwidth limits.

1. Push the folder to a Git host, or use Netlify’s deploy drop on the `out` folder after `npm run build`.
2. **Add new site → Import an existing project**. Build command: `npm run build`. Publish directory: `out`. The included `netlify.toml` already sets both.
3. Deploy and check the same four paths.
4. Open **Domain management → Add a domain** and add the apex and `www`. Use the A record and CNAME that Netlify shows on that screen. Those addresses are the ones to trust if they differ from older guides.
5. Same rule as Vercel: change website records only. Do not replace the domain’s nameservers if email for the domain is hosted somewhere else, and do not delete `MX` records.

## What TikTok review usually checks on the site

- The website, privacy policy, and terms open without a login.
- The company name, address, and a working email are visible.
- The privacy policy says what TikTok data is accessed, why, that it is not sold, how long it is kept, and how a customer disconnects or asks for deletion.
- The permissions in the policy match the scopes on the app. Extra permissions in the policy, or missing ones, are both problems.
- The domain verification file is reachable at `https://northlaiyne.com/tiktok….txt`.
- The app description you type into the portal matches this website. A short version you can adapt:

  > Northlaiyne is a business workspace. A customer connects TikTok advertiser accounts they are allowed to manage, then plans, publishes, and measures campaigns. Authorization happens on TikTok’s screen. The customer can disconnect at any time. We do not ask for a TikTok password, we do not sell TikTok data, and we use it only to provide the features the customer requests.

## Project layout

```text
northline-site/
  app/
    page.tsx                  Homepage
    landing/page.tsx          Landing page
    privacy/page.tsx          Privacy Policy
    privacy-policy/page.tsx   Same policy, alternate URL
    terms/page.tsx            Terms of Use
    terms-of-use/page.tsx     Same terms, alternate URL
    layout.tsx                Header, footer, metadata
    globals.css
    icon.svg
    robots.ts
    sitemap.ts
    not-found.tsx
  components/
    Header.tsx
    Footer.tsx
    DataUses.tsx
    PrivacyPolicy.tsx
    TermsOfUse.tsx
  lib/site.ts                 Brand, contact, and TikTok data list
  public/                     Put the TikTok verification file here
  next.config.ts              Static export
  vercel.json
  netlify.toml
  package.json
  README.md
```

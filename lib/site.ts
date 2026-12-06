/**
 * Replace every bracketed value before you submit the site to TikTok.
 * The public pages all read from this file.
 */
export const site = {
  productName: "northlaiyne",
  legalName: "[Legal entity name]",
  domain: "northlaiyne.com",
  siteUrl: "https://northlaiyne.com",
  privacyEmail: "privacy@northlaiyne.com",
  supportEmail: "support@northlaiyne.com",
  addressLines: ["[Street address]", "[City, Region, Postal code]", "[Country]"],
  jurisdiction: "[State or country]",
  hostingProvider: "[Cloud hosting provider]",
  updated: "December 6, 2026",
  description:
    "northlaiyne is a business workspace for planning, publishing, and measuring advertising on TikTok advertiser accounts that the customer already controls.",
} as const;

export type DataUse = {
  title: string;
  detail: string;
};

/**
 * Each row must match a permission the live app actually requests.
 * Delete a row if the TikTok app does not use that data.
 */
export const tiktokDataUses: DataUse[] = [
  {
    title: "Advertiser accounts",
    detail:
      "Account name, advertiser ID, and the access level of the person who connects the account, so they can choose which TikTok ad account the workspace may use.",
  },
  {
    title: "Campaigns, ad groups, and ads",
    detail:
      "Names, status, budgets, schedules, targeting, and creative attached to campaigns the customer imports or publishes. Used only to create, update, pause, or display those campaigns at the customer’s direction.",
  },
  {
    title: "Custom audiences",
    detail:
      "Audience name, size, and rules for audiences on the connected ad account. A customer list is sent to TikTok only when the customer chooses to upload it to their own ad account. Audiences are shared only to other ad accounts the customer selects.",
  },
  {
    title: "Reporting",
    detail:
      "Performance metrics such as impressions, clicks, spend, and conversions for the ad accounts the customer connects, so the workspace can show results they ask to see.",
  },
  {
    title: "Pixels, app events, and offline events",
    detail:
      "Pixel and app identifiers and event setup on the connected account. Event records are sent only when the customer chooses to send them from the workspace to their own TikTok ad account.",
  },
  {
    title: "Creative previews",
    detail:
      "A preview of an ad the customer is building, and only when they use the preview feature. Creative files stay in the customer’s workspace until they delete them.",
  },
  {
    title: "Business Center billing",
    detail:
      "Balance, transactions, and billing-group details, and only when the customer opens billing tools or confirms a fund transfer. northlaiyne does not move money unless the customer initiates that action.",
  },
  {
    title: "Commerce campaigns",
    detail:
      "Store, identity, and product-ad settings for customers who run TikTok commerce campaigns such as GMV Max. This data is not requested for customers who do not use those campaigns.",
  },
  {
    title: "Connected profile",
    detail:
      "Display name and avatar of a TikTok account, and only if the customer uses TikTok Login to show which account is connected. northlaiyne does not ask for or store a TikTok password.",
  },
];

/**
 * Replace every bracketed value before you submit the site to TikTok.
 * The public pages all read from this file.
 */
export const site = {
  productName: "Northlaiyne",
  legalName: "[Legal entity name]",
  domain: "northlaiyne.com",
  siteUrl: "https://northlaiyne.com",
  privacyEmail: "info@northlaiyne.com",
  supportEmail: "support@northlaiyne.com",
  addressLines: ["[Street address]", "[City, Region, Postal code]", "[Country]"],
  jurisdiction: "[State or country]",
  hostingProvider: "[Cloud hosting provider]",
  updated: "December 6, 2026",
  description:
    "Northlaiyne reads and manages its own TikTok campaigns, ad groups, and ads, and reads the advertiser account those ads belong to.",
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
    title: "Advertiser account",
    detail:
      "The advertiser account the ads belong to. The TikTok Business developer app is used only for the Northlaiyne advertiser account.",
  },
  {
    title: "Campaigns, ad groups, and ads",
    detail:
      "With the campaign and ads permissions, we read and manage our own campaigns, ad groups, and ads.",
  },
];

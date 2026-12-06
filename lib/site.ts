/**
 * Public pages read from this file.
 */
export const site = {
  productName: "Northlaiyne",
  legalName: "Northlaiyne",
  domain: "northlaiyne.com",
  siteUrl: "https://northlaiyne.com",
  privacyEmail: "info@northlaiyne.com",
  supportEmail: "support@northlaiyne.com",
  jurisdiction: "Pakistan",
  hostingProvider: "Vercel",
  updated: "December 7, 2026",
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

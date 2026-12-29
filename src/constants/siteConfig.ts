// ============================================
// Site Configuration - Spaciq Interiors
// Central config for business details used
// across the entire application.
// ============================================

export interface SiteConfig {
  businessName: string;
  phoneNumber: string;
  whatsappLink: string;
  email: string;
  serviceAreas: string[];
  pricingDisclaimer: string;
}

export const siteConfig: SiteConfig = {
  businessName: "Spaciq Interiors",

  phoneNumber: "+919566388901",

  whatsappLink:
    "https://wa.me/919566388901?text=Hi%20Spaciq%20Interiors",

  email: "spaciqinteriors@gmail.com",

  serviceAreas: [
    "Kelambakkam",
    "Navalur",
    "Siruseri",
    "Sholinganallur",
    "Thoraipakkam",
    "Perungudi",
  ],

  pricingDisclaimer:
    "Prices shown are indicative only. Final pricing depends on materials and design.",
};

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

  phoneNumber: "+91XXXXXXXXXX",

  whatsappLink:
    "https://wa.me/91XXXXXXXXXX?text=Hi%20Spaciq%20Interiors",

  email: "info@spaciqinteriors.com",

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

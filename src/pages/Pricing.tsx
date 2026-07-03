// ============================================
// Pricing Page - Spaciq Interiors
// Displays indicative pricing packages.
// ============================================

import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { siteConfig } from "../constants/siteConfig";

interface PricingTier {
  name: string;
  price: string;
  features: string[];
  featured?: boolean;
}

const pricingTiers: PricingTier[] = [
  {
    name: "Essential",
    price: "From ₹X,XX,XXX",
    features: [
      "Modular Kitchen",
      "Up to 2 Wardrobes",
      "Basic False Ceiling",
      "Standard Materials",
    ],
  },
  {
    name: "Premium",
    price: "From ₹X,XX,XXX",
    featured: true,
    features: [
      "Full Home Interiors",
      "Modular Kitchen",
      "All Wardrobes",
      "TV Units & Storage",
      "Premium Materials",
    ],
  },
  {
    name: "Luxury",
    price: "From ₹X,XX,XXX",
    features: [
      "Complete Home Transformation",
      "Designer Kitchen",
      "Walk-in Wardrobes",
      "Custom Furniture",
      "Imported Materials",
      "Dedicated Project Manager",
    ],
  },
];

const Pricing: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Interior Cost Pricing in OMR Chennai</title>
        <meta
          name="description"
          content="Transparent interior design pricing for homes in OMR Chennai. Essential, Premium, and Luxury packages available."
        />
      </Helmet>

      {/* Page Header */}
      <header className="page-header">
        <div className="container">
          <h1>Pricing</h1>
          <p>
            Transparent pricing to help you plan your dream home interiors.
          </p>
        </div>
      </header>

      {/* Pricing Tiers */}
      <section className="section">
        <div className="container">
          <div className="pricing-grid">
            {pricingTiers.map((tier) => (
              <article
                key={tier.name}
                className={`pricing-card${tier.featured ? " featured" : ""}`}
              >
                <h2>{tier.name}</h2>
                <span className="price">{tier.price}</span>
                <ul>
                  {tier.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <Link to="/contact" className="btn btn-primary">
                  Get Quote
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <footer className="section pricing-disclaimer">
        <div className="container">
          <p>
            <small>{siteConfig.pricingDisclaimer}</small>
          </p>
        </div>
      </footer>
    </>
  );
};

export default Pricing;

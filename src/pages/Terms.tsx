// ============================================
// Terms & Disclaimer Page - Spaciq Interiors
// Standard terms of service placeholder.
// ============================================

import React from "react";
import { Helmet } from "react-helmet-async";
import { siteConfig } from "../constants/siteConfig";

const Terms: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Terms &amp; Disclaimer | Spaciq Interiors</title>
        <meta
          name="description"
          content="Terms and conditions for using Spaciq Interiors services and website."
        />
      </Helmet>

      {/* Page Header */}
      <header className="page-header">
        <div className="container">
          <h1>Terms &amp; Conditions</h1>
          <p>
            Please read these terms carefully before using our services.
          </p>
        </div>
      </header>

      {/* Terms Content */}
      <section className="section">
        <div className="container">
          <div className="content-section">
            <article>
              <h2>General Terms</h2>
              <p>
                By using the {siteConfig.businessName} website and services,
                you agree to these terms and conditions. We reserve the right
                to update these terms at any time.
              </p>
            </article>

            <article>
              <h2>Pricing Disclaimer</h2>
              <p>{siteConfig.pricingDisclaimer}</p>
            </article>

            <article>
              <h2>Limitation of Liability</h2>
              <p>
                {siteConfig.businessName} provides design consultation and
                execution services in good faith. Final outcomes may vary
                based on site conditions and material availability.
              </p>
            </article>

            <article>
              <h2>Contact</h2>
              <p>
                For questions regarding these terms, contact us at{" "}
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
};

export default Terms;

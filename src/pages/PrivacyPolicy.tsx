// ============================================
// Privacy Policy Page - Spaciq Interiors
// Standard privacy policy placeholder.
// ============================================

import React from "react";
import { Helmet } from "react-helmet-async";
import { siteConfig } from "../constants/siteConfig";

const PrivacyPolicy: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | Spaciq Interiors</title>
        <meta
          name="description"
          content="Privacy Policy for Spaciq Interiors. Learn how we collect and use your personal information."
        />
      </Helmet>

      {/* Page Header */}
      <header className="page-header">
        <div className="container">
          <h1>Privacy Policy</h1>
          <p>
            Your privacy is important to us at {siteConfig.businessName}.
          </p>
        </div>
      </header>

      {/* Policy Content */}
      <section className="section">
        <div className="container">
          <div className="content-section">
            <article>
              <h2>Information We Collect</h2>
              <p>
                We collect personal information such as your name, phone
                number, and email address when you fill out our contact form
                or reach out to us directly.
              </p>
            </article>

            <article>
              <h2>How We Use Your Information</h2>
              <p>
                Your information is used solely to respond to your inquiries,
                provide design consultations, and improve our services. We do
                not sell or share your data with third parties.
              </p>
            </article>

            <article>
              <h2>Contact Us</h2>
              <p>
                If you have questions about this policy, please reach us at{" "}
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
};

export default PrivacyPolicy;
